import { notFound } from "next/navigation";
import { Footer, Header } from "@/components/site";
import { Render } from "@/components/sections";
import { PAGES } from "@/lib/content";

type P = { params: Promise<{ slug: string }> };
const find = (slug: string) => Object.hasOwn(PAGES, slug) ? PAGES[slug] : undefined;

export async function generateMetadata({ params }: P) {
  const page = find((await params).slug);
  return page ? { title: page.title, description: page.description } : {};
}

export default async function ContentPage({ params }: P) {
  const page = find((await params).slug);
  if (!page) notFound();
  return (<><Header /><main>{page.sections.map((s, i) => <Render key={i} s={s} i={i} />)}</main><Footer /></>);
}
