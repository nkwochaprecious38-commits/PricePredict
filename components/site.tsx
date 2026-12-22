import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";
import { Submit } from "./ui";

export const Logo = () => (
  <Link href="/" aria-label="PricePredict home"><Image src="/logo.png" alt="PricePredict" width={176} height={38} priority /></Link>
);

export function Notice({ error, message }: { error?: string; message?: string }) {
  if (error) return <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>;
  if (message) return <p role="status" className="rounded-md bg-leaf/10 px-3 py-2 text-sm text-forest">{message}</p>;
  return null;
}

export async function Header() {
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  return (
    <header className="border-b border-forest/10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-5 py-4">
        <Logo />
        <nav className="ml-auto flex items-center gap-3 text-sm">
          <Link href="/pricing" className="px-2">Pricing</Link>
          {user ? (<>
            <Link href="/app" className="btn">Dashboard</Link>
            <form action={signOut}><Submit className="btn-alt">Sign out</Submit></form>
          </>) : (<>
            <Link href="/login" className="btn-alt">Sign in</Link>
            <Link href="/signup" className="btn">Get started</Link>
          </>)}
        </nav>
      </div>
    </header>
  );
}

export function AuthShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-5 px-5 py-10">
      <Logo />
      <h1 className="text-2xl font-bold">{title}</h1>
      {children}
    </main>
  );
}
