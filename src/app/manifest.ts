import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  const b = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return {
    name: SITE.name,
    short_name: SITE.short,
    description: SITE.description,
    start_url: `${b}/`,
    display: "standalone",
    background_color: "#fdfbf7",
    theme_color: "#fdfbf7",
    lang: "en-MY",
    icons: [
      { src: `${b}/icon.svg`, sizes: "any", type: "image/svg+xml" },
      { src: `${b}/apple-icon.png`, sizes: "180x180", type: "image/png" },
    ],
  };
}
