# SEO Audit — Task List

**Site audited:** ghulam-saqlain-portfolio.vercel.app (canonical: ghulamsaklain.dev)
**Audit by:** The HOTH, 20 Nov 2026
**Overall grade:** B

| Area | Grade |
|---|---|
| On-Page SEO | A |
| GEO (AI search) | A |
| Links | A |
| Usability | **C** ← weakest |
| Performance | A |

Tasks are ordered by priority. Do them one by one and tick each box when done.

---

## 🔴 Priority 1 — Mobile speed (biggest issue)

Mobile PageSpeed score is **63** (desktop is 95). Mobile LCP is **7.6 s**, Speed Index 6.6 s, Time to Interactive 8 s.

### Task 1: Compress and convert the case-study images
> **Status:** Done — 5 PNGs (1,710 KB) → WebP (198 KB full-size) + 800w variants for cards/mobile; originals kept in `original-assets/`.

Images are 1.65 MB of the 2.02 MB page and are not compressed at all.

| Image | Size | Possible saving |
|---|---|---|
| `/case-studies/kingdom-revival.png` | 941 KB | 927 KB (98%) |
| `/case-studies/forge-nutrition.png` | 367 KB | 352 KB (96%) |
| `/_next/static/media/me-Photoroom.png` | 166 KB | 139 KB (83%) |
| `/case-studies/viikko-nro.png` | 117 KB | 104 KB (89%) |
| `/case-studies/numero-semanas.png` | 89 KB | 72 KB (81%) |

- [x] Convert all five PNGs to **WebP or AVIF**
- [x] Resize each to the largest size it is actually displayed at
- [x] Serve them through Next.js `<Image>` (auto formats, `sizes`, lazy loading) — *done with native `<img srcSet sizes loading>` instead: the site is a static export (`images.unoptimized`), so `next/image` can't generate formats/srcset*
- [x] Keep the existing width/height and alt text

### Task 2: Prioritise the LCP (hero) image
> **Status:** Partially done — hero portrait already preloaded with `fetchpriority="high"` (now 11 KB); added the same to case-study cover images. Needs me: confirm the LCP element in PageSpeed Insights after deploy.
- [ ] Find which element is the LCP on mobile (PageSpeed Insights → "Largest Contentful Paint element")
- [x] If it is an image, add `priority` (Next.js) / `fetchpriority="high"` and don't lazy-load it

### Task 3: Remove the redirect chain
> **Status:** Needs me — the real problem was different: `ghulamsaklain.dev` has **no DNS records** (the site never loads), but every canonical, sitemap and robots URL pointed to it, and the case-study schema used a third domain, `ghulamsaklain.com`. All of these now use one constant (`src/lib/site.ts`) set to the live vercel.app URL. The vercel.app site returns 200 with no redirect chain. Connecting a custom domain is up to you.
"Avoid multiple page redirects" costs ~0.6 s on mobile. The vercel.app URL redirects to ghulamsaklain.dev.
- [x] Test with `curl -IL https://ghulam-saqlain-portfolio.vercel.app` and count the hops
- [ ] *(when a custom domain is connected)* Make sure it is **one** 301 straight to `https://ghulamsaklain.dev/` (no http → https → www → non-www chain)
- [ ] Always share/link the final domain, not the vercel.app URL

### Task 4: Reduce unused JavaScript (~0.6 s saving)
- [ ] Run `@next/bundle-analyzer` to see what is heavy
- [ ] Lazy-load below-the-fold sections and animation libraries with `next/dynamic`
- [ ] Remove any unused packages

### Task 5: Fix render-blocking CSS (~0.3–0.75 s)
| File | Size | Delay |
|---|---|---|
| `_next/static/css/8b32ef9bbb8fa311.css` | 24.8 KB | 0.75 s |
| `_next/static/css/a152227b0bf96c63.css` | 1.2 KB | 0.15 s |
- [ ] Remove unused Tailwind/global CSS
- [ ] Enable critical-CSS inlining (e.g. `experimental.optimizeCss` in `next.config.js`, uses Critters)

### Task 6: Re-test
- [ ] Run PageSpeed Insights (mobile) again — target score 90+, LCP under 2.5 s

---

## 🟠 Priority 2 — Tracking and trust

