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
├── data/ # Editable content + contact.ts
├── layouts/ # Layout.astro — base HTML wrapper for every page
├── pages/ # index.astro (homepage)
├── scripts/      # Shared client scripts (copy.ts — any button with data-copy)
└── styles/ # global.css — design tokens, reset, utilities
public/ # Static files served as-is (favicon)
```

## Styling rules

- All colors, font sizes, and spacing live in `src/styles/global.css`.
- Colors use two layers: **primitives** (raw palette) and **semantic tokens** (by role).
- Components use **semantic tokens only** — no hex values or primitives inside components.
- Use logical properties (`margin-inline-start`, `padding-inline`) instead of left/right.

## Contact details

Phone, email, and WhatsApp number live in `src/data/contact.ts`.
Always use `whatsappLink('message')` to build WhatsApp links — never hard-code the number in components.

## Content files

Editable content lives in `src/data/`:

- `contact.ts` — phone, email, WhatsApp number, `whatsappLink()` helper
- `services.ts` — the 7 services (used by service cards **and** the contact form dropdown)

To add, remove, or reorder a service, edit `services.ts` only.
If you add a service, also add its icon to the `icons` map in `Services.astro`.
- `sectors.ts` — the 5 sectors
- `licenses.ts` — licenses, numbers, and issuer logos

## Images

- Put images in `src/assets/` (not `public/`) so Astro optimizes them
- Issuer logos go in `src/assets/logos/`
- File names: English, lowercase, no spaces (e.g. `founder.jpg`, `socpa.svg`)
- Rename files from the Terminal or VS Code, not Finder (Finder can add invisible characters)
- Check names with `ls -b`

## Section conventions

Every section follows the same pattern:

```astro
<section id="services" class="section" aria-labelledby="services-title">
  <div class="container">
    <SectionTitle id="services-title" title="خدماتنا" />
    ...
  </div>
</section>
```

- Section `id` matches the header links (`/#services`)
- Heading `id` = section id + `-title`

| Section | Section id | Title id |
|---|---|---|
| Hero | `hero` | — |
| من نحن | `about` | `about-title` |
| خدماتنا | `services` | `services-title` |
| القطاعات | `sectors` | `sectors-title` |
| الشريك المؤسس | `founder` | `founder-title` |
| التراخيص | `licenses` | `licenses-title` |
| كيف نعمل | `process` | `process-title` |
| لماذا نحن | `why-us` | `why-us-title` |
| الأسئلة الشائعة | `faq` | `faq-title` |
| تواصل معنا | `contact` | `contact-title` |

## Shared components

Reuse these instead of re-creating the same markup/styles:

| Component | Use for | Example |
|---|---|---|
| `SectionTitle.astro` | Every section heading + bronze underline | `<SectionTitle id="faq-title" title="الأسئلة الشائعة" />` |
| `WhatsAppButton.astro` | Any green WhatsApp CTA | `<WhatsAppButton label="..." message="..." location="faq" />` |

`location` is sent to Google Analytics to compare which button gets the most clicks.

## Service card behavior

- **Mobile / tablet:** opens WhatsApp with a pre-filled message for that service
- **Desktop with a mouse:** scrolls to the contact form with the service pre-selected
- If the contact form isn't found, cards fall back to WhatsApp on all devices

The contact form **must** use these ids for this to work:
- Service dropdown: `id="contact-service"` (option values = service titles from `services.ts`)
- Full name field: `id="contact-name"`

## Roadmap

- **V1:** Homepage (all sections), Google Analytics key events, Google Maps, WhatsApp
- **V2:** Individual service pages, team page
- **V3:** Clients page, feedback survey page, careers page

## Before launch checklist

- [ ] Remove `<meta name="robots" content="noindex, nofollow">` from `Layout.astro`
- [ ] Verify Google Analytics key events (form submit, WhatsApp click, phone click)
- [ ] Test on a real iPhone and Android device
- [ ] Remove any temporary spacer blocks from `index.astro`
- [ ] Test the header at widths between 1024px and 1199px (mobile menu still shown there)
- [ ] On desktop, clicking a service card scrolls to the form with that service selected
- [ ] Confirm founder credentials wording with the client (fellowship line)
- [ ] Test copy buttons on a real iPhone and Android