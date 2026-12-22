import { requireUser } from "./supabase/server";
import { FREE_LIMIT, planFor } from "./plans";

export async function account() {
  const { db, user } = await requireUser();
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0);
  const [profile, sub, usage] = await Promise.all([
    db.from("ppx_accounts").select("*").maybeSingle(),
    db.from("ppx_subscriptions").select("plan,status,stripe_customer_id").maybeSingle(),
    db.from("ppx_usage").select("id", { count: "exact", head: true }).gte("created_at", start.toISOString()),
  ]);
  const active = sub.data && ["active", "trialing"].includes(sub.data.status) ? planFor(sub.data.plan) : undefined;
  const currency: string = profile.data?.currency ?? "USD";
  const money = (v: number | string | null) => v == null ? "—" :
    new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 4 }).format(Number(v));
  return { db, user, profile: profile.data, plan: active, sub: sub.data, used: usage.count ?? 0,
    limit: active?.limit ?? FREE_LIMIT, money, setupError: profile.error };
}
