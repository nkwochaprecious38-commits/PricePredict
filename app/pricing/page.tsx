import Link from "next/link";
import { Footer, Header } from "@/components/site";
import { FREE_LIMIT, PLANS } from "@/lib/plans";

export const metadata = { title: "Pricing" };

export default function Pricing() {
  return (<>
    <Header />
    <main className="mx-auto max-w-5xl px-5 py-16">
      <h1 className="text-center text-4xl font-bold">Pricing</h1>
      <p className="mt-3 text-center text-forest/70">Try {FREE_LIMIT} predictions a month free, then pick the allowance that fits.</p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {PLANS.map((p) => (
          <div key={p.id} className="card flex flex-col gap-3 !bg-cream p-7">
            <h2 className="text-xl font-bold">{p.name}</h2>
            <p className="text-4xl font-bold text-forest">${p.price}<span className="text-base font-normal"> / month</span></p>
            <p className="text-sm">{p.blurb}</p>
            <p className="text-sm font-medium">{p.limit} predictions and AI briefs per month</p>
            <Link href="/app/billing" className="btn mt-auto">Get started</Link>
          </div>
        ))}
      </div>
    </main>
    <Footer />
  </>);
}
