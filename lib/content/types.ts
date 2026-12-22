import type { ArtKind } from "@/components/art";
type P = [string, string];
export type Section =
  | { t: "heroCenter"; eyebrow: string; title: string; body?: string; seed: number }
  | { t: "heroSplit"; title: string; body: string; art: ArtKind; dark?: boolean; cta?: string; href?: string }
  | { t: "heroPlain"; title: string; body: string; dark?: boolean; cta?: string; href?: string }
  | { t: "heading"; title: string; body?: string }
  | { t: "features"; title: string; items: P[] }
  | { t: "cards"; title: string; grey?: boolean; cta?: P; items: { title: string; body: string; eyebrow?: string; art?: ArtKind; href?: string }[] }
  | { t: "tabs"; title: string; items: [string, string, ArtKind][]; cta?: P }
  | { t: "steps"; title: string; items: P[] }
  | { t: "timeline"; title: string; body: string; items: [string, string, string[]][] }
  | { t: "split"; title: string; eyebrow?: string; items: P[]; art: ArtKind; flip?: boolean }
  | { t: "intelligence"; eyebrow: string; title: string; body: string }
  | { t: "stats"; items: [string, string, string][] }
  | { t: "rows"; title: string; items: [string, string, string][] }
  | { t: "stories"; title: string; items: P[] }
  | { t: "badges" } | { t: "cta" }
  | { t: "quad"; title: string; items: P[] }
  | { t: "links"; title: string; items: [string, string, string][] }
  | { t: "banner"; title: string; body: string; cta: P; points: string[] }
  | { t: "form"; title: string; body: string; points: string[]; kind: "contact" | "partner" | "supplier" | "newsletter" }
  | { t: "faq"; body: string; items: P[] }
  | { t: "prose"; items: P[] };
export type Page = { title: string; description: string; sections: Section[] };
