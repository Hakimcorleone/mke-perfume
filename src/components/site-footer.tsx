"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SITE } from "@/lib/site";
import { LEGAL } from "@/lib/legal";
import { FAMILIES } from "@/lib/products";
import { Logo } from "./site-header";

const col = "block py-1.5 text-[13px] hover:opacity-60";

const COLS: { t: string; links: [string, string][] }[] = [
  { t: "Shop", links: [["All perfumes", "/shop/"], ["Discovery Set", "/product/discovery-set/"], ...FAMILIES.slice(0, 3).map((f) => [f, `/shop/?family=${f.toLowerCase()}`] as [string, string])] },
  { t: "Help", links: [["How to order", "/help/#order"], ["FAQ", "/help/#faq"], ["Shipping", "/shipping/"], ["Returns", "/returns/"]] },
  { t: "MKE", links: [["About", "/about/"], ["Gifting", "/gifting/"], ["Journal", "/journal/"], ["Contact", "/about/#contact"]] },
];

export function SiteFooter() {
  const [joined, setJoined] = React.useState(false);
  const b = SITE.business;
  return (
    <footer className="mt-auto bg-card">
      <div className="px-site grid gap-10 border-b border-border py-[clamp(48px,7vw,96px)] text-center">
        <div>
          <span className="cap text-taupe">The MKE letter</span>
          <h2 className="display mx-auto mt-4 max-w-[16ch] text-[clamp(32px,4vw,54px)]">New scents, first.</h2>
          <p className="mx-auto mt-3 max-w-[30em] text-[14px] text-muted-foreground">One email when something new arrives. No spam. Leave any time.</p>
        </div>
        <form className="mx-auto grid w-full max-w-[460px] grid-cols-[minmax(0,1fr)_auto] text-left" onSubmit={(e) => { e.preventDefault(); setJoined(true); e.currentTarget.reset(); }}>
          <Input type="email" placeholder="Email address" aria-label="Email address" autoComplete="email" required className="h-12 bg-background" />
          <Button type="submit" className="min-h-12 px-7">Join</Button>
          <label className="col-span-2 mt-3 flex items-start gap-2 text-[11.5px] text-muted-foreground">
            <input type="checkbox" required className="mt-0.5 accent-[var(--ink)]" />
            <span>I agree to receive marketing emails. Read the <Link href="/privacy/" className="underline underline-offset-2">privacy notice</Link>.</span>
          </label>
          {joined && <p className="col-span-2 mt-2 text-[12.5px] text-muted-foreground" role="status">Thank you. (Not connected yet: your email was not saved.)</p>}
        </form>
      </div>

      <div className="px-site grid grid-cols-2 gap-8 py-[clamp(40px,5vw,72px)] md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" aria-label="MKE Perfume" className="inline-block"><Logo className="justify-items-start" /></Link>
          <p className="mt-4 max-w-[26em] text-[13px] text-muted-foreground">Fine fragrance made in Malaysia. Eight scents, three sizes, one gift box.</p>
          <div className="mt-5 flex flex-wrap gap-1.5" aria-label="Payment methods">
            {["FPX", "DUITNOW", "TNG", "GRABPAY", "VISA", "MASTERCARD"].map((p) => (
              <span key={p} className="border border-border bg-background px-2 py-0.5 text-[9.5px] tracking-[0.08em]">{p}</span>
            ))}
          </div>
        </div>
        {COLS.map((c) => (
          <nav key={c.t} aria-label={c.t}>
            <span className="cap mb-3 block text-taupe">{c.t}</span>
            {c.links.map(([t, h]) => <Link key={h} className={col} href={h}>{t}</Link>)}
          </nav>
        ))}
      </div>

      <div aria-hidden className="overflow-hidden text-center font-serif text-[clamp(90px,24vw,380px)] leading-[0.78] tracking-[0.18em] text-foreground/[0.05] select-none [font-size-adjust:0.5]">MKE</div>

      <div className="px-site grid gap-3 border-t border-border py-6 text-[11px] text-muted-foreground md:grid-cols-[1fr_auto] md:items-center">
        <p>© {new Date().getFullYear()} {b.legalName} ({b.ssm}) · {b.address}</p>
        <nav aria-label="Policies" className="flex flex-wrap gap-x-5 gap-y-1">
          {LEGAL.map((d) => <Link key={d.slug} href={`/${d.slug}/`} className="hover:text-foreground">{d.short}</Link>)}
        </nav>
        <p className="md:col-span-2">Prototype by Wartel Trading: prices, scents and company details are samples. Bottles are illustrations. Flower photos from Unsplash. Payment is not connected.</p>
      </div>
    </footer>
  );
}
