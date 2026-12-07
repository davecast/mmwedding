import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets other devices on the home network open the dev server (development only)
  allowedDevOrigins: ["192.168.1.104"],
  cacheComponents: true,
  partialPrefetching: true,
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
