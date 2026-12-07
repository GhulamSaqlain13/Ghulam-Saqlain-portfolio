# CLAUDE.md

See also [AGENTS.md](AGENTS.md) (Lovable sync rules — never rewrite pushed history; Next.js 16 docs live in `node_modules/next/dist/docs/`).

## Project overview
- Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4. Single global stylesheet: `src/styles.css`.
- **Static export**: `next.config.ts` has `output: "export"`, `trailingSlash: true`, `images.unoptimized: true`. Output goes to `out/`. Deployed on Vercel (canonical `https://ghulamsaklain.dev`); a GitHub Pages workflow also exists (`.github/workflows/deploy.yml`, sets `NEXT_PUBLIC_BASE_PATH`).
- Routes live in `app/`; several pages re-export components from `src/routes/` (about, contact, services, work).
- Home page sections: `src/components/sections/`. Case study content: `src/data/case-studies.ts`. FAQ: `src/data/faq-data.ts`. JSON-LD helper: `src/components/JsonLd.tsx`; global metadata/schema in `app/layout.tsx`. `app/robots.ts`, `app/sitemap.ts`.
- Commands: `npm run build` (webpack, static export), `npm run lint` (ESLint — the 9 `react-refresh/only-export-components` warnings on page files exporting `metadata` are expected), `npm run format`.

## Project Conventions
- **Images**: never put raw PNG/JPG screenshots in `public/`. Source files go in `original-assets/` (not served); run `node scripts/optimize-images.mjs` to generate:
  - `public/case-studies/<name>.webp` (full width), `<name>-800.webp` (cards/mobile), `<name>-og.jpg` (Open Graph / JSON-LD).
  - Register new covers in `src/lib/images.ts` (`coverSizes`) and render with `{...coverImageProps(src)}` + a `sizes` attribute.
  - `next/image` gives no optimisation here (static export, `unoptimized`), so use plain `<img>` with `srcSet`, `sizes`, `width`/`height`, `loading="lazy"` below the fold, `decoding="async"`.
  - Social/OG images must be JPEG/PNG (use `coverShareImage()`), not WebP.
- The above-the-fold hero image (`Hero.tsx` portrait, case-study cover in `app/case-studies/[slug]/page.tsx`) must keep `fetchPriority="high"` and must never be lazy-loaded. React 19 then emits a `<link rel="preload">` for it automatically.
- `Reveal` (`src/components/Reveal.tsx`) renders `is-visible` in the server HTML, so it doesn't hide LCP content before JavaScript runs. The `.reveal` CSS utility (hero text), however, starts at `opacity: 0`.
- **Site URL**: never hard-code the domain. Import `SITE_URL` from `src/lib/site.ts` (it can be overridden with the `NEXT_PUBLIC_SITE_URL` env var). For now it is `https://ghulam-saqlain-portfolio.vercel.app`, because `ghulamsaklain.dev` has no DNS records (checked 2026-11-23).
- If an `<img>` gets `width`/`height` attributes, make sure its CSS sets `height: auto` (or an explicit height) so it doesn't stretch.

## SEO Progress Log
Task list: `seo-audit-tasks.md` (audit by The HOTH, 20 Nov 2026).

### Task 1 – Compress and convert the case-study images — Done (2026-11-23)
- Files changed: `scripts/optimize-images.mjs` (new), `src/lib/images.ts` (new), `original-assets/` (originals moved here via `git mv`), `public/case-studies/*.webp|*-og.jpg` (new), `src/assets/me-Photoroom.webp` (new), `src/data/case-studies.ts`, `src/components/sections/{Work,FeaturedCaseStudies,About}.tsx`, `src/components/Hero.tsx`, `src/routes/about.tsx`, `app/case-studies/page.tsx`, `app/case-studies/[slug]/page.tsx`, `src/styles.css` (`height: auto` on `.case-study-hero__image`).
- What was done: PNG → WebP (q75–80) with 800w variants + `srcSet`/`sizes`, intrinsic width/height, lazy loading below the fold; case-study OG/Article schema images now use compressed JPEGs (dropped the incorrect hard-coded 1200×630 OG size).
- Notes / follow-ups: `/og-image.png` referenced in `app/layout.tsx` does not exist in `public/` (site-wide OG image is broken). `viikko-nro` case study lists screenshots `/case-studies/viikko-nro/home.webp` & `calendar.webp` that don't exist. Portrait source is only 372×460 but shown up to ~760px tall — a higher-res source photo would look sharper.

### Task 2 – Prioritise the LCP (hero) image — Partially done (2026-11-23)
- Files changed: `app/case-studies/[slug]/page.tsx` (`fetchPriority="high"` on the cover image).
- What was done: Checked the mobile hero against the CSS. The portrait paints at ~400×480 px, larger than the H1, so it is the likely LCP. It already had `fetchPriority="high"`, isn't lazy-loaded and gets an automatic `<link rel="preload">` from React 19 (confirmed in `out/index.html`), and it is now 11 KB (was 166 KB). Added `fetchPriority="high"` to case-study cover images.
- Notes / follow-ups: A local Lighthouse run wasn't permitted in this session, so the LCP element hasn't been confirmed with a tool. If PageSpeed reports the H1 as LCP, the `.reveal` fade-in (opacity 0 → 1, 140 ms delay) on the H1 delays it slightly. Removing that animation is a design decision for the owner.

### Task 3 – Remove the redirect chain — Needs me (2026-11-23)
- Files changed: `src/lib/site.ts` (new `SITE_URL`). Switched the old `BASE_URL` fallbacks to `SITE_URL` in `app/{layout,page,robots,sitemap}.ts(x)`, `app/{about,contact,services,work}/page.tsx`, `src/routes/{about,contact,services,work}.tsx`, `app/case-studies/page.tsx` and `app/case-studies/[slug]/page.tsx` (these two had `ghulamsaklain.com` hard-coded).
- What was done: `curl -IL` showed that `https://ghulam-saqlain-portfolio.vercel.app` returns 200 directly (no redirect chain) and `http://` returns a single 308 to https. `ghulamsaklain.dev` (and www, and the `.com`) do not resolve at all. On the owner's instruction, the canonical, sitemap, robots, Open Graph and JSON-LD now use the vercel.app URL.
- Notes / follow-ups: Once a custom domain is live, set `NEXT_PUBLIC_SITE_URL` in Vercel (or change the fallback in `site.ts`) and add a single 301 from vercel.app to the domain. The audit's "multiple redirects" finding probably came from the audit tool trying the dead domain or http.
