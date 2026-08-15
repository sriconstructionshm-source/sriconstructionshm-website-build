# Content to Replace Before Going Live

This site ships with professional-looking placeholder content so the structure and design can be reviewed immediately. Everything below should be reviewed and replaced with real information before launch.

## Branding

| Item | Where | Notes |
|---|---|---|
| Logo | `assets/images/placeholders/logo-mark.svg`, `favicon.svg` | Currently a text-based "SC" monogram. Replace the SVG file (keep the same filename to avoid updating every page) or swap in a raster logo and update the `<img src>` references in each page's header/footer. |
| Brand colors | `assets/css/base.css` (`:root { --sricon-color-navy: ...; }`) | Industrial navy/steel/safety-orange palette. Change the CSS custom property values to restyle the whole site at once. |
| Company name / tagline | Every page's `<header>` (`Sri Constructions`, `Hydro · Mechanical · PSP`) | Currently duplicated per page — a simple find-and-replace across all `.html` files works. |

## Contact details

Appears in the footer of **every page** and on `contact.html`:

- Phone number (`tel:+910000000000` placeholder)
- Email address (`info@sriconstructions.example` placeholder)
- Office address ("Project Site Office, Hydro Corridor, India")
- Working hours (`contact.html` only)

## Page copy

Marked inline with `<!-- REPLACE: ... -->` comments in the HTML:

- `about.html` — company history/founding story, leadership names/titles/photos
- `services/hydro-mechanical.html`, `services/psp.html`, `services/consulting.html` — scope-of-work bullet lists (currently generic; add real capacity/spec ranges)

## Projects

`data/projects.json` currently contains 7 **sample** projects across all three categories, used to demonstrate the listing/filter/detail pages. Replace them with real project entries (see README "Adding / editing projects" section) before launch — or at minimum confirm they're acceptable as illustrative examples if kept temporarily.

## Testimonials & clients

- `index.html` — three placeholder testimonial quotes (search for `testimonial-slide`) attributed to generic titles/organizations. Replace with real client quotes (with permission).
- `index.html` — four "Client Logo" placeholder badges (search for `client-badge`). Replace with real client logo images once available, or remove the section if not yet ready to display client names.

## Images

- `assets/images/placeholders/hero-industrial.svg` — homepage hero illustration
- `assets/images/placeholders/project-placeholder-1.svg` through `-4.svg` — used as fallback project card/detail images
- `assets/images/placeholders/icon-*.svg` — service icons (hydro-mechanical, PSP, consulting) and contact icons (phone, email, location, clock)

All are simple flat-design SVGs. Replace with real project photography and a professional icon set as they become available — file paths can stay the same if you keep the same filenames, or update the `image` field in `data/projects.json` and the `<img src>` references in the HTML.

## Contact form

`assets/js/contact-form.js` currently uses a `mailto:` fallback (`FORM_ENDPOINT = ""`). Set up a real form backend (Formspree or similar) before launch — see the README "Contact form" section for exact steps.
