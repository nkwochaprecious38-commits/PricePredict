import Link from "next/link";
import { Chart } from "@/components/chart";
import { Notice } from "@/components/site";
import { account } from "@/lib/data";
import { savings } from "@/lib/predict";

type SP = Promise<{ error?: string; message?: string }>;

export default async function Overview({ searchParams }: { searchParams: SP }) {
  const { db, money } = await account();
  const { data: events = [] } = await db.from("ppx_events").select("*").order("created_at", { ascending: false }).limit(1000);
  const all = events ?? [];
  const awarded = all.filter((e) => e.status === "awarded");
  const saved = (e: (typeof all)[number]) => savings(Number(e.predicted_price), Number(e.awarded_price), Number(e.quantity));
  const byMonth = new Map<string, number>();
  [...awarded].reverse().forEach((e) => byMonth.set(e.created_at.slice(0, 7), (byMonth.get(e.created_at.slice(0, 7)) ?? 0) + saved(e)));
  const soon = new Date(Date.now() + 7 * 86_400_000).toISOString().slice(0, 10);
  const due = all.filter((e) => e.status === "open" && e.needed_by && e.needed_by <= soon);
  const stats = [["Open events", all.filter((e) => e.status === "open").length], ["Awarded", awarded.length],
    ["Saved against prediction", money(awarded.reduce((s, e) => s + saved(e), 0))]] as const;
  return (<>
    <h1 className="text-2xl font-bold">Overview</h1>
    <Notice {...await searchParams} />
    {due.map((e) => <p key={e.id} className="rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-900">
      <Link className="underline" href={`/app/events/${e.id}`}>{e.title}</Link> is needed by {e.needed_by}.</p>)}
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map(([k, v]) => <div key={k} className="card"><p className="text-sm text-forest/60">{k}</p><p className="mt-1 text-2xl font-bold">{v}</p></div>)}
    </div>
    {byMonth.size > 0 && <div className="card"><h2 className="mb-3 font-bold">Savings by month</h2>
      <Chart type="bar" label="Savings" data={[...byMonth].map(([x, y]) => ({ x, y }))} /></div>}
    {all.length === 0 && <div className="card text-sm"><h2 className="font-bold">Start here</h2>
      <ol className="mt-2 list-decimal space-y-1 pl-5">
        <li><Link className="underline" href="/app/items">Add items or import your purchase history</Link></li>
        <li><Link className="underline" href="/app/suppliers">Add your suppliers</Link></li>
        <li><Link className="underline" href="/app/events">Create a sourcing event to get a predicted price</Link></li>
      </ol></div>}
  </>);
}
