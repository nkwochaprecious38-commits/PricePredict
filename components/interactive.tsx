"use client";
import Link from "next/link";
import { useState } from "react";
import { Art, type ArtKind } from "./art";

export function Stories({ items }: { items: [string, string][] }) {
  const [a, set] = useState(0);
  return (
    <div className="mt-8 grid gap-8 md:grid-cols-[2fr_3fr]">
      <div className="flex flex-col border-l border-line pl-6">
        <h3 className="text-2xl md:text-3xl">{items[a][0]}</h3><p className="mt-3 text-muted">{items[a][1]}</p>
        <Link href="/success-stories" className="btn mt-6 self-start">Read scenarios →</Link>
        <div className="mt-8 flex gap-2 md:mt-auto">{items.map(([h], i) => <button type="button" key={h} aria-label={h} aria-pressed={i === a} onClick={() => set(i)} className={`h-1 w-12 ${i === a ? "bg-leaf" : "bg-line"}`} />)}</div>
      </div>
      <Art kind="scene" seed={a + 3} className="h-64 w-full rounded md:h-[420px]" />
    </div>
  );
}

export function Tabs({ items }: { items: [string, string, ArtKind][] }) {
  const [a, set] = useState(0);
  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
      <div className="dotbg grid min-h-72 place-items-center rounded bg-cream p-8 md:min-h-[400px]">
        <div className="rise w-full max-w-sm rounded bg-white p-6 shadow-lg" key={a}><Art kind={items[a][2]} seed={a} className="mx-auto h-60 w-full" /></div>
      </div>
      <div>{items.map(([h, b], i) => (
        <button type="button" key={h} aria-pressed={i === a} onClick={() => set(i)} className={`block w-full border-t py-4 text-left ${i === a ? "border-white" : "border-white/20 opacity-50 hover:opacity-80"}`}>
          <span className="flex items-center gap-3 font-medium before:size-1.5 before:shrink-0 before:rounded-full before:bg-leaf">{h}</span>
          {i === a && <span className="mt-2 block pl-[18px] text-sm opacity-80">{b}</span>}
        </button>))}</div>
    </div>
  );
}

export function Steps({ items }: { items: [string, string, string[]][] }) {
  const [a, set] = useState(0);
  const [title, body, points] = items[a];
  return (
    <div className="mt-10 grid gap-4 md:grid-cols-[3rem_1fr]">
      <div className="flex justify-between gap-2 md:flex-col">{items.map((s, i) => <button type="button" key={s[0]} aria-label={s[0]} aria-pressed={i === a} onClick={() => set(i)}
        className={`size-8 rounded-full text-sm ${i === a ? "bg-leaf text-white" : "text-muted hover:bg-cream"}`}>{i + 1}</button>)}</div>
      <div className="grid items-center gap-8 rounded bg-cream p-8 md:grid-cols-2">
        <div><p className="text-xs font-medium uppercase text-leaf">Step {a + 1}</p><h3 className="mt-2 text-2xl">{title}</h3><p className="mt-3 text-sm text-muted">{body}</p>
          <ul className="mt-5 space-y-3 text-sm text-muted">{points.map((p) => <li key={p} className="flex gap-3"><span className="text-leaf">✔</span>{p}</li>)}</ul></div>
        <div className="rounded bg-white p-6"><Art kind="orbit" seed={a} className="mx-auto h-64" /></div>
      </div>
    </div>
  );
}
