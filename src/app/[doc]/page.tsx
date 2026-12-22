import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTitle } from "@/components/page";
import { LEGAL, getLegal } from "@/lib/legal";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

// Policy pages: /shipping/, /returns/, /privacy/, /terms/
export const dynamicParams = false;
export function generateStaticParams() {
  return LEGAL.map((d) => ({ doc: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[doc]">): Promise<Metadata> {
  const d = getLegal((await params).doc);
  if (!d) return {};
  return pageMeta({ title: d.title, description: d.description, path: `/${d.slug}/` });
}

export default async function Page({ params }: PageProps<"/[doc]">) {
  const d = getLegal((await params).doc);
  if (!d) notFound();
  return (
    <>
      <PageTitle crumbs={[[d.title, `/${d.slug}/`]]} eyebrow="Policies" title={d.title} />
      <div className="px-site grid gap-10 py-[clamp(48px,7vw,88px)] md:grid-cols-[220px_minmax(0,1fr)] md:gap-16">
        <nav aria-label="Other policies" className="md:sticky md:top-24 md:self-start">
          <span className="cap mb-3 block text-taupe">Policies</span>
          <ul>
            {LEGAL.map((x) => (
              <li key={x.slug}>
                <Link href={`/${x.slug}/`} aria-current={x.slug === d.slug ? "page" : undefined} className="block border-b border-border py-2.5 text-[13.5px] hover:opacity-60 aria-[current=page]:font-medium">{x.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <article className="max-w-[680px]">
          <p className="mb-10 border-l-2 border-foreground bg-secondary px-4 py-3 text-[12.5px]"><b className="font-medium">Draft.</b> Sample wording for MKE to review and confirm before launch.</p>
          {d.sections.map((s) => (
            <section key={s.h} className="mb-9">
              <h2 className="display mb-3 text-[26px]">{s.h}</h2>
              {s.p.map((t) => <p key={t} className="mb-2.5 text-[15px] leading-[1.75] text-foreground/85">{t}</p>)}
            </section>
          ))}
          <p className="mt-12 border-t border-border pt-5 text-[12.5px] text-muted-foreground">Questions? <Link href="/about/#contact" className="underline underline-offset-4">Contact us</Link>. Last updated {SITE.updated}.</p>
        </article>
      </div>
    </>
  );
}
