# RIYADH TILE MASTERS (`معلم بلاط الرياض`)

International-standard, multilingual (English, Arabic RTL, Urdu RTL) Next.js website for **RIYADH TILE MASTERS** in Riyadh, Saudi Arabia.

## Features
- **8 Complete Pages**: Home, About Us, Services, Tile Installation, Bathroom Renovation, Our Projects (demonstration showcase), Gallery (exclusively client-supplied photographs with native `<dialog>` lightbox), and Contact Us / Get a Quote.
- **Trilingual i18n (`next-intl`)**: `/en/*`, `/ar/*`, `/ur/*` with automatic RTL/LTR switching and a single header language dropdown.
- **Strict Asset Isolation**:
  - Official logo at `public/images/brand/logo.png` used untouched.
  - Client-supplied photographs at `public/images/gallery/*` used exclusively on the Gallery page.
  - Unique architectural photography mapped 1-to-1 in `src/data/image-inventory.ts`.
- **Animations & UX**: Framer Motion scroll reveals, parallax heroes, CSS scroll-progress bar, desktop custom cursor, testimonial carousel, and right-side floating WhatsApp/Call/Top actions.
- **Vercel-Ready Serverless APIs**: `/api/contact` and `/api/quote` with validation and honeypot spam protection.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (automatically routes to `/en`, `/ar`, or `/ur`).

## Production Build

```bash
npm run build
npm start
```

## Vercel Deployment & Custom Domain (`riyadhtilemasters.com`)

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in **Vercel** (Framework Preset: **Next.js**).
3. Add optional environment variables from `.env.example` (`CONTACT_WEBHOOK_URL`, `QUOTE_WEBHOOK_URL`, `NEXT_PUBLIC_SITE_URL`).
4. Deploy.
5. In Vercel Project Settings → **Domains**, add `riyadhtilemasters.com` and `www.riyadhtilemasters.com` and update your DNS records as instructed by Vercel.
