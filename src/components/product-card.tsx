"use client";

import * as React from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { fromPrice, type Product } from "@/lib/products";
import { RM } from "@/lib/utils";
import { ProductOptions } from "./product-options";
import { Bottle } from "./bottle";

export function ProductCard({ product: p, className }: { product: Product; className?: string }) {
  const [quick, setQuick] = React.useState(false);
  const href = `/product/${p.slug}/`;
  return (
    <article className={`group flex flex-col ${className ?? ""}`}>
      <div className="relative aspect-[4/5] overflow-hidden bg-card">
        <Link href={href} data-cursor="View" aria-label={p.name} className="absolute inset-0 grid place-items-center">
          <Bottle product={p} className="h-[82%] w-auto transition-transform duration-[900ms] ease-out group-hover:-translate-y-2 group-hover:scale-[1.03]" />
          {/* Notes appear on hover (desktop) */}
          <span className="absolute inset-x-0 bottom-0 translate-y-full bg-background/92 px-4 py-3 text-center text-[11.5px] text-muted-foreground backdrop-blur-sm transition-transform duration-500 group-hover:translate-y-0 [@media(hover:none)]:hidden">
            {[...p.notes.top, ...p.notes.heart].slice(0, 3).join(" · ")}
          </span>
        </Link>
        {p.tag && <span className="pointer-events-none absolute top-3 left-3 bg-background px-2.5 py-1 text-[9.5px] font-medium tracking-[0.18em] uppercase">{p.tag}</span>}
        <button
          onClick={() => setQuick(true)}
          aria-label={`Quick add ${p.name}`}
          className="absolute top-3 right-3 z-10 grid size-9 place-items-center bg-background transition-opacity group-hover:opacity-100 focus-visible:opacity-100 md:opacity-0 [@media(hover:none)]:opacity-100"
        >
          <Plus className="size-4 stroke-[1.4]" />
        </button>
      </div>
      <div className="mt-4 grid gap-1 sm:flex sm:items-start sm:justify-between sm:gap-3">
        <div>
          <h3 className="display text-[clamp(19px,1.6vw,22px)] leading-tight">
            <Link href={href}>{p.name}</Link>
          </h3>
          <span className="text-[10.5px] tracking-[0.12em] text-taupe uppercase">
            {p.set ? "8 × 2 ml" : p.family}
            <span className="max-sm:hidden">{p.set ? "" : ` · ${p.type}`}</span>
          </span>
        </div>
        <span className="shrink-0 text-[13px] sm:pt-1">{p.set ? RM(p.prices["30"]) : `From ${RM(fromPrice(p))}`}</span>
      </div>

      <Dialog open={quick} onOpenChange={setQuick}>
        <DialogContent className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="grid aspect-square place-items-center bg-card md:aspect-auto">
            <Bottle product={p} className="h-[78%] max-h-[420px] w-auto" />
          </div>
          <div className="grid content-start gap-4 px-7 pt-10 pb-7">
            <span className="cap text-taupe">{p.set ? "Discovery" : p.family}</span>
            <DialogTitle className="display text-[34px]">{p.name}</DialogTitle>
            <DialogDescription>{p.desc}</DialogDescription>
            <ProductOptions product={p} onAdded={() => setQuick(false)} />
            <Link href={href} className="text-[12.5px] underline underline-offset-4">See full details</Link>
          </div>
        </DialogContent>
      </Dialog>
    </article>
  );
}
