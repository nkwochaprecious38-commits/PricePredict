"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/content/nav";

export function Nav({ auth }: { auth: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => { setOpen(false); (document.activeElement as HTMLElement | null)?.blur(); }, [path]);
  return (<>
    <nav aria-label="Main" className="hidden items-center gap-1 text-sm font-medium xl:flex">
      {NAV.map((n) => n.href ? <Link key={n.label} href={n.href} className="px-3 py-2 hover:text-leaf">{n.label}</Link> : (
        <div key={n.label} className="group relative">
          <button type="button" className="px-3 py-6 group-hover:text-leaf group-focus-within:text-leaf">{n.label}</button>
          <div className="invisible absolute top-full left-0 z-30 w-72 rounded border border-line bg-white p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
            {n.items!.map(([href, label]) => <Link key={href} href={href} className="block rounded px-3 py-2 font-normal hover:bg-cream hover:text-leaf">{label}</Link>)}
          </div>
        </div>))}
    </nav>
    <div className="ml-auto flex items-center gap-2">
      {auth}
      <button type="button" className="btn-alt xl:hidden" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
    </div>
    {open && (
      <div className="absolute inset-x-0 top-full z-30 max-h-[75vh] overflow-y-auto border-y border-line bg-white px-5 py-3 xl:hidden">
        {NAV.map((n) => n.href ? <Link key={n.label} href={n.href} className="block border-b border-line py-3">{n.label}</Link> : (
          <details key={n.label} className="border-b border-line py-3"><summary>{n.label}</summary>
            {n.items!.map(([href, label]) => <Link key={href} href={href} className="block py-2 pl-3 text-muted">{label}</Link>)}
          </details>))}
        <Link href="/login" className="block py-3">Sign in</Link>
      </div>)}
  </>);
}
