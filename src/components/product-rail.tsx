"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/lib/products";
import { ProductCard } from "./product-card";

export function ProductRail({ title = "The collection", exclude, eyebrow = "Shop" }: { title?: string; exclude?: string; eyebrow?: string }) {
  const track = React.useRef<HTMLDivElement>(null);
  const list = PRODUCTS.filter((p) => p.slug !== exclude);
  const scroll = (d: number) => track.current?.scrollBy({ left: d * track.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <section className="px-site py-[clamp(56px,8vw,110px)]" aria-labelledby="rail-title">
      <div className="mb-10 flex flex-wrap items-end gap-4">
        <div>
          <span className="cap text-taupe">{eyebrow}</span>
          <h2 id="rail-title" className="display mt-3 text-[clamp(32px,3.8vw,52px)]">{title}</h2>
        </div>
        <div className="ml-auto flex items-center gap-5">
          <Link href="/shop/" className="wide text-[11px] underline underline-offset-[6px] hover:opacity-60">View all</Link>
          <div className="hidden gap-1 sm:flex">
            <button className="grid size-10 place-items-center border border-border hover:border-foreground" aria-label="Previous" onClick={() => scroll(-1)}>
              <ArrowLeft className="size-4 stroke-[1.3]" />
            </button>
            <button className="grid size-10 place-items-center border border-border hover:border-foreground" aria-label="Next" onClick={() => scroll(1)}>
              <ArrowRight className="size-4 stroke-[1.3]" />
            </button>
          </div>
        </div>
      </div>
      <div ref={track} className="no-scrollbar grid snap-x snap-mandatory auto-cols-[72%] grid-flow-col gap-4 overflow-x-auto pb-1 sm:auto-cols-[calc((100%-32px)/3)] lg:auto-cols-[calc((100%-48px)/4)]">
        {list.map((p) => <ProductCard key={p.slug} product={p} className="snap-start" />)}
      </div>
    </section>
  );
}
