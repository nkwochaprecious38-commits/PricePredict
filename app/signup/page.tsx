import Link from "next/link";
import { signUp } from "@/app/auth/actions";
import { AuthShell, Notice } from "@/components/site";
import { Submit } from "@/components/ui";

export const metadata = { title: "Get started" };

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  return (
    <AuthShell title="Get started">
      <Notice {...await searchParams} />
      <form action={signUp} className="flex flex-col gap-3">
        <label className="text-sm">Email<input className="input mt-1" name="email" type="email" autoComplete="email" required /></label>
        <label className="text-sm">Password<input className="input mt-1" name="password" type="password" minLength={8} autoComplete="new-password" required /></label>
        <Submit>Create account</Submit>
      </form>
      <p className="text-sm">Already registered? <Link className="underline" href="/login">Sign in</Link></p>
    </AuthShell>
  );
}
