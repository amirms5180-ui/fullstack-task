import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  basePath: "/fullstack-task",

  assetPrefix: "/fullstack-task",

  trailingSlash: true,

  images: {
    unoptimized: true,
  },

  experimental: {
    agentFeedback: true,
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