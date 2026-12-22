import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (!SITE.indexable) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/cart/", "/checkout/"] }, sitemap: abs("/sitemap.xml") };
}
