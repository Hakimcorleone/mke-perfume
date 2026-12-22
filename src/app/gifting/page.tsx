import type { Metadata } from "next";
import { PageTitle } from "@/components/page";
import { GiftForm } from "@/components/gift-form";
import { Pic } from "@/components/pic";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Wedding and corporate perfume gifts",
  description: "Perfume door gifts for weddings, corporate gifts and raya hampers from MKE Perfume. Tell us the quantity and date and we reply with options and a quote.",
  path: "/gifting/",
  image: "/img/notes.jpg",
});

const OPTIONS = [
  ["Wedding door gifts", "Mini bottles or vials with your names and date on the card."],
  ["Corporate gifts", "Full-size bottles in the MKE box, with your logo on the sleeve."],
  ["Raya and festive hampers", "A perfume paired with a card and ribbon, ready to give."],
];

export default function Page() {
  return (
    <>
      <PageTitle crumbs={[["Gifting", "/gifting/"]]} eyebrow="Gifting" title="Gifts people actually keep" sub={`For weddings, companies and festive seasons. Most gift orders are ready in ${SITE.leadTime.gifts} after the design is confirmed.`} />
      <section className="grid md:grid-cols-2">
        <div className="relative min-h-[420px] overflow-hidden md:min-h-[640px]">
          <Pic priority src="/img/notes.jpg" alt="Soft pink peony petals" className="absolute inset-0 size-full object-cover" />
        </div>
        <ol className="grid content-center gap-0 px-[clamp(24px,7vw,120px)] py-[clamp(48px,7vw,96px)]">
          {OPTIONS.map(([t, d], i) => (
            <li key={t} className="grid grid-cols-[48px_1fr] gap-4 border-b border-border py-6 first:border-t">
              <span className="display text-[30px] text-taupe">0{i + 1}</span>
              <span>
                <b className="display block text-[26px] font-normal">{t}</b>
                <span className="mt-1 block text-[14px] text-muted-foreground">{d}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>
      <section id="enquiry" className="px-site grid gap-10 bg-card py-[clamp(56px,8vw,110px)] md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <div>
          <span className="cap text-taupe">Gift enquiry</span>
          <h2 className="display mt-3 text-[clamp(34px,4vw,56px)]">Tell us what you need</h2>
          <p className="mt-4 max-w-[30em] text-[15px] text-muted-foreground">Send the type, quantity and date. Your details open in WhatsApp, and we reply with options and a quote.</p>
        </div>
        <GiftForm />
      </section>
    </>
  );
}
