import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProductRail } from "@/components/product-rail";
import { DiscoveryBand, Families, GiftBand, JournalTeaser, Marquee, Story, TrustBar } from "@/components/sections";
import { Pic } from "@/components/pic";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = {
  ...pageMeta({ path: "/" }),
  title: { absolute: `${SITE.name} · Fine fragrance made in Malaysia` },
};

export default function Home() {
  return (
    <>
      <section aria-labelledby="hero-title" className="relative h-[calc(100svh-104px)] min-h-[560px] overflow-hidden bg-card">
        <Pic priority src="/img/hero.jpg" alt="A soft bouquet of pale flowers" className="hero-zoom absolute inset-0 size-full object-cover object-[50%_45%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1c1915]/80 via-[#1c1915]/35 to-[#1c1915]/5" />
        <div className="px-site absolute inset-x-0 bottom-[clamp(40px,9vh,96px)] text-center text-[#fdfbf7] [text-shadow:0_1px_24px_rgba(0,0,0,.25)]">
          <span className="cap mb-5 block text-[#fdfbf7]/80">Fine fragrance · Made in Malaysia</span>
          <h1 id="hero-title" className="display mx-auto max-w-[14ch] text-[clamp(48px,7vw,108px)]">
            Scent, <span className="display-italic">quietly</span> unforgettable.
          </h1>
          <p className="mx-auto mt-5 max-w-[30em] text-[15px] text-[#fdfbf7]/85">Eight signature perfumes, blended for Malaysian weather. Find yours, or try them all first.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            <Button asChild variant="cream" size="lg"><Link href="/shop/">Shop perfumes</Link></Button>
            <Button asChild variant="ghostLight" size="lg"><Link href="/product/discovery-set/">Discovery Set</Link></Button>
          </div>
        </div>
      </section>
      <Marquee />
      <ProductRail title="The collection" eyebrow="Signature" />
      <DiscoveryBand />
      <Families />
      <Story />
      <GiftBand />
      <JournalTeaser />
      <TrustBar />
    </>
  );
}
