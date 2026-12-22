import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/page";
import { Pic } from "@/components/pic";
import { GUIDES } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Journal",
  description: "Simple perfume guides from MKE: EDP vs EDT, how to make perfume last longer in hot weather, and how to choose a perfume gift.",
  path: "/journal/",
});

export default function Page() {
  return (
    <>
      <PageTitle crumbs={[["Journal", "/journal/"]]} eyebrow="Journal" title="Good to know" sub="Short guides on wearing, choosing and gifting perfume." />
      <section className="px-site grid gap-x-6 gap-y-14 py-[clamp(48px,7vw,96px)] md:grid-cols-3">
        {GUIDES.map((g) => (
          <Link key={g.slug} href={`/journal/${g.slug}/`} data-cursor="Read" className="group">
            <span className="block aspect-[4/5] overflow-hidden bg-photo"><Pic src={g.image} alt={g.imageAlt} className="size-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.05]" /></span>
            <span className="mt-4 block text-[11px] tracking-[0.14em] text-taupe uppercase">{g.minutes} min read</span>
            <h2 className="display mt-1.5 text-[26px] leading-snug">{g.title}</h2>
            <p className="mt-2 text-[13.5px] text-muted-foreground">{g.description}</p>
          </Link>
        ))}
      </section>
    </>
  );
}
