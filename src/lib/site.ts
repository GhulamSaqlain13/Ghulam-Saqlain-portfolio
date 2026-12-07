/**
 * Canonical site URL — used for canonical tags, sitemap, robots.txt, Open Graph and JSON-LD.
 * Override at build time with NEXT_PUBLIC_SITE_URL (e.g. in Vercel → Settings → Environment Variables).
 * When a custom domain is connected in Vercel, change the fallback below (or set the env var).
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://ghulam-saqlain-portfolio.vercel.app"
).replace(/\/$/, "");
