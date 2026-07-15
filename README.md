# Melius Website

Marketing site for Melius, a New York branding studio founded by NYU alumni. Built with Next.js (App Router), React 19, TypeScript, Tailwind CSS v4, and Framer Motion. Deployed on Vercel.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site. The dev server uses Turbopack; edit files under `app/` or `components/` and the page will hot-reload.

```bash
npm run build   # production build
npm run start   # serve the production build locally
```

## Structure

- `app/` — pages (App Router): home, about, projects (+ `[slug]` detail pages), contact
- `components/` — shared UI: `Nav`, `Footer`, `ProjectCard`, `ProjectsGrid`, `AnimatedSection`, `ParallaxBackdrop`, `HeroAnimation`, `WipeText`
- `data/` — content data: `projects.ts` (project case studies), `services.ts` (services list)
- `public/images/`, `public/videos/`, `public/fonts/` — static assets and brand fonts (BRASIKA display, Canva Sans body)

Brand tokens (maroon, cream, chalk, ink) live in `app/globals.css` under the `@theme` block.

## Changelog

**2026-07-15**
- Reworked the homepage phone-mockup / pillars-section overlap so the phone sits slightly in front of the section below it, with no gap or clipping, on both mobile and desktop
- Rebalanced bold emphasis in the homepage "About Melius" copy
- Fixed the Colombian Green project tagline to read "A taste of Colombia." only
- Re-cropped the homepage "About Melius" photo so the Melius logo on the T-shirt is centered in frame
- Switched About (Founders) and Projects grid sections to a white background; corrected the chalk color token to true white
- Removed the panoramic "we overthink brands" image section from the About page
- Removed the red-wipe text reveal effect on the About page in favor of plain bold text
- Simplified the Projects page filter to a static "All" label (no category filtering)
- Limited the homepage "Selected Work" grid to two featured projects
- Added LinkedIn links to the Founders section

**2026-07-14**
- Motion/interaction polish pass (scroll-aware nav, page transitions, parallax backdrops)
- Refreshed project lineup and cover imagery

**2026-06-16**
- Fixed hero video playback across browsers and on Vercel's CDN
- UI refinements across project pages; corrected founder name spelling
- Updated project years and media assets

**2026-06-14**
- v2 site complete — all core pages, campaign photography, and copy in place

**2026-05-30**
- Initial site scaffold from Create Next App

## Deploy

Connected to Vercel for automatic deploys from `main`. See [Vercel deployment docs](https://nextjs.org/docs/app/building-your-application/deploying) for details.
