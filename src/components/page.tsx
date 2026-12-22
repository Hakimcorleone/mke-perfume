import Link from "next/link";
import { JsonLd, breadcrumbLd } from "@/lib/seo";

export function Breadcrumbs({ items, className, ld = true }: { items: [string, string][]; className?: string; ld?: boolean }) {
  const trail: [string, string][] = [["Home", "/"], ...items];
  return (
    <>
      {ld && <JsonLd data={breadcrumbLd(trail)} />}
      <nav aria-label="Breadcrumb" className={className ?? "mb-4 text-[11.5px] text-muted-foreground"}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {trail.map(([name, href], i) => (
            <li key={href} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden className="text-border">/</span>}
              {i === trail.length - 1 ? (
                <span aria-current="page" className="text-foreground">{name}</span>
              ) : (
                <Link href={href} className="hover:text-foreground hover:underline underline-offset-4">{name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

export function PageTitle({ title, sub, eyebrow, crumbs }: { title: string; sub?: string; eyebrow?: string; crumbs?: [string, string][] }) {
  return (
    <div className="px-site border-b border-border pt-[clamp(20px,3vw,36px)] pb-[clamp(36px,6vw,80px)] text-center">
      {crumbs && <Breadcrumbs items={crumbs} className="mb-[clamp(28px,5vw,56px)] flex justify-center text-[11.5px] text-muted-foreground" />}
      {eyebrow && <span className="cap mb-4 block text-taupe">{eyebrow}</span>}
      <h1 className="display mx-auto max-w-[18ch] text-[clamp(38px,5vw,68px)]">{title}</h1>
      {sub && <p className="mx-auto mt-4 max-w-[36em] text-[15px] text-muted-foreground">{sub}</p>}
    </div>
  );
}
