import type { NextConfig } from "next";

// The site is fully static: `next build` writes plain HTML, CSS and JS to ./out.
const nextConfig: NextConfig = {
  output: "export",
  agentRules: false,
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
