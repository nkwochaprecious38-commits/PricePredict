import Link from "next/link";
import { notFound } from "next/navigation";
import { addQuote, awardQuote, createInvite, generateBrief } from "../../actions";
import { Notice } from "@/components/site";
import { Submit } from "@/components/ui";
import { aiConfigured, briefSchema } from "@/lib/ai";
import { account } from "@/lib/data";
import { counterOffer, savings } from "@/lib/predict";

export default async function Event({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string; message?: string }> }) {
  const { id } = await params;
  const { db, money } = await account();
  const [event, quotes, suppliers, invites] = await Promise.all([
    db.from("ppx_events").select("*, ppx_items(name,unit)").eq("id", id).maybeSingle(),
    db.from("ppx_quotes").select("*, ppx_suppliers(name)").eq("event_id", id).order("unit_price"),
    db.from("ppx_suppliers").select("id,name").order("name"),
    db.from("ppx_invites").select("token, ppx_suppliers(name)").eq("event_id", id),
  ]);
  const e = event.data;
  if (!e) notFound();
  const past = await db.from("ppx_prices").select("unit_price, ppx_suppliers(name)").eq("item_id", e.item_id).not("supplier_id", "is", null).order("unit_price").limit(200);
  const best = [...new Map([...(past.data ?? [])].reverse().map((r) => [(r.ppx_suppliers as unknown as { name: string }).name, Number(r.unit_price)]))].sort((a, b) => a[1] - b[1]).slice(0, 3);
  const open = e.status === "open";
  const brief = briefSchema.safeParse(e.ai_brief);
  return (<>
    <h1 className="text-2xl font-bold">{e.title}</h1>
    <p className="text-sm">{Number(e.quantity)} {e.ppx_items?.unit} of {e.ppx_items?.name} · {e.status}{e.needed_by && ` · needed by ${e.needed_by}`}</p>
    <Notice {...await searchParams} />
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="card"><p className="text-sm text-forest/60">Predicted unit price</p><p className="text-2xl font-bold">{money(e.predicted_price)}</p></div>
      <div className="card"><p className="text-sm text-forest/60">Expected range</p><p className="text-lg font-bold">{money(e.predicted_low)} to {money(e.predicted_high)}</p>
        <p className="text-xs">{e.confidence} confidence · {e.sample_size} prices</p></div>
      <div className="card"><p className="text-sm text-forest/60">{open ? "Predicted spend" : "Saved against prediction"}</p><p className="text-2xl font-bold">
        {money(open ? Number(e.predicted_price) * Number(e.quantity) : savings(Number(e.predicted_price), Number(e.awarded_price), Number(e.quantity)))}</p></div>
    </div>
    <div className="card overflow-x-auto">
      <h2 className="mb-3 font-bold">Supplier quotes</h2>
      {best.length > 0 && <p className="mb-3 text-sm text-muted">Suggested to invite, from your history: {best.map(([n, v]) => `${n} (best ${money(v)})`).join(", ")}.</p>}
      {quotes.data?.length ? <table className="table"><thead><tr><th>Supplier</th><th>Unit price</th><th>Total</th><th>Lead time</th><th>Suggested counter</th><th></th></tr></thead>
        <tbody>{quotes.data.map((q) => {
          const counter = counterOffer(Number(q.unit_price), { price: Number(e.predicted_price), low: Number(e.predicted_low) });
          return <tr key={q.id}><td>{q.ppx_suppliers?.name}{e.awarded_quote_id === q.id && " ✓ awarded"}</td><td>{money(q.unit_price)}</td><td>{money(Number(q.unit_price) * Number(e.quantity))}</td>
            <td>{q.lead_days == null ? "—" : `${q.lead_days} days`}</td><td>{counter == null ? "At or below target" : money(counter)}</td>
            <td>{open && <div className="flex justify-end gap-2">
              {aiConfigured() && <form action={generateBrief}><input type="hidden" name="event_id" value={id} /><input type="hidden" name="quote_id" value={q.id} /><Submit className="btn-alt">AI brief</Submit></form>}
              <form action={awardQuote}><input type="hidden" name="event_id" value={id} /><input type="hidden" name="quote_id" value={q.id} /><Submit>Award</Submit></form>
            </div>}</td></tr>;
        })}</tbody></table> : <p className="text-sm">No quotes yet.</p>}
    </div>
    {open && (suppliers.data?.length ? (
      <form action={addQuote} className="card grid gap-3 sm:grid-cols-4">
        <input type="hidden" name="event_id" value={id} />
        <select className="input" name="supplier_id" aria-label="Supplier">{suppliers.data.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
        <input className="input" name="unit_price" type="number" step="0.0001" min="0.0001" placeholder="Quoted unit price" aria-label="Quoted unit price" required />
        <input className="input" name="lead_days" type="number" min="0" placeholder="Lead time (days)" aria-label="Lead time in days" />
        <Submit>Add quote</Submit>
      </form>
    ) : <p className="card text-sm"><Link className="underline" href="/app/suppliers">Add a supplier</Link> to record quotes.</p>)}
    {e.status === "open" && suppliers.data?.length ? (
      <div className="card space-y-3 text-sm">
        <h2 className="font-bold">Supplier quote links</h2>
        <p className="text-muted">Suppliers quote without an account. They see their rank, never your prediction or other prices.</p>
        <form action={createInvite} className="flex flex-wrap gap-2"><input type="hidden" name="event_id" value={id} />
          <select className="input !w-auto" name="supplier_id" aria-label="Supplier to invite">{suppliers.data.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
          <Submit className="btn-alt">Create link</Submit></form>
        {invites.data?.map((v) => <label key={v.token} className="block">{(v.ppx_suppliers as unknown as { name: string } | null)?.name}
          <input className="input mt-1" readOnly value={`${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/quote/${v.token}`} /></label>)}
      </div>) : null}
    {brief.success && <div className="card space-y-3 text-sm"><h2 className="font-bold">Negotiation brief (AI-written, check before sending)</h2>
      <p>{brief.data.summary}</p>
      <ul className="list-disc pl-5">{brief.data.talking_points.map((t, i) => <li key={i}>{t}</li>)}</ul>
      <pre className="whitespace-pre-wrap rounded-md bg-cream p-3 font-sans">{brief.data.email_draft}</pre></div>}
  </>);
}
