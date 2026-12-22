"use client";
import { useActionState } from "react";
import { sendLead } from "@/app/lead-action";

export function LeadForm({ kind }: { kind: "contact" | "partner" | "supplier" | "newsletter" }) {
  const [state, action, pending] = useActionState(sendLead, null);
  if (state?.ok) return <p role="status" className="card self-start">Thank you. Your details were received.</p>;
  return (
    <form action={action} className="card grid gap-3 self-start">
      <input type="hidden" name="kind" value={kind} />
      {kind !== "newsletter" && <><input className="input" name="name" placeholder="Your name" aria-label="Your name" required />
        <input className="input" name="company" placeholder="Company" aria-label="Company" /></>}
      <input className="input" name="email" type="email" placeholder="Work email" aria-label="Work email" required />
      {kind !== "newsletter" && <textarea className="input" name="message" rows={4} placeholder="How can we help?" aria-label="Message" required />}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {state?.error && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
      <button className="btn" disabled={pending}>{pending ? "Sending…" : kind === "newsletter" ? "Subscribe" : "Send"}</button>
    </form>
  );
}
