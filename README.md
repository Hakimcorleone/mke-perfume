# MKE Perfume, online store prototype

Pitch prototype by Wartel Trading for MKE Perfume. Same stack as the Me-Q store.

Stack: Next.js 16 (App Router, static export), Tailwind CSS 4, shadcn/ui (`src/components/ui`), lucide icons.
Fonts: Cormorant Garamond (headings) + Jost (text). Palette: cream #fdfbf7 / #f8f3ec / #f1e9de, charcoal #1c1915, taupe #8a7d6d.

## Pages

- `/` home: hero, collection rail, Discovery Set, shop by family, story, gifting, journal
- `/shop/` all perfumes, filter by family, sort by price
- `/product/[slug]/` sizes 30/50/100 ml with price, notes pyramid, sticky add-to-bag on phones
- `/product/discovery-set/` 8 × 2 ml sampler
- `/gifting/` wedding and corporate gifts + enquiry form (opens WhatsApp)
- `/journal/` 3 SEO guides, `/help/`, `/about/`
- `/shipping/ /returns/ /privacy/ /terms/` draft policies
- `/cart/`, `/checkout/` (payment gateway not wired, see `src/lib/payment.ts`)

## Run

```bash
npm install
npm run dev
npm run build                     # static site in out/
BASE_PATH=/mke-perfume SITE_URL=https://hakimcorleone.github.io/mke-perfume npm run build   # GitHub Pages preview
```

On Cloudflare Workers (like Me-Q) build with no BASE_PATH and `npm run deploy`.

## Before launch (sample data)

- `src/lib/products.ts`: real scents, notes and prices (all prices are samples)
- Real bottle photos (the bottles are drawn SVGs in `src/components/bottle.tsx`)
- `src/lib/site.ts`: WhatsApp number + `whatsappReady: true`, socials, shipping, business details, `indexable: true`, real domain
- Policy wording in `src/lib/legal.ts` (draft), FAQ answers marked "Sample"
- Payment gateway, then `paymentLive: true`
- Flower photos are Unsplash; `scripts/assets.py` rebuilds WebP, share image and icons
