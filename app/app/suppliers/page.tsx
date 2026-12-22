import { addSupplier } from "../actions";
import { Notice } from "@/components/site";
import { Submit } from "@/components/ui";
import { account } from "@/lib/data";

export default async function Suppliers({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const { db } = await account();
  const { data } = await db.from("ppx_suppliers").select("*").order("name").limit(1000);
  return (<>
    <h1 className="text-2xl font-bold">Suppliers</h1>
    <Notice {...await searchParams} />
    <form action={addSupplier} className="card grid gap-3 sm:grid-cols-4">
      <input className="input" name="name" placeholder="Supplier name" aria-label="Supplier name" required />
      <input className="input" name="email" type="email" placeholder="Email (optional)" aria-label="Email" />
      <input className="input" name="category" placeholder="Category (optional)" aria-label="Category" />
      <Submit>Add supplier</Submit>
    </form>
    <div className="card overflow-x-auto">
      {data?.length ? <table className="table"><thead><tr><th>Name</th><th>Email</th><th>Category</th></tr></thead>
        <tbody>{data.map((s) => <tr key={s.id}><td>{s.name}</td><td>{s.email ?? "—"}</td><td>{s.category ?? "—"}</td></tr>)}</tbody></table>
        : <p className="text-sm">No suppliers yet.</p>}
    </div>
  </>);
}
