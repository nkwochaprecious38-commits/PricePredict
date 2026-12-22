import { notFound } from "next/navigation";
import { Footer, Header } from "@/components/site";
import { CtaBand, Render } from "@/components/sections";
import { POSTS } from "@/lib/content/resources";

type P = { params: Promise<{ post: string }> };
export async function generateMetadata({ params }: P) {
  const { post } = await params;
  const p = POSTS.find((x) => x.slug === post);
  return p ? { title: p.title, description: p.excerpt } : {};
}
export default async function Article({ params }: P) {
  const { post } = await params;
  const p = POSTS.find((x) => x.slug === post);
  if (!p) notFound();
  return (<><Header /><main>
    <Render s={{ t: "heading", title: p.title, body: p.excerpt }} i={0} />
    <Render s={{ t: "prose", items: p.body }} i={1} />
    <CtaBand />
  </main><Footer /></>);
}
