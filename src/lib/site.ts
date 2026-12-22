// Store settings. Values marked SAMPLE must be replaced with MKE's real details before launch.

export const SITE = {
  name: "MKE Perfume",
  short: "MKE",
  // Live address. Change to the real domain at launch (SITE_URL is set by the Pages preview build).
  url: process.env.SITE_URL || "https://mke-perfume.hakimshaisham02.workers.dev",
  description: "Fine fragrance made in Malaysia. Eight signature scents in 30, 50 and 100 ml, a discovery set to try at home, and gift sets for weddings and companies.",
  tagline: "Fine fragrance for every day",
  // false = ask search engines NOT to index (while data is still sample). Set true at launch.
  indexable: false,
  // SAMPLE: placeholder WhatsApp number. Replace with MKE's real number (format 60XXXXXXXXX).
  whatsapp: "60123456789",
  // Keep false until the real number is in, so no test message goes to a stranger.
  whatsappReady: false,
  instagram: "",
  tiktok: "",
  email: "",
  // SAMPLE shipping rules (RM).
  shipping: { west: 8, east: 15, freeFrom: 200 },
  paymentLive: false,
  business: {
    legalName: "[Registered company name]",
    ssm: "[SSM no.]",
    address: "[Business address]",
    hours: "Monday to Friday, 9am to 6pm",
  },
  leadTime: { dispatch: "1 to 2 working days", delivery: "2 to 4 working days", gifts: "1 to 2 weeks" },
  updated: "2026-12-22",
} as const;

export const ANNOUNCEMENTS = [
  `Free delivery for orders above RM${SITE.shipping.freeFrom}`,
  "Not sure yet? Try the Discovery Set first",
  "Gift wrapping on every order",
] as const;

export const STATES = [
  "Selangor", "Kuala Lumpur", "Putrajaya", "Johor", "Perak", "Pulau Pinang", "Kedah", "Negeri Sembilan",
  "Melaka", "Pahang", "Terengganu", "Kelantan", "Perlis", "Sabah", "Sarawak", "Labuan",
] as const;

const EAST = ["Sabah", "Sarawak", "Labuan"];

export function shippingFor(subtotal: number, state?: string) {
  if (subtotal <= 0 || subtotal >= SITE.shipping.freeFrom) return 0;
  return state && EAST.includes(state) ? SITE.shipping.east : SITE.shipping.west;
}

export function waLink(text: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}
