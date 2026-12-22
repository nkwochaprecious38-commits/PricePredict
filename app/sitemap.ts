import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/content";
import { POSTS } from "@/lib/content/resources";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return ["", "/pricing", "/blog", "/resources", "/glossary", ...Object.keys(PAGES).map((s) => `/${s}`), ...POSTS.map((p) => `/blog/${p.slug}`)].map((u) => ({ url: base + u }));
}
