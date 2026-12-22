import Link from "next/link";
import { signIn } from "@/app/auth/actions";
import { AuthShell, Notice } from "@/components/site";
import { Submit } from "@/components/ui";

export const metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  return (
    <AuthShell title="Sign in">
      <Notice {...await searchParams} />
      <form action={signIn} className="flex flex-col gap-3">
        <label className="text-sm">Email<input className="input mt-1" name="email" type="email" autoComplete="email" required /></label>
        <label className="text-sm">Password<input className="input mt-1" name="password" type="password" minLength={8} autoComplete="current-password" required /></label>
        <Submit>Sign in</Submit>
      </form>
      <p className="text-sm"><Link className="underline" href="/signup">Get started</Link> · <Link className="underline" href="/forgot-password">Forgot password?</Link></p>
    </AuthShell>
  );
}
