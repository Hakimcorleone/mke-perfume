import type { NextConfig } from "next";

// Static export: the whole shop builds to plain files in `out/`,
// served by Cloudflare Workers (static assets). See README.
// BASE_PATH is only for the GitHub Pages preview (served under /mke-perfume). Leave it empty on Cloudflare.
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath, SITE_URL: process.env.SITE_URL || "" },
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
