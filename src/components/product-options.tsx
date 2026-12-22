"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { cartStore } from "@/lib/cart-store";
import { SIZES, type Product, type SizeKey } from "@/lib/products";
import { RM, cn } from "@/lib/utils";
import { useCart } from "./cart-provider";
import { Qty } from "./qty";

/** Size, quantity and "add to bag". Used on the product page and in quick add. */
export function ProductOptions({ product: p, onAdded, sticky }: { product: Product; onAdded?: () => void; sticky?: boolean }) {
  const { setOpen } = useCart();
  const [size, setSize] = React.useState<SizeKey>(p.set ? "30" : "50");
  const [qty, setQty] = React.useState(1);
  const [added, setAdded] = React.useState(false);
  const [showBar, setShowBar] = React.useState(false);
  const btn = React.useRef<HTMLButtonElement>(null);
  const price = p.prices[size];

  React.useEffect(() => {
    if (!sticky || !btn.current) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(btn.current);
    return () => io.disconnect();
  }, [sticky]);

  function add() {
    cartStore.add({ slug: p.slug, size, qty });
    onAdded?.();
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
    setOpen(true);
  }

  return (
    <div className="grid gap-4">
      {!p.set && (
        <>
          <span className="cap text-taupe">Size</span>
          <div className="grid grid-cols-3 gap-1.5" role="radiogroup" aria-label="Size">
            {SIZES.map((s) => (
              <button
                key={s.key}
                role="radio"
                aria-checked={s.key === size}
                onClick={() => setSize(s.key)}
                className={cn("grid min-h-14 place-items-center border border-border py-2 transition-colors", s.key === size ? "border-foreground bg-foreground text-background" : "hover:border-foreground")}
              >
                <span className="text-[13px]">{s.label}</span>
                <span className={cn("text-[11.5px]", s.key === size ? "text-background/70" : "text-muted-foreground")}>{RM(p.prices[s.key])}</span>
              </button>
            ))}
          </div>
        </>
      )}
      <div className="flex items-center gap-3">
        <Qty value={qty} onChange={setQty} />
        <Button ref={btn} size="lg" onClick={add} className="flex-1">
          {added ? "Added to bag" : `Add to bag · ${RM(price * qty)}`}
        </Button>
      </div>
      {sticky && (
        <div
          aria-hidden={!showBar}
          className={cn(
            "fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-border bg-background/95 px-4 py-3 backdrop-blur-sm transition-transform duration-300 md:hidden",
            showBar ? "translate-y-0" : "translate-y-full"
          )}
        >
          <span className="min-w-0 flex-1">
            <b className="display block truncate text-[18px]">{p.name}</b>
            <span className="text-[12px] text-muted-foreground">{p.set ? "8 × 2 ml" : SIZES.find((s) => s.key === size)?.label} · {RM(price * qty)}</span>
          </span>
          <Button size="lg" onClick={add} tabIndex={showBar ? 0 : -1} className="px-6">Add</Button>
        </div>
      )}
    </div>
  );
}
