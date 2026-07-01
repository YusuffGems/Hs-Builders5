# HS Builders & Interior — Website

A production-ready enterprise marketing website for **HS Builders & Interior**, built with Next.js 15 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Forms:** React Hook Form + Zod
- **Carousel:** Embla Carousel
- **Deployment:** Vercel

## Pages Included

Home, About, Services (list + dynamic detail pages), Projects (list + dynamic detail pages with before/after slider), Gallery (filterable lightbox), Testimonials, Blog (list + dynamic detail pages), Careers (list + dynamic detail pages), Contact (with working form + API route), Privacy Policy, Terms & Conditions, and a custom 404 page.

## Features

- Sticky header with top utility bar (phone + social icons), mega menu (desktop), and animated mobile drawer nav
- Language switcher (English / Tamil) with localStorage persistence
- Dark / light mode toggle (persisted to localStorage)
- 3D mouse-tilt hero cards, floating animated blobs, animated stat counters, testimonials carousel, FAQ accordion
- Before/After project comparison slider
- Filterable project & gallery grids
- Contact form with Zod validation, wired to `/api/contact`
- SEO: dynamic metadata per page, Open Graph + Twitter cards, canonical URLs, `sitemap.xml`, `robots.txt`, JSON-LD schema (Organization, LocalBusiness, Breadcrumb, FAQ)
- Security headers via `middleware.ts`
- Footer credit: "Crafted & Developed by YusuffGems" linking to yusuffux.com

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

### Build & Deploy

```bash
npm run build
npm run start
```

To deploy to Vercel:

```bash
vercel
```

## Project Structure

```
app/(website)/      Route group for all public marketing pages
app/api/             API routes (contact form handler)
components/          Reusable UI organized by feature (layout, home, services, projects, etc.)
data/                Static content (services, projects, blog posts, testimonials, careers, gallery, FAQs)
lib/                 Utilities: cn(), SEO metadata builder, JSON-LD schema generators, Zod validation
constants/           Site-wide config (nav links, footer links, site metadata)
types/               Shared TypeScript interfaces
```

## Customizing Content

All site copy lives in `/data` and `/constants/site.ts` — update these files to change services, projects, blog posts, team members, contact details, and navigation without touching component code.

## Notes

- Images currently use Unsplash placeholder URLs. Replace with your own photography in `/public/images` (or your CDN) before going live, and update `next.config.ts` `remotePatterns` accordingly.
- The contact form API route currently logs submissions to the console — wire it up to an email service (e.g. Resend, SendGrid) or CRM in `app/api/contact/route.ts`.
- The Google Maps embed on the Contact page uses a generic Chennai query string — replace with your exact business location/embed URL.
