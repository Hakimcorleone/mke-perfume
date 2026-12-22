"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Menu, Search, ShoppingBag } from "lucide-react";
import { useCart } from "./cart-provider";
import { itemCount } from "@/lib/cart-store";
import { ANNOUNCEMENTS, SITE } from "@/lib/site";
import { ALL, FAMILIES, PRODUCTS, fromPrice } from "@/lib/products";
import { GUIDES } from "@/lib/guides";
import { RM, cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTitle, SheetClose, SheetTrigger } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Bottle } from "./bottle";

const NAV = [
  { href: "/shop/", label: "Shop" },
  { href: "/product/discovery-set/", label: "Discovery" },
  { href: "/gifting/", label: "Gifting" },
  { href: "/journal/", label: "Journal" },
  { href: "/about/", label: "About" },
];
const link = "wide text-[11px] py-2 hover:opacity-60";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("grid justify-items-center leading-none", className)}>
      <span className="font-serif text-[30px] tracking-[0.28em] [font-size-adjust:0.5]">MKE</span>
      <span className="mt-1 text-[7.5px] font-medium tracking-[0.55em] uppercase opacity-70">Perfume</span>
    </span>
  );
}

function Announcements() {
  const [i, setI] = React.useState(0);
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % ANNOUNCEMENTS.length), 4500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative h-9 overflow-hidden bg-ink text-ink-foreground">
      {ANNOUNCEMENTS.map((a, n) => (
        <p key={a} aria-hidden={n !== i} className={cn("absolute inset-0 grid place-items-center px-3 text-center text-[10.5px] tracking-[0.2em] uppercase transition-all duration-700", n === i ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0")}>
          {a}
        </p>
      ))}
    </div>
  );
}

