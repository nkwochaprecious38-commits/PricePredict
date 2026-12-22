import { notFound } from "next/navigation";
import { addPrice } from "../../actions";
import { Chart } from "@/components/chart";
import { Notice } from "@/components/site";
import { Submit } from "@/components/ui";
import { account } from "@/lib/data";
import { predict } from "@/lib/predict";

export default async function Item({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string; message?: string }> }) {
  const { id } = await params;
  const { db, money } = await account();
  const [item, prices, suppliers] = await Promise.all([
    db.from("ppx_items").select("*").eq("id", id).maybeSingle(),
    db.from("ppx_prices").select("*, ppx_suppliers(name)").eq("item_id", id).order("purchased_on").limit(1000),
    db.from("ppx_suppliers").select("id,name").order("name"),
  ]);
  if (!item.data) notFound();
  const rows = prices.data ?? [];
  const p = predict(rows);
  return (<>
    <h1 className="text-2xl font-bold">{item.data.name}</h1>
    <Notice {...await searchParams} />
    <div className="card">{p ? <p>Predicted price today: <strong>{money(p.price)}</strong> per {item.data.unit}
      <span className="text-sm text-forest/60"> · range {money(p.low)} to {money(p.high)} · {p.confidence} confidence from {p.n} prices</span></p>
      : <p className="text-sm">Record at least two prices to see a prediction.</p>}</div>
    {rows.length > 1 && <div className="card"><Chart type="line" label="Unit price" data={rows.map((r) => ({ x: r.purchased_on, y: Number(r.unit_price) }))} /></div>}
    <form action={addPrice} className="card grid gap-3 sm:grid-cols-5">
      <input type="hidden" name="item_id" value={id} />
      <input className="input" name="unit_price" type="number" step="0.0001" min="0.0001" placeholder="Unit price" aria-label="Unit price" required />
      <input className="input" name="quantity" type="number" step="any" min="0.0001" defaultValue="1" aria-label="Quantity" required />
      <input className="input" name="purchased_on" type="date" aria-label="Purchase date" required />
      <select className="input" name="supplier_id" aria-label="Supplier"><option value="">No supplier</option>
        {suppliers.data?.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
      <Submit>Record price</Submit>
    </form>
    <div className="card overflow-x-auto"><table className="table"><thead><tr><th>Date</th><th>Unit price</th><th>Quantity</th><th>Supplier</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.id}><td>{r.purchased_on}</td><td>{money(r.unit_price)}</td><td>{Number(r.quantity)}</td><td>{r.ppx_suppliers?.name ?? "—"}</td></tr>)}</tbody></table></div>
  </>);
}
