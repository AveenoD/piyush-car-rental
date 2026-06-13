# Piyush Car Rental Nashik

## Project Overview
- **Name**: Piyush Car Rental Nashik
- **Goal**: A production-ready, conversion-focused marketing website whose single purpose is to generate **WhatsApp enquiries** for a car rental business in Nashik, Maharashtra. There is **no online booking, no payment gateway, no calendar and no user registration** — every CTA opens WhatsApp.
- **Design**: Luxury Minimalism · Clean White Interface · Premium Automotive Branding. Built to match the supplied reference screenshots' visual language exactly (typography hierarchy, spacing, card design, button styles, navbar).

## Currently Completed Features
- **Sticky navbar** (identical across all pages): logo (left) · Home/Fleet/Services/About Us/Contact (center, pill-shaped active state) · phone pill + black "WhatsApp Us" button (right). Mobile hamburger menu.
- **Home page** – Hero (content left / vehicle showcase right with subtle Nashik skyline), quick-service icon row, stats, 3-car fleet preview, Why Choose Us, featured vehicles, 6-step "How It Works", testimonials, FAQ accordion, CTA banner.
- **Fleet page** – Hero + breadcrumb, filter pills (All / SUV / MPV / Sedan / Traveller / Premium / Wedding Cars) with live client-side filtering, 8 vehicle cards, "Can't Decide?" help banner with checklist.
- **Services page** – Hero, 6 image service cards (Airport Transfer, Outstation, Corporate, Wedding, Monthly Rental, Local Trips), benefits row, CTA banner.
- **About page** – Hero, company story, stats, advantage cards, journey timeline, fleet gallery grid, CTA banner.
- **Contact page** – Hero, contact information card (phone, WhatsApp, email, address, hours), enquiry form that compiles input and **opens WhatsApp** on submit, Google Maps embed (Nashik), CTA banner.
- **Global**: floating WhatsApp button, scroll-reveal animations, full responsive (mobile/tablet/desktop), SEO meta + JSON-LD (`AutoRental`) + OpenGraph, custom favicon.

## Functional Entry URIs (paths)
| Path | Page |
|------|------|
| `/` | Home |
| `/fleet` | Fleet (filterable) |
| `/services` | Services |
| `/about` | About Us |
| `/contact` | Contact (form → WhatsApp) |
| `/static/*` | Static assets (CSS, JS, images) |

**WhatsApp endpoint** used by every CTA: `https://wa.me/918080213127?text=...`

## Data Architecture
- **No database / storage service** — this is a static marketing site. All vehicle and service content is defined in `src/data.ts` (typed `Vehicle[]`, filter list, business constants).
- **Data flow**: Hono renders full HTML documents server-side at the edge → static assets served from `public/` → client JS (`public/static/app.js`) handles menu, FAQ, fleet filtering, scroll reveal and the contact-form-to-WhatsApp redirect.

## User Guide
1. Browse pages from the navbar. On any page, click any **WhatsApp** button, the phone pill, or the floating green button to start an enquiry.
2. On **Fleet**, use the filter pills to narrow vehicles by type; each card's "View Details" / "WhatsApp" buttons open a pre-filled WhatsApp message for that vehicle.
3. On **Contact**, fill the form and press **Send Message** — the details are packaged into a WhatsApp message and WhatsApp opens automatically (no server submission).

## Tech Stack
- **Framework**: Hono (edge) — server-rendered HTML
- **Build**: Vite + `@hono/vite-build` (Cloudflare Pages target)
- **Styling**: Hand-authored CSS design system (`public/static/styles.css`) — variables match the spec palette (`#FFFFFF`, `#FAFAFA`, `#111111`, `#666666`, `#EAEAEA`, accent `#D4A437`). Inter / Manrope typography.
- **Icons**: Inline SVG (Lucide-style) in `src/icons.ts`
- **Interactivity**: Vanilla JS (`public/static/app.js`)
- **Runtime**: Cloudflare Pages / Workers

> Note: The project brief mentioned Next.js/Tailwind/Framer Motion. This environment deploys to Cloudflare Pages, so the equivalent edge-native stack (Hono + Vite + CSS design system + IntersectionObserver reveal animations) was used to deliver the identical visual result with optimal performance.

## Local Development
```bash
npm run build                       # build to dist/
pm2 start ecosystem.config.cjs      # serve via wrangler pages dev on :3000
curl http://localhost:3000
```

## Deployment
- **Platform**: Cloudflare Pages
- **Status**: ✅ Built & running locally (sandbox). Ready for Cloudflare Pages deploy.
- **Last Updated**: 2026-06-13

## Features Not Yet Implemented
- Individual vehicle detail pages (currently "View Details" opens a pre-filled WhatsApp chat, per the WhatsApp-only requirement).
- Real customer photos / Google Place ID map pin (uses Nashik area embed and initial-avatar testimonials as placeholders).

## Recommended Next Steps
1. Replace the reused car renders with brand-specific studio photos for Honda Amaze, Tempo Traveller and Mercedes E-Class.
2. Swap the Google Maps embed for the exact business location (Place ID) once available.
3. Connect a custom domain and verify the Cloudflare Pages production URL.
4. Add real Google review screenshots/quotes to the testimonials section.
