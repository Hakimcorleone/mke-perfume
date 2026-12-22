import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CartSheet } from "@/components/cart";
import { CursorLabel, WhatsAppButton } from "@/components/chrome";
import { SITE } from "@/lib/site";
import { JsonLd, orgLd, pageMeta } from "@/lib/seo";

const { alternates: _drop, ...base } = pageMeta({ path: "/" });
void _drop;

export const metadata: Metadata = {
  ...base,
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} · ${SITE.tagline}`, template: `%s · ${SITE.name}` },
  applicationName: SITE.name,
  keywords: ["perfume Malaysia", "local perfume", "eau de parfum", "perfume gift", "discovery set", "wedding door gift perfume", "corporate gift perfume"],
  category: "shopping",
  robots: SITE.indexable ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#fdfbf7", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-MY">
      <body className="flex min-h-dvh flex-col">
        <a href="#content" className="sr-only z-[60] bg-foreground px-4 py-3 text-xs tracking-[0.1em] text-background uppercase focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
        <JsonLd data={orgLd()} />
        <CartProvider>
          <SiteHeader />
          <main id="content" className="flex-1">{children}</main>
          <SiteFooter />
          <CartSheet />
          <WhatsAppButton />
          <CursorLabel />
        </CartProvider>
      </body>
    </html>
  );
}
