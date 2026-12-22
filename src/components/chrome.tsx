"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const Icon = () => (
  <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z" />
  </svg>
);

/** Quiet charcoal WhatsApp button (brand green would clash with the palette). */
export function WhatsAppButton() {
  const path = usePathname() ?? "";
  const cls = cn(
    "fixed right-4 bottom-4 z-30 grid size-12 place-items-center rounded-full bg-foreground text-background shadow-[0_10px_24px_rgba(28,25,21,.2)] transition-transform hover:scale-105",
    path.startsWith("/product/") && "max-md:hidden",
    (path.startsWith("/checkout") || path.startsWith("/cart")) && "hidden"
  );
  if (!SITE.whatsappReady) return <Link href="/about/#contact" className={cls} aria-label="Contact MKE (WhatsApp number not added yet)"><Icon /></Link>;
  return <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener" className={cls} aria-label="WhatsApp MKE"><Icon /></a>;
}

/** Desktop only: a round label follows the mouse over anything with data-cursor. */
export function CursorLabel() {
  const ref = React.useRef<HTMLDivElement>(null);
  const [label, setLabel] = React.useState<string | null>(null);
  React.useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      setLabel(t ? t.dataset.cursor || "View" : null);
    };
    const tick = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      if (ref.current) ref.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed top-0 left-0 z-[70] hidden md:block">
      <div className={`grid size-[84px] place-items-center rounded-full bg-foreground/90 text-[10px] tracking-[0.2em] text-background uppercase backdrop-blur-sm transition-[opacity,scale] duration-300 ${label ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}>{label}</div>
    </div>
  );
}
