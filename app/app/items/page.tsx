import Link from "next/link";
import { addItem, importCsv } from "../actions";
import { Notice } from "@/components/site";
import { Submit } from "@/components/ui";
import { account } from "@/lib/data";

export default async function Items({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const { db } = await account();
  const { data } = await db.from("ppx_items").select("*, ppx_prices(count)").order("name").limit(1000);
  return (<>
    <h1 className="text-2xl font-bold">Items & prices</h1>
    <Notice {...await searchParams} />
    <form action={addItem} className="card grid gap-3 sm:grid-cols-4">
      <input className="input" name="name" placeholder="Item name" aria-label="Item name" required />
      <input className="input" name="category" placeholder="Category (optional)" aria-label="Category" />
      <input className="input" name="unit" defaultValue="unit" aria-label="Unit of measure" required />
      <Submit>Add item</Submit>
    </form>
    <form action={importCsv} className="card flex flex-wrap items-center gap-3 text-sm">
      <p className="w-full">Import purchase history as CSV with columns <code>item,unit_price,quantity,date</code> (date as YYYY-MM-DD).</p>
      <input type="file" name="file" accept=".csv,text/csv" aria-label="CSV file" required />
      <Submit className="btn-alt">Import CSV</Submit>
    </form>
    <div className="card overflow-x-auto">
      {data?.length ? <table className="table"><thead><tr><th>Item</th><th>Category</th><th>Unit</th><th>Prices recorded</th></tr></thead>
        <tbody>{data.map((i) => <tr key={i.id}><td><Link className="underline" href={`/app/items/${i.id}`}>{i.name}</Link></td>
          <td>{i.category ?? "—"}</td><td>{i.unit}</td><td>{i.ppx_prices[0]?.count ?? 0}</td></tr>)}</tbody></table>
        : <p className="text-sm">No items yet.</p>}
    </div>
  </>);
}
