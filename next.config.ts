
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  // Cache Components and Partial Prefetching
  // must be disabled for static export.

  experimental: {
    agentUpgrade: "security",
  },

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
