"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/products";

/**
 * Drawn MKE bottle, used until MKE sends real product photos.
 * Square glass, coloured juice, heavy cap and a paper label. Pure SVG, so it is sharp at any size.
 */
export function Bottle({ product: p, className, label = true }: { product: Product; className?: string; label?: boolean }) {
  // Unique per instance: a gradient defined inside a hidden copy (e.g. the desktop menu) would blank out the others.
  const id = React.useId().replace(/:/g, "");
  const dark = p.cap === "#1c1915";
  if (p.set) return <DiscoverySet className={className} />;
  return (
    <svg viewBox="0 0 400 500" className={cn("block", className)} role="img" aria-label={`${p.name} bottle`}>
      <defs>
        <linearGradient id={`glass-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".18" stopColor="#fff" stopOpacity=".08" />
          <stop offset=".82" stopColor="#fff" stopOpacity=".05" />
          <stop offset="1" stopColor="#fff" stopOpacity=".4" />
        </linearGradient>
        <linearGradient id={`juice-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.liquid} stopOpacity=".75" />
          <stop offset="1" stopColor={p.liquid} />
        </linearGradient>
        <linearGradient id={`cap-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor={p.cap} />
          <stop offset=".45" stopColor={dark ? "#3a342d" : "#f6f1ea"} />
          <stop offset="1" stopColor={p.cap} />
        </linearGradient>
        <radialGradient id={`shadow-${id}`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#1c1915" stopOpacity=".22" />
          <stop offset="1" stopColor="#1c1915" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="440" rx="125" ry="16" fill={`url(#shadow-${id})`} />
      {/* cap */}
      <rect x="160" y="78" width="80" height="78" fill={`url(#cap-${id})`} />
      <rect x="176" y="156" width="48" height="16" fill="#d9cfc2" />
      {/* glass */}
      <rect x="98" y="172" width="204" height="262" fill="#f7f2ea" opacity=".55" />
      <rect x="110" y="204" width="180" height="218" fill={`url(#juice-${id})`} />
      <rect x="98" y="172" width="204" height="262" fill={`url(#glass-${id})`} stroke="#1c1915" strokeOpacity=".12" />
      <rect x="104" y="178" width="8" height="250" fill="#fff" opacity=".35" />
      {label && (
        <g>
          <rect x="140" y="262" width="120" height="96" fill="#fdfbf7" stroke="#1c1915" strokeOpacity=".15" />
          <text x="200" y="296" textAnchor="middle" fontFamily="var(--font-serif), serif" fontSize="22" letterSpacing="4" fill="#1c1915">MKE</text>
          <line x1="178" x2="222" y1="308" y2="308" stroke="#1c1915" strokeOpacity=".3" />
          <text x="200" y="328" textAnchor="middle" fontFamily="var(--font-serif), serif" fontStyle="italic" fontSize="14" fill="#1c1915">{p.name}</text>
          <text x="200" y="345" textAnchor="middle" fontFamily="var(--font-sans), sans-serif" fontSize="6.5" letterSpacing="1.6" fill="#8a7d6d">{p.type.toUpperCase()}</text>
        </g>
      )}
    </svg>
  );
}

function DiscoverySet({ className }: { className?: string }) {
  const tones = ["#e9dcc9", "#f1d9d4", "#eef0ec", "#d8b9a0", "#efe4e0", "#e3e6d6", "#cdb7a5", "#f4efe8"];
  return (
    <svg viewBox="0 0 400 500" className={cn("block", className)} role="img" aria-label="Discovery Set with eight vials">
      <defs>
        <radialGradient id="ds-shadow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#1c1915" stopOpacity=".2" />
          <stop offset="1" stopColor="#1c1915" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="420" rx="160" ry="16" fill="url(#ds-shadow)" />
      <rect x="48" y="170" width="304" height="240" fill="#1c1915" />
      <rect x="60" y="182" width="280" height="150" fill="#2a251f" />
      {tones.map((c, i) => (
        <g key={c} transform={`translate(${76 + i * 33} 196)`}>
          <rect width="18" height="20" fill="#e8e2d8" />
          <rect y="20" width="18" height="96" fill={c} opacity=".95" />
          <rect y="20" width="4" height="96" fill="#fff" opacity=".35" />
        </g>
      ))}
      <text x="200" y="366" textAnchor="middle" fontFamily="var(--font-serif), serif" fontSize="24" letterSpacing="5" fill="#fdfbf7">MKE</text>
      <text x="200" y="390" textAnchor="middle" fontFamily="var(--font-sans), sans-serif" fontSize="8" letterSpacing="3" fill="#c9b8a6">DISCOVERY SET · 8 × 2 ML</text>
    </svg>
  );
}
