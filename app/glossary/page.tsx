import { Footer, Header } from "@/components/site";
import { CtaBand } from "@/components/sections";
import { GLOSSARY } from "@/lib/content/resources";

export const metadata = { title: "Glossary" };
export default function Glossary() {
  const letters = [...new Set(GLOSSARY.map(([t]) => t[0]))];
  return (<><Header /><main>
    <section className="wrap max-w-3xl py-12">
      <h1 className="h2 text-center">Glossary</h1>
      <nav aria-label="Letters" className="mt-8 flex flex-wrap justify-center gap-3 rounded bg-cream p-3 text-sm">{letters.map((l) => <a key={l} href={`#${l}`}>{l}</a>)}</nav>
      {letters.map((l) => <div key={l} id={l} className="mt-10"><h2 className="border-b border-line pb-2 text-3xl">{l}</h2>
        {GLOSSARY.filter(([t]) => t[0] === l).map(([t, d]) => <div key={t} className="mt-4"><h3 className="font-semibold">{t}</h3><p className="text-sm text-muted">{d}</p></div>)}</div>)}
    </section>
    <CtaBand />
  </main><Footer /></>);
}
