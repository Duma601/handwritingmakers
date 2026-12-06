import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Keep these paths stable so a locale prefix (/es/, /de/) can be added later.
  trailingSlash: true,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.handwritingmakers.com" }],
        destination: "https://handwritingmakers.com/:path*/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
