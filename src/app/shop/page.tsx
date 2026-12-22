import type { Metadata } from "next";
import { PageTitle } from "@/components/page";
import { ShopGrid } from "@/components/shop-grid";
import { TrustBar } from "@/components/sections";
import { ALL } from "@/lib/products";
import { JsonLd, itemListLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Shop perfumes",
  description: "Shop MKE perfumes online: eight signature scents in Woody, Fresh, Floral, Musky and Amber families, in 30, 50 and 100 ml. Discovery Set from RM59. Delivery across Malaysia.",
  path: "/shop/",
});

export default function ShopPage() {
  return (
    <>
      <JsonLd data={itemListLd(ALL)} />
      <PageTitle crumbs={[["Shop", "/shop/"]]} eyebrow="The collection" title="All perfumes" sub="Eight signature scents in three sizes. Filter by family, or start with the Discovery Set." />
      <div className="pt-8" />
      <ShopGrid />
      <TrustBar />
    </>
  );
}
