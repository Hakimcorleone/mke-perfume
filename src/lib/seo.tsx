import type { Metadata } from "next";
import { FAQ, SIZES, type Product } from "./products";
import type { Guide } from "./guides";
import { SITE } from "./site";

// Join (not resolve), so a site under a sub-path like /mke-perfume keeps it.
export const abs = (path: string) => SITE.url.replace(/\/$/, "") + path;

export function pageMeta({ title, description, path, image, type = "website" }: { title?: string; description?: string; path: string; image?: string; type?: "website" | "article" }): Metadata {
  const desc = description ?? SITE.description;
  const img = image ?? "/og.jpg";
  const full = title ? `${title} · ${SITE.name}` : `${SITE.name} · ${SITE.tagline}`;
  return {
    ...(title ? { title } : {}),
    description: desc,
    alternates: { canonical: path },
    openGraph: { type, siteName: SITE.name, locale: "en_MY", url: path, title: full, description: desc, images: [{ url: img, alt: title ?? SITE.name }] },
    twitter: { card: "summary_large_image", title: full, description: desc, images: [img] },
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const orgLd = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Store",
      "@id": abs("/#store"),
      name: SITE.name,
      url: SITE.url,
      logo: abs("/apple-icon.png"),
      image: abs("/og.jpg"),
      description: SITE.description,
      slogan: SITE.tagline,
      areaServed: { "@type": "Country", name: "Malaysia" },
      currenciesAccepted: "MYR",
      paymentAccepted: "FPX, DuitNow QR, e-Wallet, Visa, Mastercard",
      ...(SITE.whatsappReady ? { telephone: `+${SITE.whatsapp}` } : {}),
    },
    { "@type": "WebSite", "@id": abs("/#website"), url: SITE.url, name: SITE.name, inLanguage: "en-MY", publisher: { "@id": abs("/#store") } },
  ],
});

const shippingDetails = [
  { fee: SITE.shipping.west, codes: ["MY-01", "MY-02", "MY-03", "MY-04", "MY-05", "MY-06", "MY-07", "MY-08", "MY-09", "MY-10", "MY-11", "MY-14", "MY-16"] },
  { fee: SITE.shipping.east, codes: ["MY-12", "MY-13", "MY-15"] },
].map((r) => ({
  "@type": "OfferShippingDetails",
  shippingRate: { "@type": "MonetaryAmount", value: r.fee, currency: "MYR" },
  shippingDestination: { "@type": "DefinedRegion", addressCountry: "MY", addressRegion: r.codes },
  deliveryTime: {
    "@type": "ShippingDeliveryTime",
    handlingTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 2, unitCode: "DAY" },
    transitTime: { "@type": "QuantitativeValue", minValue: 2, maxValue: 4, unitCode: "DAY" },
  },
}));

const returnPolicy = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "MY",
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
  merchantReturnDays: 7,
  returnMethod: "https://schema.org/ReturnByMail",
  returnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
};

const offer = (p: Product, price: number) => ({
  "@type": "Offer",
  url: abs(`/product/${p.slug}/`),
  priceCurrency: "MYR",
  price: price.toFixed(2),
  availability: "https://schema.org/InStock",
  itemCondition: "https://schema.org/NewCondition",
  seller: { "@id": abs("/#store") },
  shippingDetails,
  hasMerchantReturnPolicy: returnPolicy,
});

/** ProductGroup with one variant per bottle size. The Discovery Set is a single Product. */
export const productLd = (p: Product) => {
  const crumbsNode = crumbs([["Home", "/"], ["Shop", "/shop/"], [p.name, `/product/${p.slug}/`]]);
  const base = { name: p.name, description: p.desc, brand: { "@type": "Brand", name: SITE.name }, image: abs("/og.jpg"), category: "Health & Beauty > Personal Care > Cosmetics > Perfume & Cologne" };
  if (p.set)
    return { "@context": "https://schema.org", "@graph": [{ "@type": "Product", sku: p.slug, ...base, offers: offer(p, p.prices["30"]) }, crumbsNode] };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProductGroup",
        "@id": abs(`/product/${p.slug}/#product`),
        ...base,
        url: abs(`/product/${p.slug}/`),
        productGroupID: p.slug,
        variesBy: ["https://schema.org/size"],
        hasVariant: SIZES.map((s) => ({ "@type": "Product", sku: `${p.slug}-${s.key}`, name: `${p.name} ${p.type} ${s.label}`, size: s.label, image: abs("/og.jpg"), offers: offer(p, p.prices[s.key]) })),
      },
      crumbsNode,
    ],
  };
};

export const crumbs = (items: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});
export const breadcrumbLd = (items: [string, string][]) => ({ "@context": "https://schema.org", ...crumbs(items) });

export const itemListLd = (list: Product[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: list.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/product/${p.slug}/`), name: p.name })),
});

export const articleLd = (g: Guide) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: g.title,
      description: g.description,
      image: abs(g.image),
      datePublished: g.date,
      dateModified: g.date,
      inLanguage: "en-MY",
      mainEntityOfPage: abs(`/journal/${g.slug}/`),
      author: { "@type": "Organization", name: SITE.name, url: SITE.url },
      publisher: { "@id": abs("/#store") },
    },
    crumbs([["Home", "/"], ["Journal", "/journal/"], [g.title, `/journal/${g.slug}/`]]),
  ],
});

export const faqLd = () => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/^Sample: /, "") } })),
});
