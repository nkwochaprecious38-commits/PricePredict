import Link from "next/link";
import { Footer, Header } from "@/components/site";
import { PAGES } from "@/lib/content";
import { GLOSSARY, POSTS } from "@/lib/content/resources";

export const metadata = { title: "Search" };
const INDEX = [
  ...Object.entries(PAGES).map(([s, p]) => ({ href: `/${s}`, title: p.title, text: p.description })),
  ...POSTS.map((p) => ({ href: `/blog/${p.slug}`, title: p.title, text: p.excerpt })),
  ...GLOSSARY.map(([t, d]) => ({ href: `/glossary#${t[0]}`, title: t, text: d })),
  { href: "/pricing", title: "Pricing", text: "Plans and monthly allowances." },
];
export default async function Search({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = String((await searchParams).q ?? "").trim().slice(0, 100);
  const hits = q ? INDEX.filter((r) => `${r.title} ${r.text}`.toLowerCase().includes(q.toLowerCase())).slice(0, 30) : [];
  return (<><Header /><main className="wrap max-w-3xl py-12">
    <h1 className="h2">Search</h1>
    <form className="mt-6 flex gap-2"><input className="input" name="q" defaultValue={q} placeholder="Search pages and terms" aria-label="Search" /><button className="btn">Search</button></form>
    <ul className="mt-8 space-y-5">{hits.map((h) => <li key={h.href + h.title}><Link className="text-xl text-leaf" href={h.href}>{h.title}</Link><p className="text-sm text-muted">{h.text}</p></li>)}</ul>
    {q && !hits.length && <p className="mt-8 text-muted">Nothing matched “{q}”.</p>}
  </main><Footer /></>);
}
