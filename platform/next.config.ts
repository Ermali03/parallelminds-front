import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
// Preview deployments load the Vercel toolbar; production never does.
const vercelLive = process.env.VERCEL_ENV === "preview" ? " https://vercel.live" : "";

/**
 * Everything is served from this origin: no third-party scripts, no framing, forms only post back here.
 * Partial Prerendering rules out nonces, so the inline scripts Next.js emits need 'unsafe-inline'.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${vercelLive}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self' data:",
  `connect-src 'self'${vercelLive}`,
  `frame-src 'self'${vercelLive}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // Internal tool: keep every page out of search engines.
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
];

/**
 * The platform is served at www.parallelminds.de/tre-g-jat: the website forwards that path here
 * (rewrites in the repository root's next.config.mjs), so every page and asset lives under it.
 */
const BASE_PATH = "/tre-g-jat";

/** Hosts that put this app in front of people. Server actions only accept requests from them. */
const PUBLIC_HOSTS = ["www.parallelminds.de", "parallelminds.de", ...(isDev ? ["localhost:3000"] : [])];

const nextConfig: NextConfig = {
  basePath: BASE_PATH,
  experimental: {
    serverActions: { allowedOrigins: PUBLIC_HOSTS },
  },
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    // The app is self-contained inside the website's repository. Pin the root here so a Git build,
    // which checks out the whole repository, never picks up the website's lockfile or PostCSS config.
    root: __dirname,
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
