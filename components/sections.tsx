import Link from "next/link";
import { Art, type ArtKind } from "./art";
import { Tabs, Steps, Stories } from "./interactive";
import { LeadForm } from "./lead-form";
import type { Section } from "@/lib/content/types";

const Btn = ({ href, children, alt }: { href: string; children: React.ReactNode; alt?: boolean }) =>
  <Link href={href} className={alt ? "btn-alt" : "btn"}>{children} <span aria-hidden>→</span></Link>;

export function CtaBand() {
  return (
    <section className="dotbg bg-cream px-5 py-24 text-center">
      <h2 className="h2">Know the price first.<br />Keep the margin.</h2>
      <div className="mt-8 flex justify-center gap-3"><Btn href="/signup">Get started</Btn><Btn href="/login" alt>Sign in</Btn></div>
    </section>
  );
}

export function Render({ s, i }: { s: Section; i: number }) {
  switch (s.t) {
    case "heroCenter": return (
      <section className="wrap rise pt-10 text-center">
        <p className="eyebrow justify-center">{s.eyebrow}</p>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl leading-tight md:text-[46px] md:leading-[56px]">{s.title}</h1>
        {s.body && <p className="mx-auto mt-4 max-w-2xl text-muted">{s.body}</p>}
        <Art kind="scene" seed={s.seed} className="mt-8 h-56 w-full rounded md:h-[360px]" />
      </section>);
    case "heroSplit": return (
      <section className={`overflow-hidden ${s.dark ? "bg-forest text-white" : "bg-sky"}`}>
        <div className="wrap rise grid items-center gap-10 py-16 md:grid-cols-2">
          <div><h1 className="text-4xl md:text-[52px] md:leading-[58px]">{s.title}</h1><p className="mt-5 max-w-md opacity-80">{s.body}</p>
            <div className="mt-8"><Btn href={s.href ?? "/signup"}>{s.cta ?? "Get started"}</Btn></div></div>
          <div className="grid aspect-[4/3] w-full max-w-lg place-items-center justify-self-end rounded bg-white p-8"><Art kind={s.art} className="h-full" /></div>
        </div>
      </section>);
    case "heroPlain": return (
      <section className={`text-center ${s.dark ? "bg-forest text-white" : "dotbg bg-cream"}`}>
        <div className="wrap rise py-20"><h1 className="mx-auto max-w-2xl text-4xl md:text-[46px] md:leading-[56px]">{s.title}</h1>
          <p className="mx-auto mt-4 max-w-xl opacity-75">{s.body}</p>{s.cta && <div className="mt-8"><Btn href={s.href!}>{s.cta}</Btn></div>}</div>
      </section>);
    case "heading": return <section className="wrap pt-12"><h1 className="h2">{s.title}</h1>{s.body && <p className="mt-3 max-w-2xl text-muted">{s.body}</p>}</section>;
    case "features": return (
      <section className="wrap py-16">
        <h2 className="max-w-xs text-2xl leading-tight">{s.title}</h2>
        <div className={`mt-8 grid gap-8 sm:grid-cols-2 ${s.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
          {s.items.map(([h, b]) => <div key={h}><span className="mb-4 block size-6 rounded-full border-2 border-forest" /><p className="text-sm text-muted"><strong className="font-semibold text-forest">{h}</strong> {b}</p></div>)}
        </div>
      </section>);
    case "cards": return (
      <section className={`py-16 ${s.grey ? "bg-cream" : ""}`}>
        <div className="wrap">
          <h2 className="h2 text-center">{s.title}</h2>
          <div className={`mx-auto mt-10 grid gap-3 ${s.items.length === 3 ? "lg:grid-cols-3" : "max-w-5xl md:grid-cols-2"}`}>
            {s.items.map((c) => (
              <article key={c.title} className={`flex flex-col rounded p-6 text-center transition hover:-translate-y-0.5 hover:shadow-lg ${s.grey ? "bg-white" : "bg-cream"}`}>
                {c.eyebrow && <p className="mb-2 text-xs font-medium uppercase tracking-wider">{c.eyebrow}</p>}
                {c.title && <h3 className="text-xl">{c.title}</h3>}
                {c.art && <Art kind={c.art} className="mx-auto my-5 h-44" />}
                <p className="mt-2 text-sm text-muted">{c.body}</p>
                {c.href && <Link className="mt-4 text-sm font-medium text-leaf" href={c.href}>Learn more →</Link>}
              </article>))}
          </div>
          {s.cta && <div className="mt-6 text-center"><Btn href={s.cta[0]}>{s.cta[1]}</Btn></div>}
        </div>
      </section>);
    case "tabs": return (
      <section className="bg-forest py-16 text-white">
        <div className="wrap"><h2 className="h2 text-center">{s.title}</h2><Tabs items={s.items} />
          {s.cta && <div className="mt-6 text-center"><Btn href={s.cta[0]}>{s.cta[1]}</Btn></div>}</div>
      </section>);
    case "steps": return (
      <section className="dotbg bg-cream py-16"><div className="wrap"><h2 className="h2 text-center">{s.title}</h2>
        <ol className="mt-10 grid border-y border-line bg-white/80 md:grid-cols-2 lg:grid-cols-4">
          {s.items.map(([h, b], n) => <li key={h} className="border-line p-6 lg:border-l lg:first:border-l-0"><p className="eyebrow">Step {n + 1}</p><h3 className="mt-8 text-xl">{h}</h3><p className="mt-3 text-sm text-muted">{b}</p></li>)}
        </ol></div></section>);
    case "timeline": return (
      <section className="wrap py-16"><h2 className="h2 text-center">{s.title}</h2><p className="mt-3 text-center text-muted">{s.body}</p><Steps items={s.items} /></section>);
    case "split": return (
      <section className="wrap py-16">
        {s.eyebrow && <p className="eyebrow justify-center">{s.eyebrow}</p>}
        <h2 className="mx-auto mt-3 max-w-2xl text-center text-3xl md:text-4xl">{s.title}</h2>
        <div className="mt-10 grid items-center gap-10 md:grid-cols-2">
          <ul className={`space-y-6 ${s.flip ? "md:order-2" : ""}`}>{s.items.map(([h, b]) => <li key={h}><p className="flex items-center gap-2 font-medium before:size-1.5 before:rounded-full before:bg-leaf">{h}</p><p className="mt-1.5 text-sm text-muted">{b}</p></li>)}</ul>
          <div className="grid aspect-[4/3] place-items-center rounded bg-cream p-8"><Art kind={s.art} seed={i} className="h-full" /></div>
        </div>
      </section>);
    case "intelligence": return (
      <section className="relative overflow-hidden bg-cream py-20">
        <Art kind="globe" className="absolute top-1/2 -right-24 h-[140%] -translate-y-1/2 opacity-70" />
        <div className="wrap relative"><p className="text-xs uppercase tracking-wider">{s.eyebrow}</p>
          <div className="mt-4 max-w-md border-l-2 border-leaf pl-4"><h2 className="h2">{s.title}</h2></div><p className="mt-4 max-w-md text-muted">{s.body}</p></div>
      </section>);
    case "stats": return (
      <section className="wrap py-12"><div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
        {s.items.map(([k, v, b], n) => <div key={k} className={`rounded p-4 ${["bg-line", "bg-leaf text-white", "bg-forest text-white"][n % 3]}`}>
          <p className="eyebrow">{k}</p><p className="mt-3 text-3xl">{v}</p><p className="mt-2 text-sm opacity-80">{b}</p></div>)}
      </div></section>);
    case "rows": return (
      <section className="wrap grid gap-8 py-16 lg:grid-cols-[2fr_3fr]"><h2 className="h2 max-w-sm">{s.title}</h2>
        <div>{s.items.map(([h, b, href]) => <div key={h} className="border-t border-line py-7"><h3 className="text-2xl">{h}</h3><p className="mt-3 max-w-lg text-muted">{b}</p>
          <Link href={href} aria-label={h} className="btn mt-5 size-9 !p-0">→</Link></div>)}</div></section>);
    case "stories": return <section className="wrap py-16"><h2 className="h2 text-center">{s.title}</h2><Stories items={s.items} /></section>;
    case "badges": return (
      <section className="wrap py-16 text-center"><h2 className="text-3xl md:text-4xl">Built for business. Secure by design.</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">Every account&apos;s records are isolated in the database, and sensitive keys never reach the browser.</p>
        <div className="mt-6"><Btn href="/security-compliance">Trust center</Btn></div>
        <ul className="mt-10 grid grid-cols-2 divide-x divide-line border-y border-line md:grid-cols-4">
          {[["RLS", "Row-level security"], ["TLS", "Encrypted in transit"], ["$✓", "Signed payment events"], ["KEY", "Server-only secrets"]].map(([a, b]) =>
            <li key={a} className="grid place-items-center gap-2 py-6"><span className="grid size-16 place-items-center rounded-full border-2 border-forest text-sm font-semibold">{a}</span><span className="text-xs text-muted">{b}</span></li>)}
        </ul></section>);
    case "quad": return (
      <section className="bg-cream py-16"><div className="wrap"><h2 className="h2 text-center">{s.title}</h2>
        <div className="mx-auto mt-10 grid max-w-4xl gap-px bg-line md:grid-cols-2">{s.items.map(([h, b]) => <div key={h} className="bg-cream p-7"><h3 className="font-medium">{h}</h3><p className="mt-2 text-sm text-muted">{b}</p></div>)}</div></div></section>);
    case "links": return (
      <section className="wrap py-16"><h2 className="text-center text-3xl">{s.title}</h2>
        <div className="mt-8 grid gap-3 md:grid-cols-3">{s.items.map(([h, b, href]) => <Link key={href} href={href} className="dotbg group rounded bg-cream p-6 transition hover:shadow-md">
          <span className="float-right rounded border border-line bg-white px-2 group-hover:bg-leaf group-hover:text-white">→</span><h3 className="mt-8 text-xl">{h}</h3><p className="mt-2 text-sm text-muted">{b}</p></Link>)}</div></section>);
    case "banner": return (
      <section className="wrap py-10"><div className="grid gap-8 rounded bg-forest p-8 text-white md:grid-cols-2 md:p-12">
        <div><h2 className="text-3xl">{s.title}</h2><p className="mt-3 text-sm opacity-75">{s.body}</p><div className="mt-6"><Btn href={s.cta[0]}>{s.cta[1]}</Btn></div></div>
        <ul className="space-y-4 self-center text-sm">{s.points.map((p) => <li key={p} className="flex gap-3"><span className="text-leaf">●</span>{p}</li>)}</ul></div></section>);
    case "form": return (
      <section className="dotbg py-16" id="form"><div className="wrap grid gap-10 md:grid-cols-2">
        <div><h2 className="text-3xl md:text-4xl">{s.title}</h2><p className="mt-4 text-muted">{s.body}</p>
          <ul className="mt-6 space-y-3 text-sm text-muted">{s.points.map((p) => <li key={p} className="flex gap-3"><span className="text-leaf">✔</span>{p}</li>)}</ul></div>
        <LeadForm kind={s.kind} />
      </div></section>);
    case "faq": return (
      <section className="wrap py-16"><div className="rounded bg-cream p-6 md:p-8"><h2 className="text-3xl">FAQ</h2><p className="mt-2 mb-6 text-sm text-muted">{s.body}</p>
        {s.items.map(([q, a], n) => <details key={q} open={n === 0} className="group border-t border-line py-4"><summary className="flex cursor-pointer list-none justify-between gap-4 text-sm font-medium">{q}<span className="group-open:hidden">+</span><span className="hidden group-open:inline">−</span></summary><p className="mt-3 max-w-3xl text-sm text-muted">{a}</p></details>)}
      </div></section>);
    case "prose": return (
      <section className="wrap max-w-4xl py-10">{s.items.map(([h, b]) => <div key={h} className="mb-8"><h2 className="text-2xl">{h}</h2>{b.split("\n").map((p) => <p key={p} className="mt-3 text-muted">{p}</p>)}</div>)}</section>);
    case "cta": return <CtaBand />;
  }
}
