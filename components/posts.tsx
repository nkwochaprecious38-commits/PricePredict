import Link from "next/link";
import { Art, type ArtKind } from "./art";
import { Footer, Header } from "./site";
import { LeadForm } from "./lead-form";
import { CtaBand } from "./sections";
import { POSTS } from "@/lib/content/resources";

const KINDS: ArtKind[] = ["trend", "flow", "grid", "bars", "radial", "orbit"];

export function PostList({ title }: { title: string }) {
  const [first, ...rest] = POSTS;
  return (<>
    <Header />
    <main>
      <section className="wrap py-10">
        <h1 className="h2">{title}</h1>
        <Link href={`/blog/${first.slug}`} className="mt-6 grid items-center gap-6 rounded bg-cream p-2 md:grid-cols-2">
          <div className="rounded bg-white p-6"><Art kind={KINDS[0]} className="mx-auto h-64" /></div>
          <div className="p-4 text-center"><p className="text-xs uppercase text-muted">{first.topic}</p><h2 className="mt-3 text-2xl">{first.title}</h2><p className="mt-3 text-sm text-muted">{first.excerpt}</p><p className="mt-4 text-sm font-medium text-leaf">Read more →</p></div>
        </Link>
      </section>
      <section className="wrap py-8"><h2 className="text-3xl">Read the latest</h2>
        <div className="mt-6 grid gap-8 md:grid-cols-3">{rest.map((p, i) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="group">
            <div className="rounded bg-cream p-4"><Art kind={KINDS[(i + 1) % KINDS.length]} className="mx-auto h-40" /></div>
            <p className="mt-3 text-xs uppercase text-muted">{p.topic}</p><h3 className="mt-2 text-lg group-hover:text-leaf">{p.title}</h3><p className="mt-2 text-sm text-muted">{p.excerpt}</p>
          </Link>))}</div>
      </section>
      <section className="wrap max-w-2xl py-10"><h2 className="mb-4 text-2xl">Subscribe to PricePredict updates</h2><LeadForm kind="newsletter" /></section>
      <CtaBand />
    </main>
    <Footer />
  </>);
}
