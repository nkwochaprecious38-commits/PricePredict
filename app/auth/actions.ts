"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const creds = z.object({ email: z.email(), password: z.string().min(8, "Password must be at least 8 characters.") });
const fail = (path: string, msg: string): never => redirect(`${path}?error=${encodeURIComponent(msg)}`);

export async function signIn(form: FormData) {
  const input = creds.safeParse(Object.fromEntries(form));
  if (!input.success) fail("/login", input.error.issues[0].message);
  const db = await createClient();
  const { error } = await db.auth.signInWithPassword(input.data!);
  if (error) fail("/login", error.message);
  redirect("/app");
}

export async function signUp(form: FormData) {
  const input = creds.safeParse(Object.fromEntries(form));
  if (!input.success) fail("/signup", input.error.issues[0].message);
  const db = await createClient();
  const { data, error } = await db.auth.signUp(input.data!);
  if (error) fail("/signup", error.message);
  if (!data.session) redirect("/login?message=Check your email to confirm your account, then sign in.");
  redirect("/app");
}

export async function signOut() {
  const db = await createClient();
  await db.auth.signOut({ scope: "local" });
  redirect("/login?message=You have signed out.");
}

export async function requestReset(form: FormData) {
  const email = z.email().safeParse(form.get("email"));
  if (!email.success) fail("/forgot-password", "Enter a valid email address.");
  const db = await createClient();
  const { error } = await db.auth.resetPasswordForEmail(email.data!, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?next=/reset-password`,
  });
  if (error) fail("/forgot-password", error.message);
  redirect("/forgot-password?message=If that account exists, a reset link is on its way.");
}

export async function updatePassword(form: FormData) {
  const pw = creds.shape.password.safeParse(form.get("password"));
  if (!pw.success) fail("/reset-password", pw.error.issues[0].message);
  const db = await createClient();
  const { error } = await db.auth.updateUser({ password: pw.data! });
  if (error) fail("/reset-password", error.message);
  redirect("/app?message=Password updated.");
}
