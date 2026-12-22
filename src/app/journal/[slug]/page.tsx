import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/page";
import { Button } from "@/components/ui/button";
import { Pic } from "@/components/pic";
import { ProductRail } from "@/components/product-rail";
import { GUIDES, getGuide } from "@/lib/guides";
import { JsonLd, articleLd, pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return pageMeta({ title: g.title, description: g.description, path: `/journal/${g.slug}/`, image: g.image, type: "article" });
}

const date = (d: string) => new Date(d).toLocaleDateString("en-MY", { day: "numeric", month: "long", year: "numeric" });

export default async function Page({ params }: PageProps<"/journal/[slug]">) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  return (
    <>
      <JsonLd data={articleLd(g)} />
      <article>
        <header className="px-site mx-auto max-w-[900px] pt-[clamp(20px,3vw,36px)] pb-[clamp(32px,5vw,56px)] text-center">
          <Breadcrumbs ld={false} items={[["Journal", "/journal/"], [g.title, `/journal/${g.slug}/`]]} className="mb-[clamp(28px,5vw,56px)] flex justify-center text-[11.5px] text-muted-foreground" />
          <span className="cap text-taupe"><time dateTime={g.date}>{date(g.date)}</time> · {g.minutes} min read</span>
          <h1 className="display mx-auto mt-4 max-w-[18ch] text-[clamp(38px,5vw,68px)]">{g.title}</h1>
        </header>
        <div className="px-site">
          <div className="mx-auto aspect-[16/8] max-w-[1200px] overflow-hidden bg-photo"><Pic priority src={g.image} alt={g.imageAlt} className="size-full object-cover" /></div>
        </div>
        <div className="px-site mx-auto max-w-[700px] py-[clamp(48px,7vw,88px)]">
          <p className="display-italic mb-10 text-[clamp(22px,2.2vw,27px)] leading-snug">{g.intro}</p>
          {g.sections.map((s) => (
            <section key={s.h} className="mb-9">
              <h2 className="display mb-3 text-[clamp(26px,2.6vw,32px)]">{s.h}</h2>
              {s.p.map((t) => <p key={t} className="mb-3 text-[16px] leading-[1.8] text-foreground/85">{t}</p>)}
              {s.list && <ul className="mt-2 grid gap-2 border-l border-border pl-5">{s.list.map((t) => <li key={t} className="text-[16px] leading-[1.7] text-foreground/85">{t}</li>)}</ul>}
            </section>
          ))}
          <div className="mt-12 grid gap-4 bg-card p-8 text-center">
            <span className="display text-[28px]">Ready to choose?</span>
            <Button asChild size="lg" className="justify-self-center"><Link href={g.cta.href}>{g.cta.text}</Link></Button>
          </div>
        </div>
      </article>
      <div className="border-t border-border"><ProductRail title="The collection" eyebrow="Shop" /></div>
    </>
  );
}
