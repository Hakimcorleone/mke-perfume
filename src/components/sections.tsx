import Link from "next/link";
import { ArrowUpRight, Gift, Leaf, Package, Truck } from "lucide-react";
import { FAMILIES, FAQ, PRODUCTS, STEPS } from "@/lib/products";
import { GUIDES } from "@/lib/guides";
import { SITE } from "@/lib/site";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Pic } from "./pic";
import { Bottle } from "./bottle";

const eyebrow = "cap text-taupe";

const WORDS = ["Made in Malaysia", "Eight signature scents", "30, 50 and 100 ml", "Gift box with every order", "Discovery Set from RM59"];
export function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="overflow-hidden border-y border-border py-4" aria-hidden>
      <div className="marquee flex w-max">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {row.map((w, i) => (
              <span key={i} className="display-italic flex items-center px-8 text-[19px] whitespace-nowrap">
                {w}
                <span className="ml-16 size-1 rounded-full bg-taupe" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const FAMILY_TEXT: Record<string, string> = {
  Woody: "Sandalwood, cedar, leather. Warm and grounded.",
  Fresh: "Citrus, linen, green fig. Clean and light.",
  Floral: "Rose and peony. Soft and elegant.",
  Musky: "Clean skin and cotton. Close and comforting.",
  Amber: "Oud, vanilla, saffron. Rich and deep.",
};

/** Shop by scent family: each row shows a bottle from that family. */
export function Families() {
  return (
    <section className="px-site py-[clamp(56px,8vw,120px)]" aria-labelledby="fam-title">
      <div className="mb-12 grid gap-4 md:grid-cols-2 md:items-end">
        <div>
          <span className={eyebrow}>Find your scent</span>
          <h2 id="fam-title" className="display mt-3 text-[clamp(34px,4.2vw,60px)]">Shop by <span className="display-italic">feeling</span></h2>
        </div>
        <p className="max-w-[32em] text-[15px] text-muted-foreground md:justify-self-end">Every MKE scent belongs to a family. Pick the one that sounds like you.</p>
      </div>
      <ul className="border-t border-border">
        {FAMILIES.map((f) => {
          const p = PRODUCTS.find((x) => x.family === f)!;
          return (
            <li key={f}>
              <Link href={`/shop/?family=${f.toLowerCase()}`} data-cursor="Shop" className="group grid grid-cols-[1fr_auto] items-center gap-6 border-b border-border py-5 md:grid-cols-[1fr_1.4fr_auto_auto] md:py-6">
                <span className="display text-[clamp(30px,3.6vw,52px)] transition-[padding] duration-500 group-hover:pl-3">{f}</span>
                <span className="hidden text-[14px] text-muted-foreground md:block">{FAMILY_TEXT[f]}</span>
                <span className="hidden h-[72px] w-[58px] place-items-center bg-card md:grid"><Bottle product={p} label={false} className="h-[86%] w-auto transition-transform duration-500 group-hover:-translate-y-1" /></span>
                <ArrowUpRight className="size-6 stroke-[1.1] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Editorial split with a flower photo. */
export function Story() {
  return (
    <section className="grid md:grid-cols-2" aria-labelledby="story-title">
      <div className="relative min-h-[460px] overflow-hidden md:min-h-[720px]">
        <Pic src="/img/story.jpg" alt="A rose in a clear glass" className="reveal-img absolute inset-0 size-full object-cover" />
      </div>
      <div className="grid content-center gap-6 bg-card px-[clamp(24px,7vw,120px)] py-[clamp(56px,8vw,120px)]">
        <span className={eyebrow}>Our story</span>
        <h2 id="story-title" className="display text-[clamp(34px,4vw,58px)]">Made slowly, <span className="display-italic">worn every day.</span></h2>
        {/* SAMPLE: replace with MKE's own story. */}
        <p className="max-w-[32em] text-[15px] leading-relaxed text-muted-foreground">MKE makes fine fragrance in Malaysia, blended for our weather and the way we live. Fewer scents, chosen with care, in bottles made to sit on your dresser for years.</p>
        <Link href="/about/" className="wide w-max text-[11px] underline underline-offset-[7px] hover:opacity-60">Read our story</Link>
      </div>
    </section>
  );
}

/** Discovery Set feature. */
export function DiscoveryBand() {
  const set = { slug: "discovery-set" };
  return (
    <section className="grid bg-ink text-ink-foreground md:grid-cols-[1fr_1fr]" aria-labelledby="ds-title">
      <div className="grid content-center gap-6 px-[clamp(24px,7vw,120px)] py-[clamp(56px,8vw,120px)]">
        <span className="cap text-ink-foreground/60">Start here</span>
        <h2 id="ds-title" className="display text-[clamp(36px,4.4vw,64px)]">Not sure yet? <span className="display-italic">Try all eight.</span></h2>
        <p className="max-w-[30em] text-[15px] text-ink-foreground/75">Eight 2 ml vials of the whole collection. Wear one a day for a week, then choose the full size you love.</p>
        <ul className="grid gap-2 text-[13.5px] text-ink-foreground/85">
          <li>• 8 scents × 2 ml</li>
          <li>• Enough for about 3 wears each</li>
          <li>• Comes in the MKE gift box</li>
        </ul>
        <Link href={`/product/${set.slug}/`} className="wide mt-2 grid min-h-12 w-max place-items-center bg-ink-foreground px-8 text-[11px] text-ink transition-opacity hover:opacity-90">Shop the Discovery Set</Link>
      </div>
      <div className="relative grid min-h-[420px] place-items-center overflow-hidden bg-[#26221d] md:min-h-[640px]">
        <Pic src="/img/stem.jpg" alt="" className="absolute inset-0 size-full object-cover opacity-30" />
        <Bottle product={{ ...PRODUCTS[0], set: true, slug: "ds-band" }} className="float relative w-[min(78%,460px)]" />
      </div>
    </section>
  );
}

export function GiftBand() {
  return (
    <section className="grid md:grid-cols-[1fr_1fr]" aria-labelledby="gift-title">
      <div className="relative min-h-[420px] overflow-hidden md:order-2 md:min-h-[620px]">
        <Pic src="/img/notes.jpg" alt="Soft pink peony petals" className="reveal-img absolute inset-0 size-full object-cover" />
      </div>
      <div className="grid content-center gap-6 px-[clamp(24px,7vw,120px)] py-[clamp(56px,8vw,120px)]">
        <span className={eyebrow}>Gifting</span>
        <h2 id="gift-title" className="display text-[clamp(34px,4vw,58px)]">For weddings, raya <span className="display-italic">and the office.</span></h2>
        <p className="max-w-[32em] text-[15px] text-muted-foreground">Door gifts, corporate gifts and hampers. Tell us how many and when. We suggest sizes, packaging and a printed card.</p>
        <Link href="/gifting/#enquiry" className="wide w-max text-[11px] underline underline-offset-[7px] hover:opacity-60">Send a gift enquiry</Link>
      </div>
    </section>
  );
}

export function HowTo() {
  return (
    <section id="order" aria-label="How to order" className="grid grid-cols-2 border-y border-border md:grid-cols-4">
      {STEPS.map(([t, d], i) => (
        <div key={t} className="px-site border-border py-10 odd:border-r max-md:[&:nth-child(-n+2)]:border-b md:border-r md:last:border-r-0">
          <span className="display text-[34px] text-taupe">0{i + 1}</span>
          <b className="mt-3 block text-[14px] font-medium">{t}</b>
          <p className="mt-1.5 text-[13px] text-muted-foreground">{d}</p>
        </div>
      ))}
    </section>
  );
}

export function Faq() {
  return (
    <div id="faq">
      <h2 className="display mb-5 text-[clamp(30px,3.4vw,46px)]">Questions</h2>
      <Accordion type="single" collapsible className="border-t border-border">
        {FAQ.map(([q, a]) => (
          <AccordionItem key={q} value={q}>
            <AccordionTrigger className="text-[14.5px]">{q}</AccordionTrigger>
            <AccordionContent>{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

export function JournalTeaser() {
  return (
    <section className="px-site py-[clamp(56px,8vw,120px)]" aria-labelledby="j-title">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className={eyebrow}>Journal</span>
          <h2 id="j-title" className="display mt-3 text-[clamp(34px,4vw,56px)]">Good to know</h2>
        </div>
        <Link href="/journal/" className="wide text-[11px] underline underline-offset-[7px] hover:opacity-60">All articles</Link>
      </div>
      <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
        {GUIDES.map((g) => (
          <Link key={g.slug} href={`/journal/${g.slug}/`} data-cursor="Read" className="reveal group">
            <span className="block aspect-[4/5] overflow-hidden bg-photo"><Pic src={g.image} alt={g.imageAlt} className="size-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]" /></span>
            <span className="mt-4 block text-[11px] tracking-[0.14em] text-taupe uppercase">{g.minutes} min read</span>
            <b className="display mt-1.5 block text-[24px] font-normal leading-snug">{g.title}</b>
          </Link>
        ))}
      </div>
    </section>
  );
}

const TRUST = [
  { icon: Truck, t: "Free delivery", d: `On orders above RM${SITE.shipping.freeFrom}` },
  { icon: Gift, t: "Gift box", d: "Every order, at no cost" },
  { icon: Package, t: "Easy returns", d: "Unopened, within 7 days" },
  { icon: Leaf, t: "Made in Malaysia", d: "Blended for our weather" },
];
export function TrustBar() {
  return (
    <ul className="px-site grid grid-cols-2 gap-x-6 gap-y-8 border-t border-border py-12 md:grid-cols-4">
      {TRUST.map(({ icon: Icon, t, d }) => (
        <li key={t} className="flex gap-3">
          <Icon className="mt-0.5 size-5 shrink-0 stroke-[1.1]" />
          <span>
            <b className="block text-[12.5px] font-medium tracking-[0.06em] uppercase">{t}</b>
            <span className="text-[12.5px] text-muted-foreground">{d}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
