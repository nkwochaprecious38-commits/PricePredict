import Link from "next/link";
import { signOut } from "@/app/auth/actions";
import { Logo } from "@/components/site";
import { Submit } from "@/components/ui";
import { account } from "@/lib/data";

export const metadata = { title: "Dashboard" };
const NAV = [["/app", "Overview"], ["/app/events", "Sourcing events"], ["/app/items", "Items & prices"],
  ["/app/suppliers", "Suppliers"], ["/app/billing", "Billing"], ["/app/settings", "Settings"]];

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, used, limit, plan, setupError } = await account();
  return (
    <div className="min-h-screen md:grid md:grid-cols-[15rem_1fr]">
      <aside className="flex flex-col gap-5 border-b border-forest/10 bg-white p-4 md:border-r md:border-b-0">
        <Logo />
        <nav className="flex gap-1 overflow-x-auto text-sm md:flex-col">
          {NAV.map(([href, label]) => <Link key={href} href={href} className="whitespace-nowrap rounded-md px-3 py-2 hover:bg-leaf/10">{label}</Link>)}
        </nav>
        <div className="space-y-2 text-xs md:mt-auto">
          <p className="truncate">{user.email}</p>
          <p>{plan?.name ?? "Free"} plan · {used}/{limit} used this month</p>
          <form action={signOut}><Submit className="btn-alt w-full">Sign out</Submit></form>
        </div>
      </aside>
      <main className="min-w-0 space-y-6 p-5 md:p-8">
        {setupError ? (
          <div className="card"><h1 className="text-xl font-bold">One setup step left</h1>
            <p className="mt-2 text-sm">The database tables are not available. Run <code>supabase/migrations/001_init.sql</code> in the Supabase SQL editor, then reload.</p>
            <p className="mt-2 text-xs text-forest/60">{setupError.message}</p></div>
        ) : children}
      </main>
    </div>
  );
}
