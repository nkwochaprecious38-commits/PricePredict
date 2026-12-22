import { createClient } from "@supabase/supabase-js";
import Stripe from "stripe";
import { PLANS } from "@/lib/plans";

// The only place a paid plan is granted: after Stripe's signature has been verified.
export async function POST(req: Request) {
  const { STRIPE_SECRET_KEY: key, STRIPE_WEBHOOK_SECRET: secret, SUPABASE_SERVICE_ROLE_KEY: service } = process.env;
  if (!key || !secret || !service) return new Response("Webhook not configured", { status: 503 });
  const stripe = new Stripe(key);
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(await req.text(), req.headers.get("stripe-signature") ?? "", secret);
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, service, { auth: { persistSession: false } });
  const now = new Date().toISOString();

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const s = event.data.object;
    if (s.payment_status === "unpaid" || !s.client_reference_id || !s.payment_link) return Response.json({ ignored: true });
    const link = await stripe.paymentLinks.retrieve(String(s.payment_link));
    const plan = PLANS.find((p) => p.link === link.url);
    if (!plan) return Response.json({ ignored: true });
    const { error } = await db.from("ppx_subscriptions").upsert({ user_id: s.client_reference_id, plan: plan.id, status: "active",
      stripe_customer_id: s.customer ? String(s.customer) : null, stripe_subscription_id: s.subscription ? String(s.subscription) : null, updated_at: now });
    if (error) return new Response(error.message, { status: 500 }); // Stripe retries
  } else if (event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") {
    const sub = event.data.object;
    const status = event.type.endsWith("deleted") ? "canceled" : sub.status;
    const { error } = await db.from("ppx_subscriptions").update({ status, updated_at: now }).eq("stripe_subscription_id", sub.id);
    if (error) return new Response(error.message, { status: 500 });
  }
  return Response.json({ received: true });
}
