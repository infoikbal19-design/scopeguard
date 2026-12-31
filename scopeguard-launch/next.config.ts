import type { NextConfig } from "next";

const dev = process.env.NODE_ENV !== "production";
const everywhere = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "Content-Security-Policy": [
    "default-src 'self'", `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`, "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob:",
    "font-src 'self'", `connect-src 'self'${dev ? " ws:" : ""}`, "object-src 'none'", "base-uri 'none'", "form-action 'self'", "frame-src 'self'", "frame-ancestors 'none'",
  ].join("; "),
};
const headers = (values: Record<string, string>) => Object.entries(values).map(([key, value]) => ({ key, value }));

// Cache Components is off on purpose. It keeps visited pages alive in the
// background, so a finished request form would come back with its old text.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  serverExternalPackages: ["@electric-sql/pglite", "pg"],
  // Files that are read while the app runs, so the build must bring them along
  outputFileTracingIncludes: { "/projects/[id]/record": ["./node_modules/geist/dist/fonts/geist-sans/Geist-{Regular,Medium,SemiBold}.ttf", "./public/pictures/yes-brand.png"] },
  async headers() {
    return [
      { source: "/:path*", headers: headers(everywhere) },
      // Private links must not reach search engines, or other sites through the referrer.
      ...["/portal/:path*", "/reset/:path*", "/confirm/:path*"].map((source) => ({ source, headers: headers({ "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "no-referrer", "Cache-Control": "private, no-store" }) })),
    ];
  },
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
};

export default nextConfig;
