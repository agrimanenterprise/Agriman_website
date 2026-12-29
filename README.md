# Agriman Enterprise Website

Editorial, product-focused website built with Next.js (App Router), React, TypeScript, Tailwind CSS v4, and GSAP + ScrollTrigger.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Check

```bash
npm run lint
npx tsc --noEmit
npm run build
python -m http.server 3000 --directory out
```

Open `http://localhost:3000/`. For the Honey Grape static page, use
`http://localhost:3000/products/honey-grape.html`; the clean `/products/honey-grape`
route is rewritten by Netlify.

## Updating Placeholders & Brand Details

- **Brand name, tagline, intro, contact details, social & legal links, site URL**: `src/data/site.ts`
- **Products & product page copy**: `src/data/products.ts`
  - Append a new entry to `products` to automatically add a card on the landing page showcase and generate a static route at `/products/[slug]`.
- **Product & logo assets**: `public/images/` (the landing hero uses responsive WebP frames in `public/images/home-frame-animation-v2/`; Honey Grape uses responsive WebP scroll frames in `public/images/honey-grape-scroll-animation-v2/`).

## Deploying to Netlify

The repository includes `netlify.toml`, which runs `npm run build` and publishes the generated `out/` directory.

When connecting this repository to Netlify, leave the Netlify build and publish settings at their defaults or match:

- Build command: `npm run build`
- Publish directory: `out`

After configuration, trigger a new deploy. Netlify will serve `index.html` for the homepage and export static product pages.

## Deploying to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket (or run `vercel`).
2. Before going live, consider upgrading Next.js to the latest patched 15.x release (`npm install next@15 eslint-config-next@15`) to address CVE-2025-66478 flagged during installation.
3. Update `siteConfig.url` in `src/data/site.ts` to your live domain so OpenGraph metadata, `sitemap.xml`, and `robots.txt` resolve accurately.