import Link from "next/link";
import { requestReset } from "@/app/auth/actions";
import { AuthShell, Notice } from "@/components/site";
import { Submit } from "@/components/ui";

export const metadata = { title: "Reset your password" };

export default async function ForgotPasswordPage({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  return (
    <AuthShell title="Reset your password">
      <Notice {...await searchParams} />
      <form action={requestReset} className="flex flex-col gap-3">
        <label className="text-sm">Email<input className="input mt-1" name="email" type="email" autoComplete="email" required /></label>
        <Submit>Send reset link</Submit>
      </form>
      <p className="text-sm"><Link className="underline" href="/login">Back to sign in</Link></p>
    </AuthShell>
  );
}
