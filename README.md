# GMH Implant — Astro Static Website

High-performance static website for **GMH Implant** built with **Astro 5**.

## Pages Included (28 Static Pages)

- **Homepage** (`/`)
- **Products & Categories (17 pages):**
  - `/products/` (All Products with category filter)
  - `/products/implant-fixtures/`
  - `/products/healing-components/`
  - `/products/prosthetic-solutions/`
  - `/products/digital-components/`
  - `/products/multi-angled-abutment/`
  - `/products/multi-angled-abutment-d-type/`
  - `/products/multi-straight-abutment/`
  - `/products/lab-analog/`
  - `/products/transfer-impression-coping/`
  - `/products/pick-up-impression-coping/`
  - `/products/temporary-cylinder/`
  - `/products/plastic-cylinder/`
  - `/products/cement-abutment/`
  - `/products/angled-abutment/`
  - `/products/freemilling-abutment/`
  - `/products/scan-body/`
- **Blog (4 pages):**
  - `/articles-insights/`
  - `/the-evolution-of-implantology/`
  - `/precision-beyond-the-smile/`
  - `/next-gen-implant-manufacturing/`
- **Corporate & Legal (6 pages):**
  - `/about/`
  - `/contact/`
  - `/legal-notice/`
  - `/privacy-policy/`
  - `/cookie-policy/`
  - `/404.html`

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment (Cloudflare Pages / Vercel / Netlify)

- **Framework preset:** Astro
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node version:** `22`
