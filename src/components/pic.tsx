/* eslint-disable @next/next/no-img-element */
import * as React from "react";

const SIZES: Record<string, [number, number]> = {
  "/img/hero.jpg": [1800, 2700],
  "/img/notes.jpg": [1400, 2108],
  "/img/stem.jpg": [1400, 1750],
  "/img/story.jpg": [1400, 2096],
};

type Props = React.ComponentProps<"img"> & { src: string; priority?: boolean };

/** Photo with a WebP twin and JPG fallback (run scripts/assets.py after adding photos). */
export function Pic({ src, priority, alt = "", ...rest }: Props) {
  const wh = SIZES[src];
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const url = base + src;
  const img = (
    <img
      src={url}
      alt={alt}
      width={wh?.[0]}
      height={wh?.[1]}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : undefined}
      {...rest}
    />
  );
  if (!src.endsWith(".jpg")) return img;
  return (
    <picture className="contents">
      <source srcSet={url.replace(/\.jpg$/, ".webp")} type="image/webp" />
      {img}
    </picture>
  );
}
