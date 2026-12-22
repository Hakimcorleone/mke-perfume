import type { MetadataRoute } from "next";
import { ALL } from "@/lib/products";
import { GUIDES } from "@/lib/guides";
import { LEGAL } from "@/lib/legal";
import { SITE } from "@/lib/site";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITE.updated);
  const page = (path: string, priority: number, images?: string[]) => ({ url: abs(path), lastModified, changeFrequency: "weekly" as const, priority, ...(images ? { images: images.map(abs) } : {}) });
  return [
    page("/", 1, ["/img/hero.jpg"]),
    page("/shop/", 0.9),
    ...ALL.map((p) => page(`/product/${p.slug}/`, 0.8)),
    page("/gifting/", 0.8, ["/img/notes.jpg"]),
    page("/journal/", 0.6),
    ...GUIDES.map((g) => page(`/journal/${g.slug}/`, 0.6, [g.image])),
    page("/help/", 0.5),
    page("/about/", 0.5),
    ...LEGAL.map((d) => page(`/${d.slug}/`, 0.3)),
  ];
}
