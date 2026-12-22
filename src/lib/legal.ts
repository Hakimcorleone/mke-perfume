// Policy pages. DRAFT wording for the mockup: MKE must review it (ideally with a lawyer) before launch.
// Follows the PDPA 2010 (amended 2024) and the Consumer Protection (Electronic Trade Transactions) Regulations 2012.
import { SITE } from "./site";

export type LegalDoc = { slug: string; title: string; short: string; description: string; sections: { h: string; p: string[] }[] };

const b = SITE.business;
const s = SITE.shipping;
const t = SITE.leadTime;

export const LEGAL: LegalDoc[] = [
  {
    slug: "shipping", title: "Shipping", short: "Shipping",
    description: `Delivery fees and times for MKE Perfume across Malaysia. Free delivery for orders above RM${s.freeFrom}.`,
    sections: [
      { h: "Fees", p: [`West Malaysia: RM${s.west} per order.`, `Sabah, Sarawak and Labuan: RM${s.east} per order.`, `Free delivery for orders above RM${s.freeFrom}.`] },
      { h: "Times", p: [`Orders ship in ${t.dispatch} and arrive in ${t.delivery}.`, `Gift orders for weddings and companies take ${t.gifts} after the design is confirmed.`, "Your tracking number is sent by WhatsApp and email."] },
      { h: "Damaged parcels", p: ["If your parcel arrives damaged, take a photo and contact us within 48 hours. We will replace it."] },
    ],
  },
  {
    slug: "returns", title: "Returns and refunds", short: "Returns",
    description: "MKE Perfume return and refund policy.",
    sections: [
      { h: "Unopened bottles", p: ["Return an unopened bottle with its seal within 7 days of delivery for a refund.", "Return shipping is paid by the buyer."] },
      { h: "Opened bottles", p: ["For hygiene reasons, opened bottles cannot be returned. Try the Discovery Set first if you are unsure."] },
      { h: "Wrong or damaged items", p: ["If we sent the wrong item, or it arrived damaged or leaking, contact us within 7 days with a photo. We replace it or refund in full, including shipping."] },
      { h: "Refund time", p: ["Approved refunds go back to your original payment method within 14 working days."] },
    ],
  },
  {
    slug: "privacy", title: "Privacy notice", short: "Privacy",
    description: "How MKE Perfume collects, uses and protects your personal data under the Personal Data Protection Act 2010.",
    sections: [
      { h: "What we collect", p: ["Your name, phone number, email and delivery address when you order or send a gift enquiry.", "We never store your card or banking details. Payments are handled by a licensed payment gateway."] },
      { h: "Why", p: ["To process and deliver your order, contact you about it, and reply to gift enquiries.", "To send news and offers only if you agree. You can unsubscribe at any time."] },
      { h: "Sharing", p: ["We share data only with our courier and payment gateway, as needed to complete your order. We never sell your data."] },
      { h: "Your rights", p: ["You can ask to see, correct or delete your personal data at any time. If a serious data breach happens, we notify the Commissioner and affected people as the law requires."] },
      { h: "Contact", p: [`${b.legalName} (${b.ssm}), ${b.address}.`] },
    ],
  },
  {
    slug: "terms", title: "Terms and conditions", short: "Terms",
    description: "Terms and conditions for buying from the MKE Perfume online store.",
    sections: [
      { h: "Seller", p: [`This store is run by ${b.legalName}, ${b.ssm}, at ${b.address}.`] },
      { h: "Prices and payment", p: ["All prices are in Ringgit Malaysia (RM). Delivery fees are shown before you pay.", "Your order is confirmed once payment succeeds. A receipt is sent by email."] },
      { h: "Skin safety", p: ["Do a small patch test on your inner arm before first use. Stop using if irritation happens. Keep away from eyes, flames and children."] },
      { h: "Law", p: ["These terms follow the laws of Malaysia."] },
    ],
  },
];

export const getLegal = (slug: string) => LEGAL.find((d) => d.slug === slug);
