# ROCKBOTTOM — Digital Development Studio

A production-ready portfolio and enquiry website for ROCKBOTTOM, built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide icons.

**We Build. You Grow.**

---

## Quick start

```bash
npm install
cp .env.example .env      # Windows: copy .env.example .env
npm run dev
```

Open the printed local URL (default `http://localhost:5173`).

```bash
npm run build     # type-check + production build
npm run preview   # preview the production build
```

---

## Before launch — required edits

All business-specific configuration lives in **one file**: `src/data/site.ts`.

1. **Contact channels** (currently disabled, by design):
   - `whatsappNumber` — digits only, including country code, e.g. `"919876543210"`.
   - `instagramUrl` — full profile URL.
   - `emailAddress` — official email.
   When these are empty, nothing links to a fake destination. The WhatsApp button opens a truthful "number being finalised" popover, and contact cards point to the enquiry form.
2. **Founders** — replace `Founder 01` / `Founder 02`, roles, bios and social links in `founders`. Add a photo path/URL to `photo` if available; otherwise a designed monogram badge is shown (no invented identities).
3. **Testimonials** — add genuine, permission-granted reviews to `testimonials` in `src/data/content.ts`. While empty, the section shows an honest invitation instead of fabricated reviews.
4. **Projects** — edit `src/data/projects.ts`. Add a screenshot to `public/work/`, set `image`, `url` and `live: false` if a demo is offline. The Babycon demo currently returns a 404, so its card is marked offline and has no broken link.
5. **Site URL** — set `VITE_SITE_URL` in `.env` (or in Vercel) for canonical, Open Graph, `sitemap.xml` and `robots.txt`. Without it, the build uses `https://rockbottom.example.com` and prints a warning.

---

## Enquiry form setup

The form never fakes a successful submission.

**Option A — bundled serverless function (recommended, Vercel + Resend):**

1. Deploy to Vercel.
2. Create a [Resend](https://resend.com) API key and verify a sending domain.
3. Add these Environment Variables in Vercel (server-side only, no `VITE_` prefix):
   - `RESEND_API_KEY`
   - `ENQUIRY_TO` (your inbox; comma-separated allowed)
   - `ENQUIRY_FROM` (verified sender, e.g. `ROCKBOTTOM <enquiries@yourdomain.com>`)
4. The form posts to `/api/enquiry` (`api/enquiry.js`). Spam protection: honeypot, minimum fill time, input limits and a per-IP rate limit.

**Option B — external form service:**

Set `VITE_FORM_ENDPOINT` to a Formspree/Web3Forms-compatible endpoint. The UI accepts JSON responses containing `ok: true` or `success: true`.

**If neither is configured:** after validation, the form shows a "One last step" panel with the prepared enquiry, a copy button, and WhatsApp/email buttons when those channels exist. Nothing is sent automatically, and the copy clearly says so.

---

## Project structure

```
api/enquiry.js                 Vercel serverless enquiry endpoint
public/
  favicon.svg                  Custom brand mark
  og.jpg                       1200×630 Open Graph image
  work/*.jpg                   Genuine screenshots of live projects
src/
  components/
    layout/                    Navbar, mobile menu, footer, WhatsApp float
    sections/                  Page sections
    ui/                        Buttons, headings, reveal, lanyard, icons
  data/                        Editable site, services, pricing, projects, FAQ
  lib/                         Hooks and helpers
  App.tsx
  index.css
  main.tsx
index.html                     SEO + structured data
vite.config.ts                 SITE_URL injection + sitemap/robots generation
```

## Design system

- Background `#101010`, panel `#1C1C1C`, card `#222222`
- Accent `#FF6A1A`, hover `#FF8547`
- Text `#FFFFFF` / `#B5B5B5`, borders `#333333`
- Headings: Space Grotesk · Body: Inter · Card microtype: Geist / Geist Mono
- Hero display: League Gothic, oversized and clipped at the fold
- Signature interaction: cinematic hanging ID pass — orange lanyard, metal clip and split ring, deep-teal card with an “R” monogram, punch slot and barcode. The badge is driven by a small rope simulation: it drops in from above on load, follows the pointer's drag direction (no opposite-direction snap), can be lifted so the strap compresses and the card tilts, then falls back and settles with a slight overshoot. Includes pointer parallax, glare and a very gentle idle sway. Pointer and touch supported; respects `prefers-reduced-motion` (static).
- Motion: scroll reveals, accordion, filters, hover states — all respect `prefers-reduced-motion`

Inspired by the interactive lanyard concept in the [Lanyard Designer template](https://www.framer.com/marketplace/templates/lanyard-designer/); the implementation here is original to ROCKBOTTOM and uses the studio's own branding and monogram rather than a stock portrait.

## Accessibility

- Semantic landmarks, skip link, visible focus styles
- Keyboard-accessible menu with focus trap and Escape close
- Accordion with `aria-expanded` / `aria-controls`
- Labelled form fields, inline errors, live status messages
- Reduced-motion support and decorative visuals marked `aria-hidden`

## Deployment

The project is ready for Vercel:

1. Push the repository.
2. Import it in Vercel — the Vite preset is detected automatically.
3. Add `VITE_SITE_URL` and the mail environment variables.
4. Deploy.

`npm run build` generates `dist/sitemap.xml` and `dist/robots.txt` from `VITE_SITE_URL`.

---

## Content notes

- No fabricated statistics, client names or testimonials.
- Prices and package inclusions follow the supplied brief; domain, hosting, third-party services and extra features are quoted separately.
- Project descriptions are limited to what is publicly visible. TriosWorld and Pixelbees screenshots are genuine captures of the live sites. Babycon's demo is currently offline and is labelled accordingly.
