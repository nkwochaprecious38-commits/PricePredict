import Link from "next/link";
import { createEvent } from "../actions";
import { Notice } from "@/components/site";
import { Submit } from "@/components/ui";
import { account } from "@/lib/data";

export default async function Events({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const { db, money } = await account();
  const [events, items] = await Promise.all([
    db.from("ppx_events").select("*, ppx_items(name)").order("created_at", { ascending: false }).limit(500),
    db.from("ppx_items").select("id,name").order("name").limit(1000),
  ]);
  return (<>
    <h1 className="text-2xl font-bold">Sourcing events</h1>
    <Notice {...await searchParams} />
    {items.data?.length ? (
      <form action={createEvent} className="card grid gap-3 sm:grid-cols-5">
        <input className="input" name="title" placeholder="Event title" aria-label="Event title" required />
        <select className="input" name="item_id" aria-label="Item" required>{items.data.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}</select>
        <input className="input" name="quantity" type="number" step="any" min="0.0001" placeholder="Quantity" aria-label="Quantity" required />
        <input className="input" name="needed_by" type="date" aria-label="Needed by (optional)" />
        <Submit>Predict price</Submit>
      </form>
    ) : <p className="card text-sm">Add an item with price history first. <Link className="underline" href="/app/items">Go to items</Link></p>}
    <div className="card overflow-x-auto">
      {events.data?.length ? <table className="table"><thead><tr><th>Event</th><th>Item</th><th>Quantity</th><th>Predicted</th><th>Status</th></tr></thead>
        <tbody>{events.data.map((e) => <tr key={e.id}><td><Link className="underline" href={`/app/events/${e.id}`}>{e.title}</Link></td>
          <td>{e.ppx_items?.name}</td><td>{Number(e.quantity)}</td><td>{money(e.predicted_price)}</td><td>{e.status}</td></tr>)}</tbody></table>
        : <p className="text-sm">No sourcing events yet.</p>}
    </div>
  </>);
}
