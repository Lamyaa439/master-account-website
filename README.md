# Master Account Co. — Website

Official website for **Master Account Co.** (شركة الحساب الرئيسي لخدمات المحاسبة), a Saudi accounting and audit firm.
The site introduces the firm and its services, and makes it easy for business owners to get in touch.

- **Language:** Arabic only (RTL)
- **Approach:** Mobile-first, built in stages (Lean: build → measure → learn)

## Tech stack

- [Astro](https://astro.build) — static site generator
- Plain CSS with design tokens (no CSS framework)
- [Cairo](https://fontsource.org/fonts/cairo) font, self-hosted via Fontsource
- [Phosphor Icons](https://phosphoricons.com)
- pnpm

## Getting started

Requires Node.js LTS (even-numbered version, e.g. v22 or v24).

```bash
pnpm install   # install dependencies
pnpm dev       # start local dev server at http://localhost:4321
pnpm build     # build the production site into ./dist
pnpm preview   # preview the production build locally
```

## Project structure
```
src/
├── assets/ # Logo, founder photo, authority logos
├── components/ # One component per section (Header, Hero, Services...)
├── data/ # Editable content (services, sectors, licenses, FAQ)
├── layouts/ # Layout.astro — base HTML wrapper for every page
├── pages/ # index.astro (homepage)
└── styles/ # global.css — design tokens, reset, utilities
public/ # Static files served as-is (favicon)
```

## Styling rules

- All colors, font sizes, and spacing live in `src/styles/global.css`.
- Colors use two layers: **primitives** (raw palette) and **semantic tokens** (by role).
- Components use **semantic tokens only** — no hex values or primitives inside components.
- Use logical properties (`margin-inline-start`, `padding-inline`) instead of left/right.

## Roadmap

- **V1:** Homepage (all sections), Google Analytics key events, Google Maps, WhatsApp
- **V2:** Individual service pages, team page
- **V3:** Clients page, feedback survey page, careers page

## Before launch checklist

- [ ] Remove `<meta name="robots" content="noindex, nofollow">` from `Layout.astro`
- [ ] Replace the Astro favicon with the company logo
- [ ] Replace the placeholder WhatsApp number in service card links
- [ ] Verify Google Analytics key events (form submit, WhatsApp click, phone click)
- [ ] Test on a real iPhone and Android device