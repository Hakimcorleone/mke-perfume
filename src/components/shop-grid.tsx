"use client";

import * as React from "react";
import { NativeSelect } from "@/components/ui/native-select";
import { ALL, FAMILIES, fromPrice, type Family } from "@/lib/products";
import { ProductCard } from "./product-card";
import { cn } from "@/lib/utils";

type Sort = "featured" | "low" | "high" | "name";

export function ShopGrid() {
  const [family, setFamily] = React.useState<Family | "All">("All");
  const [sort, setSort] = React.useState<Sort>("featured");

  React.useEffect(() => {
    const f = new URLSearchParams(window.location.search).get("family");
    const hit = FAMILIES.find((x) => x.toLowerCase() === f?.toLowerCase());
    if (hit) queueMicrotask(() => setFamily(hit));
  }, []);

  const list = ALL.filter((p) => family === "All" || (!p.set && p.family === family));
  const sorted = [...list].sort((a, b) =>
    sort === "low" ? fromPrice(a) - fromPrice(b) : sort === "high" ? fromPrice(b) - fromPrice(a) : sort === "name" ? a.name.localeCompare(b.name) : 0
  );

  return (
    <section className="px-site pb-16">
      <div className="sticky top-[68px] z-20 -mx-[clamp(16px,3vw,48px)] mb-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-border bg-background/95 px-[clamp(16px,3vw,48px)] py-3.5 backdrop-blur-sm">
        <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1" role="group" aria-label="Filter by scent family">
          {(["All", ...FAMILIES] as const).map((f) => (
            <button
              key={f}
              aria-pressed={family === f}
              onClick={() => setFamily(f)}
              className={cn("wide shrink-0 border px-3.5 py-2 text-[10.5px] transition-colors", family === f ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground")}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-4">
          <span className="text-[12.5px] text-muted-foreground" aria-live="polite">{sorted.length} items</span>
          <label className="flex items-center gap-2 text-[12.5px]">
            <span className="sr-only">Sort</span>
            <NativeSelect value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="h-9 min-w-[160px] text-[12.5px]">
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="name">Name A to Z</option>
            </NativeSelect>
          </label>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-3 lg:grid-cols-4">
        {sorted.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </section>
  );
}
