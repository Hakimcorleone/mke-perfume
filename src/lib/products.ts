// SAMPLE catalogue for the pitch. Names, notes and prices are placeholders.
// Replace with MKE's real scents and prices before launch.

export type Family = "Woody" | "Fresh" | "Floral" | "Musky" | "Amber";
export const FAMILIES: Family[] = ["Woody", "Fresh", "Floral", "Musky", "Amber"];

export type SizeKey = "30" | "50" | "100";
export const SIZES: { key: SizeKey; label: string }[] = [
  { key: "30", label: "30 ml" },
  { key: "50", label: "50 ml" },
  { key: "100", label: "100 ml" },
];

export type Product = {
  slug: string;
  name: string;
  family: Family;
  type: "Eau de Parfum" | "Eau de Toilette" | "Extrait de Parfum";
  tag?: string;
  notes: { top: string[]; heart: string[]; base: string[] };
  desc: string;
  mood: string;
  wear: string;
  /** Liquid and cap colours for the drawn bottle. */
  liquid: string;
  cap: string;
  /** SAMPLE prices by size. */
  prices: Record<SizeKey, number>;
  /** Not a perfume bottle: the 8-vial discovery set. */
  set?: boolean;
};

const P = (a: number, b: number, c: number): Record<SizeKey, number> => ({ "30": a, "50": b, "100": c });

export const PRODUCTS: Product[] = [
  { slug: "santal-blanc", name: "Santal Blanc", family: "Woody", type: "Eau de Parfum", tag: "Signature",
    notes: { top: ["Cardamom", "Bergamot"], heart: ["Sandalwood", "Iris"], base: ["Cedar", "White musk"] },
    desc: "Creamy sandalwood softened with iris. Calm, warm and close to the skin.", mood: "Calm, warm", wear: "Office, every day",
    liquid: "#e9dcc9", cap: "#1c1915", prices: P(119, 169, 249) },
  { slug: "rose-de-mai", name: "Rose de Mai", family: "Floral", type: "Eau de Parfum", tag: "New",
    notes: { top: ["Pink pepper", "Lychee"], heart: ["May rose", "Peony"], base: ["Musk", "Cashmere wood"] },
    desc: "A fresh-cut rose with a soft, powdery trail. Elegant from day to night.", mood: "Elegant, soft", wear: "Day to night",
    liquid: "#f1d9d4", cap: "#c9b8a6", prices: P(119, 169, 249) },
  { slug: "eau-de-lin", name: "Eau de Lin", family: "Fresh", type: "Eau de Toilette",
    notes: { top: ["Neroli", "Lemon"], heart: ["Linen accord", "Lily"], base: ["Clean musk", "Vetiver"] },
    desc: "Sun-dried linen and orange blossom. Clean, light and easy to wear every day.", mood: "Clean, light", wear: "Hot days, gym bag",
    liquid: "#eef0ec", cap: "#e8e2d8", prices: P(99, 139, 199) },
  { slug: "oud-ivoire", name: "Oud Ivoire", family: "Amber", type: "Extrait de Parfum",
    notes: { top: ["Saffron", "Rose"], heart: ["Oud", "Amber"], base: ["Vanilla", "Benzoin"] },
    desc: "Rich oud wrapped in soft amber and vanilla. For evenings and special days.", mood: "Rich, deep", wear: "Evenings, raya, weddings",
    liquid: "#d8b9a0", cap: "#1c1915", prices: P(149, 209, 309) },
  { slug: "musc-poudre", name: "Musc Poudré", family: "Musky", type: "Eau de Parfum",
    notes: { top: ["Aldehydes", "Pear"], heart: ["Orris", "Heliotrope"], base: ["White musk", "Tonka"] },
    desc: "Powdery musk like fresh skin after a bath. Soft, comforting, quietly lasting.", mood: "Soft, comforting", wear: "Every day, close to skin",
    liquid: "#efe4e0", cap: "#c9b8a6", prices: P(119, 169, 249) },
  { slug: "figue-verte", name: "Figue Verte", family: "Fresh", type: "Eau de Parfum",
    notes: { top: ["Fig leaf", "Grapefruit"], heart: ["Green fig", "Coconut milk"], base: ["Cedar", "Moss"] },
    desc: "Green fig leaves and creamy fruit. Bright, natural and a little unexpected.", mood: "Bright, green", wear: "Weekends, travel",
    liquid: "#e3e6d6", cap: "#e8e2d8", prices: P(119, 169, 249) },
  { slug: "cuir-de-nuit", name: "Cuir de Nuit", family: "Woody", type: "Extrait de Parfum",
    notes: { top: ["Black pepper", "Plum"], heart: ["Leather", "Tobacco leaf"], base: ["Vetiver", "Patchouli"] },
    desc: "Smooth leather and dark plum. Bold, confident and made to be noticed.", mood: "Bold, confident", wear: "Night out, dinners",
    liquid: "#cdb7a5", cap: "#1c1915", prices: P(149, 209, 309) },
  { slug: "fleur-de-coton", name: "Fleur de Coton", family: "Musky", type: "Eau de Toilette",
    notes: { top: ["Mandarin", "Aldehydes"], heart: ["Cotton flower", "Jasmine"], base: ["Musk", "Ambrette"] },
    desc: "Soft cotton and white flowers. A clean, gentle scent for every day.", mood: "Gentle, clean", wear: "Every day",
    liquid: "#f4efe8", cap: "#e8e2d8", prices: P(99, 139, 199) },
];

export const DISCOVERY: Product = {
  slug: "discovery-set", name: "Discovery Set", family: "Musky", type: "Eau de Parfum", tag: "Start here", set: true,
  notes: { top: ["All eight scents"], heart: ["2 ml each"], base: ["Credit back on full size"] },
  desc: "Eight 2 ml vials of the whole collection. Try each one for a day, then choose your full size.", mood: "Try them all", wear: "At home, first",
  liquid: "#efe4e0", cap: "#1c1915", prices: P(59, 59, 59),
};

export const ALL = [DISCOVERY, ...PRODUCTS];
export const getProduct = (slug: string) => ALL.find((p) => p.slug === slug);
export const priceOf = (p: Product, s: SizeKey) => p.prices[s];
export const fromPrice = (p: Product) => Math.min(...Object.values(p.prices));

export const STEPS: [string, string][] = [
  ["Find your scent", "Read the notes, or start with the Discovery Set."],
  ["Pick a size", "30 ml to try, 50 ml for daily use, 100 ml for the one you love."],
  ["Pay online", "FPX, DuitNow QR, e-wallet or card."],
  ["Gift wrapped", "Every order ships in our box with a tracking number."],
];

// SAMPLE answers. MKE to confirm the real terms.
export const FAQ: [string, string][] = [
  ["How long does the scent last?", "Sample: Eau de Toilette about 3 to 4 hours, Eau de Parfum 6 to 8 hours, Extrait 8 hours or more. It depends on skin and weather."],
  ["Which size should I buy?", "Not sure yet? Start with the Discovery Set. For a scent you already love, 50 ml lasts most people about four months of daily use."],
  ["Is it halal?", "Sample: MKE to confirm the alcohol base and certification before launch."],
  ["Can I return an opened bottle?", "Sample: opened bottles cannot be returned for hygiene reasons. Unopened bottles can be returned within 7 days."],
  ["Do you do wedding and corporate gifts?", "Yes. Send a gift enquiry with the quantity and date, and we reply with options and a quote."],
];
