import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";
import { FOOTER } from "@/lib/content/nav";
import { Submit } from "./ui";
import { Nav } from "./nav";

export const Logo = () => (
  <Link href="/" aria-label="PricePredict home" className="shrink-0"><Image src="/logo.png" alt="PricePredict" width={158} height={34} priority /></Link>
);

export function Notice({ error, message }: { error?: string; message?: string }) {
  if (error) return <p role="alert" className="rounded bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>;
  if (message) return <p role="status" className="rounded bg-sky/50 px-3 py-2 text-sm">{message}</p>;
  return null;
}

export async function Header() {
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  return (
    <header>
      <div className="bg-cream">
        <div className="wrap flex h-[38px] items-center justify-end gap-5 text-xs font-medium">
          <Link href="/search" aria-label="Search">⌕ Search</Link>
          <span className="h-4 w-px bg-line" />
          {user ? <form action={signOut}><button className="cursor-pointer">Sign out</button></form> : <Link href="/login">Sign in</Link>}
        </div>
      </div>
      <div className="relative border-b border-line/60">
        <div className="wrap flex h-[72px] items-center gap-6">
          <Logo />
          <Nav auth={user ? <Link href="/app" className="btn">Dashboard</Link> : <Link href="/signup" className="btn">Get started</Link>} />
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-cream">
      <div className="wrap grid gap-10 py-12 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <p className="eyebrow">Latest from PricePredict</p>
          <Link href="/blog/how-a-price-prediction-works" className="mt-4 block w-60 rounded border border-line bg-white p-2 transition hover:shadow-md">
            <div className="dotbg grid h-24 place-items-center rounded bg-forest"><Image src="/logo.png" alt="" width={130} height={28} className="rounded bg-white p-1" /></div>
            <p className="mt-2 text-sm">How a price prediction works</p>
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {FOOTER.map((c) => (
            <div key={c.title}><h2 className="text-xs font-semibold uppercase tracking-wider">{c.title}</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted">{c.links.map(([h, l]) => <li key={h + l}><Link className="hover:text-leaf" href={h}>{l}</Link></li>)}</ul>
            </div>))}
        </div>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-3 border-t border-line py-5 text-xs text-muted">
        <span>Copyright © {new Date().getFullYear()} PricePredict. All rights reserved.</span>
        <span className="flex gap-4"><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms-of-use">Terms of use</Link></span>
      </div>
    </footer>
  );
}

export function AuthShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="dotbg grid min-h-screen place-items-center bg-cream px-5 py-10">
      <div className="card flex w-full max-w-sm flex-col gap-5 p-8">
        <Logo />
        <h1 className="text-3xl">{title}</h1>
        {children}
      </div>
    </main>
  );
}
