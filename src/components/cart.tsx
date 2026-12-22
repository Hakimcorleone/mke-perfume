"use client";

import Link from "next/link";
import { cartStore, linePrice, subtotal } from "@/lib/cart-store";
import { SIZES, getProduct } from "@/lib/products";
import { SITE, shippingFor } from "@/lib/site";
import { RM } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter, SheetDescription } from "@/components/ui/sheet";
import { useCart } from "./cart-provider";
import { Qty } from "./qty";
import { Bottle } from "./bottle";

export function FreeShipBar() {
  const { lines } = useCart();
  const sub = subtotal(lines);
  const left = SITE.shipping.freeFrom - sub;
  return (
    <div className="pt-4 pb-1">
      <span className="text-[12.5px] text-muted-foreground">{left > 0 ? `Add ${RM(left)} more for free delivery.` : "You get free delivery."}</span>
      <div className="mt-2 h-px bg-border">
        <i className="block h-px bg-foreground transition-[width] duration-500" style={{ width: `${Math.min(100, (sub / SITE.shipping.freeFrom) * 100)}%` }} />
      </div>
    </div>
  );
}

export function CartLines({ onNavigate, compact }: { onNavigate?: () => void; compact?: boolean }) {
  const { lines } = useCart();
  return (
    <ul>
      {lines.map((l, i) => {
        const p = getProduct(l.slug)!;
        return (
          <li key={`${l.slug}-${l.size}`} className="grid grid-cols-[76px_minmax(0,1fr)_auto] items-start gap-4 border-b border-border py-4">
            <Link href={`/product/${p.slug}/`} onClick={onNavigate} className="grid aspect-[4/5] w-[76px] place-items-center bg-card">
              <Bottle product={p} label={false} className="h-[86%] w-auto" />
            </Link>
            <div>
              <Link href={`/product/${p.slug}/`} onClick={onNavigate} className="display text-[18px] leading-tight">{p.name}</Link>
              <div className="text-[12px] text-muted-foreground">{p.set ? "8 × 2 ml" : SIZES.find((s) => s.key === l.size)?.label}</div>
              {compact ? <div className="text-[12px] text-muted-foreground">Qty {l.qty}</div> : <div className="mt-2"><Qty value={l.qty} min={0} onChange={(n) => cartStore.setQty(i, n)} /></div>}
            </div>
            <div className="text-right text-[13px]">
              <div>{RM(linePrice(l))}</div>
              {!compact && <button className="mt-1 min-h-[34px] text-[11.5px] text-muted-foreground underline" onClick={() => cartStore.remove(i)}>Remove</button>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function Row({ k, v, big }: { k: string; v: string; big?: boolean }) {
  return (
    <div className={`flex justify-between ${big ? "text-[15px] font-medium" : "text-[13.5px]"}`}>
      <span>{k}</span>
      <span>{v}</span>
    </div>
  );
}

export function CartSheet() {
  const { lines, open, setOpen } = useCart();
  const sub = subtotal(lines);
  const ship = shippingFor(sub);
  const close = () => setOpen(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="display text-[26px]">Your bag</SheetTitle>
          <SheetDescription className="sr-only">Items in your bag</SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-auto px-5.5 pb-4">
          {lines.length === 0 ? (
            <div className="grid justify-items-center gap-3 py-16 text-center">
              <p className="display text-[24px]">Your bag is empty</p>
              <p className="text-[13px] text-muted-foreground">Start with the Discovery Set, or browse all eight scents.</p>
            </div>
          ) : (
            <>
              <FreeShipBar />
              <CartLines onNavigate={close} />
            </>
          )}
        </div>
        <SheetFooter>
          {lines.length === 0 ? (
            <Button asChild size="lg"><Link href="/shop/" onClick={close}>Shop the collection</Link></Button>
          ) : (
            <>
              <Row k="Subtotal" v={RM(sub)} />
              <Row k="Delivery (West Malaysia)" v={ship ? RM(ship) : "Free"} />
              <Row k="Total" v={RM(sub + ship)} big />
              <Button asChild size="lg"><Link href="/checkout/" onClick={close}>Checkout</Link></Button>
              <Link href="/cart/" onClick={close} className="text-center text-[12.5px] text-muted-foreground underline underline-offset-4">View bag</Link>
            </>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

export function CartPage() {
  const { lines } = useCart();
  const sub = subtotal(lines);
  const ship = shippingFor(sub);
  if (!lines.length)
    return (
      <div className="px-site grid justify-items-center gap-5 py-20 text-center">
        <p className="text-muted-foreground">Your bag is empty.</p>
        <Button asChild><Link href="/shop/">Shop the collection</Link></Button>
      </div>
    );
  return (
    <div className="px-site grid gap-10 py-10 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <div>
        <FreeShipBar />
        <CartLines />
      </div>
      <aside className="grid h-max gap-3 bg-card p-6">
        <Row k="Subtotal" v={RM(sub)} />
        <Row k="Delivery (West Malaysia)" v={ship ? RM(ship) : "Free"} />
        <Row k="Total" v={RM(sub + ship)} big />
        <p className="text-[12.5px] text-muted-foreground">Delivery to Sabah, Sarawak and Labuan is worked out at checkout.</p>
        <Button asChild size="lg"><Link href="/checkout/">Checkout</Link></Button>
      </aside>
    </div>
  );
}
