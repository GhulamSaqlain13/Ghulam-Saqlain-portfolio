# Owner Requirements — things only you can provide

Items found during the SEO work that need your content, accounts or decisions.
Tick each one when done (or reply with the info and I'll wire it up).

## At a glance
| # | From task | What's needed | Priority |
|---|---|---|---|
| 1 | Task 1 | Site-wide social share image `og-image.png` (1200×630) | High |
| 2 | Task 1 | Viikko Nro screenshots, or OK to remove the list | Medium |
| 3 | Task 1 | Higher-resolution portrait (optional) | Low |
| 4 | Task 2 | Confirm the mobile LCP element in PageSpeed Insights | Medium |
| 5 | Task 3 | Custom domain: buy/connect it, then a single 301 from vercel.app | High (when ready) |
| 6 | Task 3 | Check Vercel env vars for an old `NEXT_PUBLIC_SITE_URL` | High |

---

## From Task 1 (images)

### 1. Site-wide social share image (`/og-image.png`) — **High priority**
`app/layout.tsx` points Open Graph and X/Twitter cards to `/og-image.png`, but the file **does not exist** in `public/`. When someone shares the home page on LinkedIn, WhatsApp or X, no preview image appears.
- [ ] Provide a **1200 × 630 px** image (PNG or JPG, under ~300 KB). Ideally it shows your name, "Full-Stack Product Developer" and your photo or a project screenshot.
- [ ] **Or** tell me which existing image to use instead (e.g. a case-study screenshot), and I'll wire it up.
- Where it goes: `public/og-image.png` (or I'll update the path in `app/layout.tsx`).

### 2. Missing Viikko Nro screenshots
`src/data/case-studies.ts` (Viikko Nro case study) lists two screenshots that don't exist, so they show as broken images on `/case-studies/viikko-nro/`:
- `/case-studies/viikko-nro/home.webp`
- `/case-studies/viikko-nro/calendar.webp`

Choose one:
- [ ] **Supply the screenshots.** Put the original PNG/JPGs in `original-assets/case-studies/viikko-nro/` (home page + calendar view) and I'll convert them.
- [ ] **Or** tell me to **remove the screenshots list**, and the section will simply be hidden.

### 3. Higher-resolution portrait (optional)
`me-Photoroom` is only **372 × 460 px** but is displayed up to ~760 px tall in the hero, so it looks soft on large and retina screens.
- [ ] Provide the same cut-out photo with a transparent background at roughly **1000 × 1240 px** or larger. Put it in `original-assets/assets/me-Photoroom.png` and I'll re-run `node scripts/optimize-images.mjs`.

## From Task 2 (LCP image)

### 4. Confirm the mobile LCP element after deploying
- [ ] Deploy, then open https://pagespeed.web.dev/ → enter `https://ghulamsaklain.dev` → **Mobile** tab.
- [ ] Scroll to **Diagnostics → "Largest Contentful Paint element"** and note what it shows:
  - **Hero portrait `<img>`** → nothing more to do; it is already prioritised.
  - **The H1 "Full-Stack Product Developer"** → tell me. The H1 fades in (`.reveal` animation), which delays LCP slightly. Removing the fade from the H1 only would fix it, but it's a small design change, so I need your OK.

## From Task 3 (redirects / domain)

### 5. Custom domain (when you're ready)
Right now `ghulamsaklain.dev` has **no DNS records**: it doesn't load for anyone. The site now uses `https://ghulam-saqlain-portfolio.vercel.app` as its canonical URL so Google indexes the live site. (Also note: the domain is spelled "sa**k**lain", while your name is "Sa**q**lain". Pick the spelling you want before buying.)

When you have a domain:
- [ ] Buy or renew it (e.g. Namecheap, Cloudflare, Porkbun).
- [ ] Vercel → your project → **Settings → Domains → Add** → enter `yourdomain.dev`. Also add `www.yourdomain.dev` and set it to **Redirect to `yourdomain.dev` (308)**.
- [ ] At your registrar, add the DNS records Vercel shows. Usually:
  - `A` record, host `@` → `76.76.21.21`
  - `CNAME` record, host `www` → `cname.vercel-dns.com`
- [ ] Vercel → **Settings → Environment Variables** → add `NEXT_PUBLIC_SITE_URL` = `https://yourdomain.dev` (Production), then **redeploy**. That one variable updates the canonical tags, sitemap, robots, Open Graph and schema everywhere.
- [ ] Make vercel.app redirect to the domain in **one hop**: in Vercel → Settings → Domains, edit `ghulam-saqlain-portfolio.vercel.app` → **Redirect to** `yourdomain.dev` (301/308). Then check it: `curl -IL https://ghulam-saqlain-portfolio.vercel.app` should show exactly **one** redirect followed by `200`.
- [ ] Update links in your bios and profiles to the new domain, and never share the vercel.app link again.

### 6. Check Vercel environment variables now
- [ ] Vercel → Settings → Environment Variables: if `NEXT_PUBLIC_SITE_URL` is set to `https://ghulamsaklain.dev`, **delete it** (or set it to the vercel.app URL) and redeploy. Otherwise it would override the fix.

---

_More items will be added here as later tasks need your input (analytics ID, social profile URLs, testimonials, DNS, etc.)._
