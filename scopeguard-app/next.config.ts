import type { NextConfig } from "next";

// Cache Components is off on purpose. It keeps visited pages alive in the
// background, so a finished request form would come back with its old text.
const nextConfig: NextConfig = {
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
