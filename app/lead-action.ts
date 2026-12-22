"use server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const lead = z.object({ kind: z.enum(["contact", "partner", "supplier", "newsletter"]), email: z.email().max(200),
  name: z.string().max(200).optional(), company: z.string().max(200).optional(), message: z.string().max(4000).optional() });

export async function sendLead(_: unknown, form: FormData): Promise<{ ok?: boolean; error?: string }> {
  if (form.get("website")) return { ok: true }; // honeypot
  const v = lead.safeParse(Object.fromEntries(form));
  if (!v.success) return { error: "Please check the form and try again." };
  const db = await createClient();
  const { error } = await db.from("ppx_leads").insert(v.data);
  if (error) { console.error(error.message); return { error: "We could not send this right now. Please try again later." }; }
  return { ok: true };
}
