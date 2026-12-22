import Link from "next/link";
import { updatePassword } from "@/app/auth/actions";
import { AuthShell, Notice } from "@/components/site";
import { Submit } from "@/components/ui";

export const metadata = { title: "Choose a new password" };

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  return (
    <AuthShell title="Choose a new password">
      <Notice {...await searchParams} />
      <form action={updatePassword} className="flex flex-col gap-3">
        <label className="text-sm">Password<input className="input mt-1" name="password" type="password" minLength={8} autoComplete="new-password" required /></label>
        <Submit>Save password</Submit>
      </form>
      <p className="text-sm"><Link className="underline" href="/login">Back to sign in</Link></p>
    </AuthShell>
  );
}
