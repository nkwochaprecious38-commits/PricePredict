import { notFound } from "next/navigation";
import { z } from "zod";
import { submitQuote } from "./actions";
import { Logo, Notice } from "@/components/site";
import { Submit } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Quote request", robots: { index: false }, referrer: "no-referrer" as const };

export default async function Quote({ params, searchParams }: { params: Promise<{ token: string }>; searchParams: Promise<{ error?: string; message?: string }> }) {
  const { token } = await params;
  if (!z.uuid().safeParse(token).success) notFound();
  const db = await createClient();
  const { data: v } = await db.rpc("ppx_invite_view", { p_token: token });
  if (!v) notFound();
  return (
    <main className="dotbg grid min-h-screen place-items-center bg-cream px-5 py-10">
      <div className="card flex w-full max-w-md flex-col gap-4 p-8">
        <Logo />
        <h1 className="text-2xl">{v.buyer} invites {v.supplier} to quote</h1>
        <p className="text-sm text-muted">{v.title}: {Number(v.quantity)} {v.unit} of {v.item}{v.needed_by && `, needed by ${v.needed_by}`}</p>
        <Notice {...await searchParams} />
        {v.your_price != null && <p className="rounded bg-cream p-3 text-sm">Your current quote: <strong>{v.currency} {Number(v.your_price)}</strong> per {v.unit}. Rank {v.rank} of {v.quotes}.</p>}
        {v.open ? (
          <form action={submitQuote} className="grid gap-3">
            <input type="hidden" name="token" value={token} />
            <label className="text-sm">Unit price ({v.currency})<input className="input mt-1" name="unit_price" type="number" step="0.0001" min="0.0001" required /></label>
            <label className="text-sm">Lead time in days<input className="input mt-1" name="lead_days" type="number" min="0" max="3650" /></label>
            <Submit>{v.your_price == null ? "Submit quote" : "Revise quote"}</Submit>
          </form>
        ) : <p className="text-sm">This event is closed.</p>}
      </div>
    </main>
  );
}
