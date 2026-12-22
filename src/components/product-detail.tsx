"use client";

import Link from "next/link";
import { Droplet, Gift, Truck } from "lucide-react";
import type { Product } from "@/lib/products";
import { SITE } from "@/lib/site";
import { ProductOptions } from "./product-options";
import { Bottle } from "./bottle";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const TIERS = [
  ["Top", "First 15 minutes", "top"],
  ["Heart", "The next few hours", "heart"],
  ["Base", "What stays on skin", "base"],
] as const;

export function ProductDetail({ product: p }: { product: Product }) {
  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-16">
      <div className="relative grid aspect-[4/5] place-items-center overflow-hidden bg-card md:sticky md:top-24 md:self-start">
        <span aria-hidden className="display-italic pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 text-[clamp(120px,18vw,240px)] leading-none whitespace-nowrap text-foreground/[0.04] select-none">{p.name}</span>
        <Bottle product={p} className="float relative h-[80%] w-auto" />
        <span className="absolute bottom-4 left-4 text-[10.5px] text-muted-foreground">Illustration. Product photo to come.</span>
      </div>

      <div className="grid content-start gap-5">
        <span className="cap text-taupe">{p.set ? "Discovery" : `${p.family} · ${p.type}`}</span>
        <h1 className="display text-[clamp(44px,5vw,72px)]">{p.name}</h1>
        <p className="text-[16px] leading-relaxed text-foreground/80">{p.desc}</p>
        <dl className="grid grid-cols-2 border-y border-border text-[13px]">
          <div className="border-r border-border py-3.5 pr-4">
            <dt className="cap text-taupe">Mood</dt>
            <dd className="mt-1">{p.mood}</dd>
          </div>
          <div className="py-3.5 pl-4">
            <dt className="cap text-taupe">Wear it</dt>
            <dd className="mt-1">{p.wear}</dd>
          </div>
        </dl>

        <ProductOptions sticky product={p} />

        <ul className="grid gap-2.5 bg-card p-4 text-[12.5px]">
          <li className="flex gap-2.5"><Truck className="mt-px size-4 shrink-0 stroke-[1.3]" />Ships in {SITE.leadTime.dispatch}. Free delivery above RM{SITE.shipping.freeFrom}.</li>
          <li className="flex gap-2.5"><Gift className="mt-px size-4 shrink-0 stroke-[1.3]" />Every order comes in the MKE gift box.</li>
          {!p.set && <li className="flex gap-2.5"><Droplet className="mt-px size-4 shrink-0 stroke-[1.3]" />Not sure? <Link href="/product/discovery-set/" className="underline underline-offset-4">Try the Discovery Set</Link> first.</li>}
        </ul>

        {!p.set && (
          <section aria-labelledby="notes-title" className="mt-4">
            <h2 id="notes-title" className="display mb-4 text-[28px]">The notes</h2>
            <ol className="grid border-t border-border">
              {TIERS.map(([t, hint, k]) => (
                <li key={t} className="grid grid-cols-[90px_minmax(0,1fr)] gap-4 border-b border-border py-4">
                  <span>
                    <b className="cap block">{t}</b>
                    <span className="text-[11px] text-muted-foreground">{hint}</span>
                  </span>
                  <span className="display-italic text-[20px] leading-snug">{p.notes[k].join(", ")}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        <Accordion type="single" collapsible className="mt-2 border-t border-border">
          <AccordionItem value="how">
            <AccordionTrigger className="cap">How to wear</AccordionTrigger>
            <AccordionContent>Spray 2 to 3 times on wrists and neck from about 15 cm. Do not rub. For longer wear, spray on moisturised skin.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="ship">
            <AccordionTrigger className="cap">Delivery</AccordionTrigger>
            <AccordionContent>
              RM{SITE.shipping.west} to West Malaysia, RM{SITE.shipping.east} to Sabah, Sarawak and Labuan. Free above RM{SITE.shipping.freeFrom}.{" "}
              <Link href="/shipping/" className="underline underline-offset-4">Shipping details</Link>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="returns">
            <AccordionTrigger className="cap">Returns</AccordionTrigger>
            <AccordionContent>
              Unopened bottles can be returned within 7 days.{" "}
              <Link href="/returns/" className="underline underline-offset-4">Returns policy</Link>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="care">
            <AccordionTrigger className="cap">Care and safety</AccordionTrigger>
            <AccordionContent>Keep in the box, away from sunlight and heat. Patch test before first use. Keep away from eyes, flames and children.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
