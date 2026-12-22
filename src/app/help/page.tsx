import type { Metadata } from "next";
import { PageTitle } from "@/components/page";
import { Faq, HowTo } from "@/components/sections";
import { JsonLd, faqLd, pageMeta } from "@/lib/seo";
import { SIZES } from "@/lib/products";

export const metadata: Metadata = pageMeta({
  title: "Help, sizes and FAQ",
  description: "How to order from MKE Perfume, which bottle size to choose, how long each perfume type lasts, and answers to common questions.",
  path: "/help/",
});

const USE = { "30": "About 300 sprays. Good to try a new scent, or to travel.", "50": "About 500 sprays. Around four months of daily wear.", "100": "About 1,000 sprays. For the scent you love most." };

export default function Page() {
  return (
    <>
      <JsonLd data={faqLd()} />
      <PageTitle crumbs={[["Help", "/help/"]]} eyebrow="Help" title="How can we help?" sub="Ordering, sizes and the questions we hear most." />
      <HowTo />
      <section className="px-site grid gap-[clamp(32px,6vw,96px)] py-[clamp(56px,8vw,110px)] md:grid-cols-2">
        <div id="sizes">
          <h2 className="display mb-5 text-[clamp(30px,3.4vw,46px)]">Which size?</h2>
          <ul className="border-t border-border">
            {SIZES.map((s) => (
              <li key={s.key} className="grid grid-cols-[90px_1fr] gap-4 border-b border-border py-4">
                <span className="display text-[24px]">{s.label}</span>
                <span className="text-[14px] text-muted-foreground">{USE[s.key]}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12px] text-muted-foreground">Spray counts are estimates.</p>
        </div>
        <Faq />
      </section>
    </>
  );
}
