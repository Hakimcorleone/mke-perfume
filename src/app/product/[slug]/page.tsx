import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL, fromPrice, getProduct } from "@/lib/products";
import { ProductDetail } from "@/components/product-detail";
import { ProductRail } from "@/components/product-rail";
import { Breadcrumbs } from "@/components/page";
import { JsonLd, pageMeta, productLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  const notes = [...p.notes.top, ...p.notes.heart, ...p.notes.base].join(", ");
  return pageMeta({
    title: p.set ? "Discovery Set, 8 perfume samples" : `${p.name}, ${p.family.toLowerCase()} ${p.type.toLowerCase()}`,
    description: p.set ? `${p.desc} RM${fromPrice(p)}. Delivery across Malaysia.` : `${p.name} by MKE Perfume. ${p.desc} Notes: ${notes}. From RM${fromPrice(p)}, 30 to 100 ml.`,
    path: `/product/${p.slug}/`,
  });
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  return (
    <>
      <JsonLd data={productLd(p)} />
      <div className="px-site py-[clamp(20px,3vw,40px)]">
        <Breadcrumbs ld={false} items={[["Shop", "/shop/"], [p.name, `/product/${p.slug}/`]]} className="mb-6 text-[11.5px] text-muted-foreground" />
        <ProductDetail product={p} />
      </div>
      <div className="mt-[clamp(40px,6vw,80px)] border-t border-border">
        <ProductRail title="You may also like" eyebrow="More scents" exclude={p.slug} />
      </div>
    </>
  );
}