### Task 7: Install analytics
No analytics tool was detected.
- [ ] Add **Google Analytics 4** or Vercel Analytics (load with `next/script` `strategy="afterInteractive"` so it doesn't slow the page)
- [ ] Verify the site in **Google Search Console** and submit the sitemap

### Task 8: Add authority & trust signals
Audit says the page has no testimonials, awards, credentials or external citations.
- [ ] Add a **testimonials** section (2–4 real client quotes with name/company)
- [ ] Add certifications or credentials if you have any
- [ ] Add measurable results to case studies (e.g. "load time cut by 40%")
- [ ] Add "Featured in" / client logos if available

### Task 9: Link your social profiles
No LinkedIn, X, Facebook, Instagram or YouTube links were found.
- [ ] Add at least **LinkedIn** and **GitHub** links in the header/footer
- [ ] Add any others you actively use (X, Instagram, etc.)
- [ ] Add the same URLs to the `sameAs` field of your `Person` JSON-LD schema

### Task 10: Protect your email address
`saqlainghulam78@gmail.com` appears 3 times in plain text (spam-scraper risk).
- [ ] Keep a contact form as the main contact method
- [ ] Obfuscate the visible email (build it with JS on click, or show "saqlainghulam78 [at] gmail.com")
- [ ] Note: if you keep it in schema for SEO, accept some spam risk — choose one approach

---

## 🟡 Priority 3 — On-page and AI-search improvements

### Task 11: Fix the H1 text (missing spaces)
Crawlers read the H1 as **"Full-StackProductDeveloper"**. Same issue in several H2s: "Smart StrategyClean CodeMeaningful Growth", "The skills behindthe work.", "Frequently askedquestions.", "Not sure whereto start?".
- [ ] Add real spaces (or `{" "}` in JSX) between words that are split into separate `<span>`s / line breaks
- [ ] Check the raw HTML (View Source) to confirm the text reads correctly

### Task 12: Improve keyword consistency
Main keywords (web app, business websites, web applications, digital products) are not spread across Title, Meta Description and headings.
- [ ] Choose 2–3 target phrases (e.g. "Full Stack Developer", "Next.js developer", "web applications")
- [ ] Put the main phrase in the H1, e.g. **"Full-Stack Product Developer – Websites & Web Applications"**
- [ ] Use the phrases naturally in a few H2s and in the meta description (no stuffing)

### Task 13: Add an `llms.txt` file
- [ ] Create `public/llms.txt` with: your name, what you do, services, key projects, and links to main pages/case studies
- [ ] Check it loads at `https://ghulamsaklain.dev/llms.txt`

### Task 14: Add freshness signals
- [ ] Add a "Last updated: Month YYYY" line (footer or case studies)
- [ ] Add dates to each project/case study
- [ ] Add `dateModified` to the schema where relevant

### Task 15: Clean up duplicate headings
"Viikko Nro", "Kingdom Revival Ministries" and "Forge Nutrition" appear as H3 under both **Projects** and **Case studies**; there are also two closing H2s ("Let's build something great." and "Let's build what's next.").
- [ ] Merge or differentiate duplicate sections (e.g. "Forge Nutrition – Case Study")
- [ ] Keep only one closing CTA heading as H2; make the other a `<p>` styled with CSS

---

## 🟢 Priority 4 — Code quality, local SEO and DNS

### Task 16: Move inline styles into CSS
~50 inline styles found (tech-icon colours/masks, chart bar heights, floating-particle positions, accordion `max-height`).
- [ ] Move the tech-icon `background-color` + `mask-image` into Tailwind classes or a CSS module
- [ ] Move static particle positions into CSS classes
- [ ] Inline styles that are truly dynamic (animation values) can stay — low priority

### Task 17: Local SEO (optional — only if you want local clients)
- [ ] Add a city/region (e.g. "Based in Lahore, Pakistan") visibly on the page
- [ ] Add `LocalBusiness` / `ProfessionalService` schema with name, area served, phone
- [ ] Create a **Google Business Profile** linking to ghulamsaklain.dev, then ask clients for Google reviews

### Task 18: Add SPF and DMARC DNS records
Only needed if you send email from your own domain.
- [ ] Add SPF, e.g. `v=spf1 include:_spf.google.com ~all` (match your email provider)
- [ ] Add DMARC, e.g. `_dmarc` TXT → `v=DMARC1; p=none; rua=mailto:you@ghulamsaklain.dev`
- [ ] If you send no mail from the domain: `v=spf1 -all` and `v=DMARC1; p=reject;`

### Task 19: Facebook Pixel (optional)
- [ ] Only add if you plan to run Facebook/Instagram ads — otherwise skip (it slows the page)

### Task 20: Sitemap and robots on the canonical domain
The audit found robots.txt and sitemap on the vercel.app domain, while your canonical is ghulamsaklain.dev.
- [ ] Confirm `https://ghulamsaklain.dev/robots.txt` and `/sitemap.xml` exist and use ghulamsaklain.dev URLs
- [ ] Reference the sitemap inside robots.txt: `Sitemap: https://ghulamsaklain.dev/sitemap.xml`

### Task 21: Hreflang (skip unless multilingual)
- [ ] Not needed — the site is English only. Revisit if you add other languages.

---

## ✅ Already passing (no action needed)
Title tag (59 chars) · Meta description (129 chars) · Lang attribute · H1–H3 structure · 1,299 words of content · All images have alt text · Canonical tag · SSL + HTTPS redirect · robots.txt allows search and AI crawlers · No noindex · XML sitemap · JSON-LD schema (Person, WebSite, FAQPage) · Entity definition · Contact details · FAQ section · Citable content · Descriptive anchor text · Mobile viewport · Image dimensions set · Browser caching · No JS errors · HTTP/2 · Minified JS/CSS · No deprecated HTML · No Flash/iFrames · Favicon · Open Graph tags · X Cards
