import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/page";
import { Pic } from "@/components/pic";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "About MKE and contact",
  description: "MKE Perfume makes fine fragrance in Malaysia. Get in touch for orders, gifts and questions.",
  path: "/about/",
});

export default function Page() {
  const b = SITE.business;
  return (
    <>
      <PageTitle crumbs={[["About", "/about/"]]} eyebrow="About" title="Fewer scents, chosen with care" />
      <section className="grid md:grid-cols-2">
        <div className="relative min-h-[460px]"><Pic priority src="/img/stem.jpg" alt="A single flower stem" className="absolute inset-0 size-full object-cover" /></div>
        {/* SAMPLE: replace with MKE's own story. */}
        <div className="grid content-center gap-5 px-[clamp(24px,7vw,120px)] py-[clamp(48px,7vw,96px)]">
          <h2 className="display text-[clamp(32px,3.6vw,50px)]">Made in Malaysia, <span className="display-italic">for Malaysia.</span></h2>
          <p className="text-[15px] leading-relaxed text-muted-foreground">MKE blends fine fragrance for warm, humid days. We keep the collection small so every scent earns its place, and we pack each order in our own gift box.</p>
          <p className="text-[12px] text-muted-foreground">Sample text. MKE to replace with its own story.</p>
        </div>
      </section>
      <section id="contact" className="px-site grid gap-10 py-[clamp(56px,8vw,110px)] md:grid-cols-2">
        <div>
          <h2 className="display mb-5 text-[clamp(30px,3.4vw,46px)]">Contact</h2>
          <ul className="text-[14px]">
            {[
              ["WhatsApp", SITE.whatsappReady ? `+${SITE.whatsapp}` : "Number to be added"],
              ["Instagram / TikTok", "Links to be added"],
              ["Hours", b.hours],
              ["Company", `${b.legalName} (${b.ssm}), ${b.address}`],
            ].map(([k, v]) => (
              <li key={k} className="border-t border-border py-3.5 last:border-b">
                <span className="cap block text-taupe">{k}</span>
                {v}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid content-start gap-4 bg-card p-8">
          <h3 className="display text-[28px]">Buying gifts?</h3>
          <p className="text-[14px] text-muted-foreground">For weddings, companies and hampers, send a gift enquiry and we reply with options.</p>
          <Button asChild className="justify-self-start"><Link href="/gifting/#enquiry">Gift enquiry</Link></Button>
        </div>
      </section>
    </>
  );
}