function ShopMenu({ active }: { active: boolean }) {
  return (
    <div className="group/menu relative">
      <Link href="/shop/" className={cn(link, "block", active && "underline underline-offset-[7px]")}>Shop</Link>
      <div className="invisible absolute top-full -left-[clamp(16px,3vw,48px)] z-50 w-[min(820px,92vw)] translate-y-1 border border-border bg-background p-8 opacity-0 shadow-[0_24px_48px_-24px_rgba(28,25,21,.25)] transition-all duration-200 group-focus-within/menu:visible group-focus-within/menu:translate-y-0 group-focus-within/menu:opacity-100 group-hover/menu:visible group-hover/menu:translate-y-0 group-hover/menu:opacity-100">
        <div className="grid grid-cols-[1fr_1fr_1.6fr] gap-8">
          <div className="grid content-start gap-1">
            <span className="cap mb-2 text-taupe">By family</span>
            {FAMILIES.map((f) => <Link key={f} href={`/shop/?family=${f.toLowerCase()}`} className="display py-1 text-[19px] hover:opacity-60">{f}</Link>)}
          </div>
          <div className="grid content-start gap-1">
            <span className="cap mb-2 text-taupe">Start here</span>
            <Link href="/product/discovery-set/" className="py-1.5 text-[13px] hover:opacity-60">Discovery Set</Link>
            <Link href="/shop/" className="py-1.5 text-[13px] hover:opacity-60">All perfumes</Link>
            <Link href="/gifting/" className="py-1.5 text-[13px] hover:opacity-60">Wedding & corporate gifts</Link>
            <Link href="/journal/edp-edt-extrait-difference/" className="py-1.5 text-[13px] hover:opacity-60">EDP or EDT?</Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {PRODUCTS.slice(0, 2).map((p) => (
              <Link key={p.slug} href={`/product/${p.slug}/`} className="group/f">
                <span className="grid aspect-[4/5] place-items-center bg-card"><Bottle product={p} className="h-[80%] w-auto transition-transform duration-700 group-hover/f:-translate-y-1.5" /></span>
                <span className="display mt-2 block text-[17px]">{p.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function SearchDialog() {
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");
  const router = useRouter();
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && !/input|textarea|select/i.test((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const words = norm(q).split(/\s+/).filter(Boolean);
  const hit = (s: string) => words.every((w) => norm(s).includes(w));
  const products = words.length ? ALL.filter((p) => hit(`${p.name} ${p.family} ${p.type} ${p.desc} ${p.mood} ${Object.values(p.notes).flat().join(" ")}`)) : ALL.slice(0, 4);
  const guides = words.length ? GUIDES.filter((g) => hit(`${g.title} ${g.description}`)) : [];
  const close = () => { setOpen(false); setQ(""); };
  return (
    <>
      <button onClick={() => setOpen(true)} className="grid size-11 place-items-center hover:opacity-60" aria-label="Search">
        <Search className="size-[18px] stroke-[1.3]" />
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="top-[12vh] max-w-[640px] translate-y-0 p-0">
          <DialogTitle className="sr-only">Search</DialogTitle>
          <DialogDescription className="sr-only">Search perfumes, notes and the journal</DialogDescription>
          <form
            className="flex items-center gap-3 border-b border-border px-5 pr-14"
            onSubmit={(e) => {
              e.preventDefault();
              const href = products[0] ? `/product/${products[0].slug}/` : guides[0] ? `/journal/${guides[0].slug}/` : null;
              if (href) { close(); router.push(href); }
            }}
          >
            <Search className="size-5 shrink-0 stroke-[1.3] text-muted-foreground" />
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try rose, oud, fresh..." aria-label="Search" className="h-16 w-full bg-transparent text-[15px] outline-none placeholder:text-muted-foreground" />
          </form>
          <div className="max-h-[60vh] overflow-auto px-5 py-4">
            {!products.length && !guides.length && <p className="py-8 text-center text-[13.5px] text-muted-foreground">Nothing found for &ldquo;{q}&rdquo;. Try a note like &ldquo;musk&rdquo;.</p>}
            {!!products.length && (
              <>
                <span className="cap text-taupe">{words.length ? "Perfumes" : "Popular"}</span>
                <ul className="mt-2 mb-5 grid gap-1">
                  {products.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/product/${p.slug}/`} onClick={close} className="grid grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-4 py-1.5 hover:bg-card">
                        <span className="grid aspect-[4/5] w-12 place-items-center bg-card"><Bottle product={p} label={false} className="h-[84%] w-auto" /></span>
                        <span><span className="display block text-[18px] leading-tight">{p.name}</span><span className="text-[11.5px] text-muted-foreground">{[...p.notes.top, ...p.notes.heart].slice(0, 3).join(", ")}</span></span>
                        <span className="text-[12.5px]">{RM(fromPrice(p))}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {!!guides.length && (
              <>
                <span className="cap text-taupe">Journal</span>
                <ul className="mt-2">
                  {guides.map((g) => (
                    <li key={g.slug}>
                      <Link href={`/journal/${g.slug}/`} onClick={close} className="flex items-center justify-between border-b border-border py-3 text-[13.5px] hover:opacity-70">{g.title}<ArrowRight className="size-4 stroke-[1.3]" /></Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function SiteHeader() {
  const { lines, setOpen } = useCart();
  const path = usePathname() ?? "";
  const count = itemCount(lines);
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
      <Announcements />
      <header className={cn("sticky top-0 z-40 border-b bg-background/95 backdrop-blur-sm transition-[border-color,box-shadow] duration-300", scrolled ? "border-border shadow-[0_8px_24px_-18px_rgba(28,25,21,.35)]" : "border-transparent")}>
        <div className="px-site grid h-[68px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center">
          <div className="flex items-center">
            <Sheet>
              <SheetTrigger asChild>
                <button className="-ml-2.5 grid size-11 place-items-center md:hidden" aria-label="Menu"><Menu className="size-5 stroke-[1.3]" /></button>
              </SheetTrigger>
              <SheetContent side="left" className="px-site pt-16">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <nav className="grid">
                  {[{ href: "/", label: "Home" }, ...NAV, { href: "/help/", label: "Help" }].map((n) => (
                    <SheetClose asChild key={n.href}>
                      <Link href={n.href} className="display border-b border-border py-3.5 text-[26px]">{n.label}</Link>
                    </SheetClose>
                  ))}
                </nav>
                <SheetClose asChild>
                  <Link href="/product/discovery-set/" className="wide mt-8 grid min-h-12 place-items-center bg-foreground text-[11px] text-background">Try the Discovery Set</Link>
                </SheetClose>
              </SheetContent>
            </Sheet>
            <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
              <ShopMenu active={path.startsWith("/shop") || (path.startsWith("/product") && !path.includes("discovery"))} />
              {NAV.slice(1, 4).map((n) => (
                <Link key={n.href} href={n.href} className={cn(link, path.startsWith(n.href) && "underline underline-offset-[7px]")}>{n.label}</Link>
              ))}
            </nav>
          </div>
          <Link href="/" aria-label="MKE Perfume, home"><Logo /></Link>
          <div className="-mr-2.5 flex items-center justify-end gap-1 md:gap-2">
            <Link href="/about/" className={cn(link, "mr-3 hidden lg:inline", path.startsWith("/about") && "underline underline-offset-[7px]")}>About</Link>
            <SearchDialog />
            <button className="relative grid size-11 place-items-center hover:opacity-60" onClick={() => setOpen(true)} aria-label={`Bag, ${count} items`}>
              <ShoppingBag className="size-[18px] stroke-[1.3]" />
              {count > 0 && <span className="absolute top-1.5 right-1 grid min-w-[17px] place-items-center rounded-full bg-foreground px-1 text-[10px] leading-[17px] text-background">{count}</span>}
            </button>
          </div>
        </div>
      </header>
      {SITE.paymentLive ? null : null}
    </>
  );
}
