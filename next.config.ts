import type { NextConfig } from "next";

/**
 * Static export.
 *
 * The whole site is content-driven and has no server-side runtime needs, so we
 * pre-render to plain HTML/CSS/JS in `out/` and let Cloudflare serve it from
 * the edge. Every route in `src/app` must therefore be statically renderable
 * (no dynamic server functions, no `cookies()`/`headers()`, no route handlers).
 *
 * If you later need a server endpoint (e.g. a real contact form), add a
 * Cloudflare Worker route rather than a Next.js API route — see SETUP.md.
 */
const nextConfig: NextConfig = {
  output: "export",

  // `next/image` optimization needs a server; on a static export we ship the
  // original files. Keep source images reasonably sized and pre-compressed.
  images: {
    unoptimized: true,
  },

  // Emit `/work/slug/index.html` instead of `/work/slug.html` so Cloudflare's
  // static asset router resolves clean URLs without redirects.
  trailingSlash: true,

  typedRoutes: true,
};

export default nextConfig;
