import { Notice } from "@/components/site";
import { account } from "@/lib/data";
import { PLANS } from "@/lib/plans";

export default async function Billing({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const { user, plan, used, limit } = await account();
  return (<>
    <h1 className="text-2xl font-bold">Billing</h1>
    <Notice {...await searchParams} />
    <div className="card"><p>Current plan: <strong>{plan?.name ?? "Free"}</strong></p>
      <p className="text-sm">{used} of {limit} predictions and AI briefs used this month.</p>
      <progress className="mt-2 w-full accent-leaf" max={limit} value={used} /></div>
    <div className="grid gap-4 md:grid-cols-3">
      {PLANS.map((p) => (
        <div key={p.id} className="card flex flex-col gap-2">
          <h2 className="font-bold">{p.name}</h2>
          <p className="text-3xl font-bold">${p.price}<span className="text-sm font-normal"> / month</span></p>
          <p className="text-sm">{p.limit} per month</p>
          {plan?.id === p.id ? <span className="btn-alt mt-auto">Current plan</span> :
            <a className="btn mt-auto" href={`${p.link}?client_reference_id=${user.id}&prefilled_email=${encodeURIComponent(user.email ?? "")}`}>Upgrade</a>}
        </div>
      ))}
    </div>
    <p className="text-xs text-forest/60">Your plan changes once Stripe confirms the payment to our server. If you are switching from one paid plan to another, contact us to cancel the old one so you are not charged twice.</p>
  </>);
}
