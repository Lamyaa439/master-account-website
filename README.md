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
- **Hosting:** Netlify (`@astrojs/netlify` adapter, server endpoint for the contact form)
- **Email:** Nodemailer via Titan SMTP
- **QR code:** `qrcode` (generated at build time, no external service)

## Getting started

Requires Node.js LTS (even-numbered version, e.g. v22 or v24).

```bash
pnpm install   # install dependencies
pnpm dev       # start local dev server at http://localhost:4321
pnpm build     # build the production site into ./dist
pnpm preview   # preview the production build locally
```

### Environment variables

Create a `.env` file in the project root (never commit it, it's in `.gitignore`):

| Variable | Description |
|---|---|
| `SMTP_HOST` | Titan SMTP server (`smtp.titan.email`) |
| `SMTP_PORT` | `465` (SSL) |
| `SMTP_USER` | Sending mailbox (`info@masteraccount.co`) |
| `SMTP_PASS` | Mailbox password |
| `CONTACT_TO` | Inbox that receives form requests |

The same variables must be added in **Netlify → Site configuration → Environment variables** before deploying.

### Dev notes

- Netlify's local Edge Functions emulation is disabled in `astro.config.mjs` (`devFeatures: { edgeFunctions: false }`). We don't use Edge Functions, and it caused a Deno error in `pnpm dev`. Production is not affected.

## Project structure

```
public/                # Static files served as-is with fixed names (favicons, app icons)
src/
├── assets/            # Logo, founder photo, authority logos
├── components/        # One component per section (Header, Hero, Services, Contact, Footer...)
│                      # + shared pieces (SectionTitle, WhatsAppButton, StickyCta)
├── data/              # Editable content (services, sectors, licenses, faq) + contact.ts
├── layouts/           # Layout.astro: base HTML wrapper for every page (Header, Footer, StickyCta)
├── pages/
│   ├── index.astro    # Homepage
│   └── api/
│       └── contact.ts # Server endpoint: validates the form and sends the email
├── scripts/           # Shared client scripts (copy.ts: any button with data-copy)
└── styles/            # global.css: design tokens, reset, utilities
astro.config.mjs       # Site URL, sitemap, Netlify adapter, env variables schema
.env                   # SMTP credentials (local only, never committed)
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

## Contact form

**Flow:** browser validation → `POST /api/contact` → server validation → email via Titan SMTP → success dialog.

- **Validation runs in two places:** in the browser (instant feedback) and on the server (bots can skip the browser). Keep both in sync when changing a rule.
- **Error messages** live in the `messages` object in `Contact.astro`. Edit wording there only.
- **Timing:** errors show when the visitor leaves a field, then update live while they fix it. On submit, all invalid fields turn red and focus moves to the first one.
- **Rules:**
  - Full name: letters only, at least two words
  - Company: at least two letters (numbers allowed)
  - Phone: starts with `05`, 10 digits (Arabic digits are converted automatically)
  - Email: optional, must include `@` and a domain
- **Spam:** hidden honeypot field (`website`). Bots fill it, the server silently drops the request.
- **Success:** native `<dialog>` (Esc, focus trap, and focus return work out of the box). Preview it without sending an email by running this in the browser console:
  `document.querySelector('#success-dialog').showModal()`
- **Analytics:** `generate_lead` fires only after a successful send.

## Sticky contact bar (mobile/tablet)

Fixed bottom bar with three buttons: form, WhatsApp, call. Hidden on desktop (≥1024px).

- **Hidden** while `#hero-ctas`, `#contact`, or the footer are on screen.
- **Shown** everywhere else.
- Missing targets are skipped, so it works on future pages without the hero.

## Footer

- `quickLinks` must use the same section ids as the header.
- Social icons come from `SOCIAL_LINKS` in `contact.ts`. Removing a URL hides its icon.
- Copyright year is set at build time and updates with each deploy.
- Site credit lives in `CREDIT` at the top of `Footer.astro`.

## Roadmap

- **V1:** Homepage (all sections), Google Analytics key events, Google Maps, WhatsApp
- **V2:** Individual service pages, team page
- **V3:** Clients page, feedback survey page, careers page

## Before launch checklist

### Content (needs the client)
- [ ] Confirm founder credentials wording (fellowship line)
- [ ] Decide on FAQ dialect ("ما لقيت جوابك؟" vs formal Arabic)
- [ ] Approve the site credit in the footer
- [ ] Final review of all copy
- [ ] Decide on an analytics/cookies notice (PDPL)

### Code
- [ ] Add LinkedIn URL to `CREDIT` in `Footer.astro`
- [ ] Remove any temporary spacer blocks from `index.astro`
- [ ] Replace the map embed with the exact Google Maps business location
- [ ] Upgrade Astro to the latest version and retest

### Testing
- [ ] Real iPhone and Android: full page, copy buttons, sticky bar, form
- [ ] Header at 1024px–1199px (mobile menu still shown there)
- [ ] Desktop: clicking a service card scrolls to the form with that service selected
- [ ] Sticky bar sits under the open mobile menu, not on top
- [ ] Sticky bar "نموذج تواصل": form top isn't hidden under the header
- [ ] Keyboard only: Tab through the page, menu, form, and success dialog

### Deploy
- [ ] Add `.env` variables in Netlify → Site configuration → Environment variables
- [ ] Live form test: email arrives in the inbox (not spam)
- [ ] SPF, DKIM, DMARC records set for `masteraccount.co`
- [ ] Connect the domain to Netlify without touching the email (MX) records
- [ ] Verify Google Analytics key events (form submit, WhatsApp click, phone click)
- [ ] Remove `<meta name="robots" content="noindex, nofollow">` from `Layout.astro`
- [ ] Test share preview after deploy (opengraph.xyz, LinkedIn Post Inspector, WhatsApp)
- [ ] GA: star `generate_lead`, `whatsapp_click`, `phone_click` as key events (Events → Recent events)