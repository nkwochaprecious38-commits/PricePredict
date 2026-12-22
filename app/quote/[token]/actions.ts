"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export async function submitQuote(form: FormData) {
  const token = z.uuid().parse(form.get("token"));
  const v = z.object({ unit_price: z.coerce.number().positive().max(1e12),
    lead_days: z.union([z.literal("").transform(() => null), z.coerce.number().int().min(0).max(3650)]) }).safeParse(Object.fromEntries(form));
  if (!v.success) redirect(`/quote/${token}?error=Check the price and lead time.`);
  const db = await createClient();
  const { data, error } = await db.rpc("ppx_invite_quote", { p_token: token, p_price: v.data.unit_price, p_lead: v.data.lead_days });
  if (error || !data) redirect(`/quote/${token}?error=The quote could not be saved. The event may be closed.`);
  redirect(`/quote/${token}?message=Quote received. Thank you.`);
}
