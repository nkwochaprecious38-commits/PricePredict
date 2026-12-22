"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireUser } from "@/lib/supabase/server";
import { counterOffer, parsePriceCsv, predict } from "@/lib/predict";
import { aiConfigured, negotiationBrief } from "@/lib/ai";

const back = (path: string, key: "error" | "message", text: string): never =>
  redirect(`${path}?${key}=${encodeURIComponent(text)}`);
const id = z.uuid();
const text = z.string().trim().min(1).max(200);
const optional = z.string().trim().max(200).transform((v) => v || null);
const positive = z.coerce.number().positive().max(1e12);
const date = z.iso.date();

function parse<T>(schema: z.ZodType<T>, form: FormData, path: string): T {
  const r = schema.safeParse(Object.fromEntries(form));
  if (!r.success) back(path, "error", `Check the ${String(r.error.issues[0].path[0])} field.`);
  return r.data as T;
}
function done(path: string, error: { message: string } | null, message: string): never {
  if (error) back(path, "error", error.message);
  revalidatePath("/app", "layout");
  return back(path, "message", message);
}

export async function addSupplier(form: FormData) {
  const { db } = await requireUser();
  const v = parse(z.object({ name: text, email: optional, category: optional }), form, "/app/suppliers");
  done("/app/suppliers", (await db.from("ppx_suppliers").insert(v)).error, "Supplier added.");
}

export async function addItem(form: FormData) {
  const { db } = await requireUser();
  const v = parse(z.object({ name: text, category: optional, unit: text }), form, "/app/items");
  done("/app/items", (await db.from("ppx_items").insert(v)).error, "Item added.");
}

export async function addPrice(form: FormData) {
  const { db } = await requireUser();
  const item = id.parse(form.get("item_id"));
  const path = `/app/items/${item}`;
  const v = parse(z.object({ item_id: id, unit_price: positive, quantity: positive, purchased_on: date,
    supplier_id: z.union([id, z.literal("").transform(() => null)]) }), form, path);
  done(path, (await db.from("ppx_prices").insert(v)).error, "Price recorded.");
}

export async function importCsv(form: FormData) {
  const { db } = await requireUser();
  const file = form.get("file");
  if (!(file instanceof File) || !file.size) back("/app/items", "error", "Choose a CSV file.");
  if ((file as File).size > 500_000) back("/app/items", "error", "The file is larger than 500 KB.");
  const { rows, errors } = parsePriceCsv(await (file as File).text());
  if (!rows.length) back("/app/items", "error", "No valid rows. Expected: item,unit_price,quantity,YYYY-MM-DD");
  if (rows.length > 2000) back("/app/items", "error", "Import at most 2000 rows at a time.");

  const existing = await db.from("ppx_items").select("id,name").limit(5000);
  if (existing.error) back("/app/items", "error", existing.error.message);
  const ids = new Map(existing.data!.map((i) => [i.name.toLowerCase(), i.id]));
  const missing = [...new Map(rows.filter((r) => !ids.has(r.item.toLowerCase())).map((r) => [r.item.toLowerCase(), r.item])).values()];
  if (missing.length) {
    const created = await db.from("ppx_items").insert(missing.map((name) => ({ name }))).select("id,name");
    if (created.error) back("/app/items", "error", created.error.message);
    created.data!.forEach((i) => ids.set(i.name.toLowerCase(), i.id));
  }
  const { error } = await db.from("ppx_prices").insert(rows.map(({ item, ...r }) => ({ ...r, item_id: ids.get(item.toLowerCase()) })));
  done("/app/items", error, `Imported ${rows.length} prices${errors.length ? `; skipped ${errors.length} invalid rows (${errors.slice(0, 5).join(", ")})` : ""}.`);
}

export async function createEvent(form: FormData) {
  const { db } = await requireUser();
  const v = parse(z.object({ title: text, item_id: id, quantity: positive,
    needed_by: z.union([date, z.literal("").transform(() => null)]) }), form, "/app/events");
  const history = await db.from("ppx_prices").select("unit_price,quantity,purchased_on").eq("item_id", v.item_id);
  if (history.error) back("/app/events", "error", history.error.message);
  const p = predict(history.data!);
  if (!p) back("/app/events", "error", "That item needs at least two recorded prices before it can be predicted.");
  const allowed = await db.rpc("ppx_consume", { p_kind: "prediction" });
  if (allowed.error) back("/app/events", "error", allowed.error.message);
  if (!allowed.data) back("/app/billing", "error", "You have used this month's allowance. Upgrade to continue.");
  const { data, error } = await db.from("ppx_events").insert({ ...v, predicted_price: p!.price, predicted_low: p!.low,
    predicted_high: p!.high, confidence: p!.confidence, sample_size: p!.n }).select("id").single();
  if (error) back("/app/events", "error", error.message);
  revalidatePath("/app", "layout");
  redirect(`/app/events/${data!.id}`);
}

export async function addQuote(form: FormData) {
  const { db } = await requireUser();
  const event = id.parse(form.get("event_id"));
  const path = `/app/events/${event}`;
  const v = parse(z.object({ event_id: id, supplier_id: id, unit_price: positive,
    lead_days: z.union([z.literal("").transform(() => null), z.coerce.number().int().min(0).max(3650)]) }), form, path);
  const open = await db.from("ppx_events").select("status").eq("id", event).single();
  if (open.data?.status !== "open") back(path, "error", "This event is closed.");
  done(path, (await db.from("ppx_quotes").insert(v)).error, "Quote added.");
}

export async function awardQuote(form: FormData) {
  const { db } = await requireUser();
  const event = id.parse(form.get("event_id"));
  const path = `/app/events/${event}`;
  const quote = await db.from("ppx_quotes").select("id,unit_price,supplier_id").eq("id", id.parse(form.get("quote_id"))).eq("event_id", event).single();
  if (quote.error) back(path, "error", "Quote not found.");
  const awarded = await db.from("ppx_events")
    .update({ status: "awarded", awarded_quote_id: quote.data!.id, awarded_price: quote.data!.unit_price })
    .eq("id", event).eq("status", "open").select("item_id,quantity").single();
  if (awarded.error) back(path, "error", "This event is already closed.");
  // The awarded price becomes history, so the next prediction learns from it.
  const { error } = await db.from("ppx_prices").insert({ item_id: awarded.data!.item_id, supplier_id: quote.data!.supplier_id,
    unit_price: quote.data!.unit_price, quantity: awarded.data!.quantity, purchased_on: new Date().toISOString().slice(0, 10) });
  done(path, error, "Awarded. The price was added to the item's history.");
}

export async function generateBrief(form: FormData) {
  const { db } = await requireUser();
  const event = id.parse(form.get("event_id"));
  const path = `/app/events/${event}`;
  if (!aiConfigured()) back(path, "error", "AI briefs are not configured yet.");
  const quoteId = id.parse(form.get("quote_id"));
  const [e, q] = await Promise.all([
    db.from("ppx_events").select("*, ppx_items(name,unit)").eq("id", event).single(),
    db.from("ppx_quotes").select("unit_price,lead_days,ppx_suppliers(name)").eq("id", quoteId).eq("event_id", event).single(),
  ]);
  if (e.error || q.error) back(path, "error", "Quote not found.");
  const allowed = await db.rpc("ppx_consume", { p_kind: "ai_brief" });
  if (!allowed.data) back("/app/billing", "error", allowed.error?.message ?? "You have used this month's allowance.");
  const ev = e.data!, qt = q.data!;
  const counter = counterOffer(Number(qt.unit_price), { price: Number(ev.predicted_price), low: Number(ev.predicted_low) });
  let brief;
  try {
    brief = await negotiationBrief({ item: ev.ppx_items?.name, unit: ev.ppx_items?.unit, quantity: ev.quantity,
      needed_by: ev.needed_by, predicted_price: ev.predicted_price, supplier: qt.ppx_suppliers, quoted_price: qt.unit_price,
      lead_days: qt.lead_days, suggested_counter_offer: counter });
  } catch (err) {
    console.error(err);
    back(path, "error", "The AI service did not return a usable brief. Please try again.");
  }
  done(path, (await db.from("ppx_events").update({ ai_brief: brief }).eq("id", event)).error, "Brief ready.");
}

export async function saveSettings(form: FormData) {
  const { db, user } = await requireUser();
  const v = parse(z.object({ full_name: z.string().trim().max(200), company: z.string().trim().max(200),
    currency: z.enum(["USD", "EUR", "GBP", "NGN", "CAD", "AUD"]) }), form, "/app/settings");
  done("/app/settings", (await db.from("ppx_accounts").upsert({ user_id: user.id, ...v })).error, "Settings saved.");
}

export async function createInvite(form: FormData) {
  const { db } = await requireUser();
  const event = id.parse(form.get("event_id"));
  const path = `/app/events/${event}`;
  const v = parse(z.object({ event_id: id, supplier_id: id }), form, path);
  const { error } = await db.from("ppx_invites").upsert(v, { onConflict: "event_id,supplier_id", ignoreDuplicates: true });
  done(path, error, "Quote link ready. Copy it and send it to the supplier.");
}
