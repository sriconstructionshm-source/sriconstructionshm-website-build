# Sri Constructions Website

A static HTML/CSS/JS website for **Sri Constructions** — Hydro-Mechanical works, Penstock/PSP (Pipe Support Package) works, and Engineering Consulting services.

No build step, no framework, no backend required. Pages are plain HTML; the project listing is data-driven from a single JSON file; the contact form works out of the box via a `mailto:` fallback and can be upgraded to a real form backend with a one-line change.

## Project structure

```
index.html                    Home
about.html                    About
contact.html                  Contact (form)
services/
  index.html                  Services overview
  hydro-mechanical.html       Hydro-Mechanical Works detail
  psp.html                    Penstock / PSP Works detail
  consulting.html             Consulting Services detail
projects/
  index.html                  Projects listing (category filter)
  project.html                Single project detail (?id=...)
data/
  projects.json                Editable project entries — add/edit projects here
assets/
  css/                        base.css, layout.css, components.css, responsive.css
  js/                         main.js, projects.js, contact-form.js, testimonial-slider.js
  images/placeholders/        placeholder logo, icons, illustrations — replace with real assets
Staticfile, manifest.yml       SAP BTP / Cloud Foundry static deployment config
```

## Local preview

No install required — any static file server works:

```bash
npx serve .
# or
python3 -m http.server 8000
```

Then open `http://localhost:8000/index.html`.

Because pages link with root-relative paths (`/assets/...`, `/projects/index.html`, etc.), always serve from the **repository root** — opening the HTML files directly via `file://` will break navigation and the `fetch()` calls that load `data/projects.json`.

## Adding / editing projects

Projects are not hardcoded in HTML — they're read from [`data/projects.json`](data/projects.json) by `assets/js/projects.js` and rendered on the Home page (featured), the relevant Services page (related projects), and the Projects listing/detail pages.

To add a project, add a new object to the JSON array:

```json
{
  "id": "unique-slug-no-spaces",
  "title": "Project Title",
  "category": "hydro-mechanical",   // one of: hydro-mechanical, psp, consulting
  "categoryLabel": "Hydro-Mechanical",
  "client": "Client Name",
  "location": "City, State",
  "year": "2024",
  "image": "/assets/images/placeholders/project-placeholder-1.svg",
  "excerpt": "One or two sentence summary shown on cards.",
  "description": "Longer paragraph shown on the project detail page."
}
```

`id` must be unique — it's used in the URL: `/projects/project.html?id=unique-slug-no-spaces`. `image` can point to a real photo once you have one (any path under `assets/images/`).

## Replacing placeholder content & branding

This site ships with placeholder copy, a placeholder logo, and SVG illustrations so it looks complete out of the box. See **[docs/content-to-replace.md](docs/content-to-replace.md)** for the full checklist of what to swap in before going live.

Brand colors live as CSS custom properties at the top of `assets/css/base.css` (`:root { --sricon-color-navy: ...; }`) — change them there to restyle the whole site.

## Contact form

The form on `contact.html` is handled by `assets/js/contact-form.js`. By default (`FORM_ENDPOINT = ""`), submitting it opens the visitor's email client via a `mailto:` link pre-filled with their message — so it works immediately with zero setup, but requires the visitor to have a mail client configured and to actually hit "send" themselves.

**Recommended for production:** create a free [Formspree](https://formspree.io) account (or similar form-backend service), get your form endpoint URL, and set it in `assets/js/contact-form.js`:

```js
var FORM_ENDPOINT = "https://formspree.io/f/xxxxxxxx";
```

Once set, submissions are sent via `fetch()` directly to that service and emailed to you — no page reload, with success/error messages shown inline.

A honeypot field (`_gotcha`) is included for basic spam mitigation and is compatible with Formspree's own honeypot convention.

## Deploying to SAP BTP (Cloud Foundry trial)

This site is a **pure static site** — no server code — so it deploys to SAP BTP's Cloud Foundry environment using the `staticfile_buildpack`, with `Staticfile` (buildpack marker) and `manifest.yml` (app config) already included at the repo root.

1. Install the Cloud Foundry CLI: https://docs.cloudfoundry.org/cf-cli/install-go-cli.html
2. Log in to your BTP trial's Cloud Foundry environment:
   ```bash
   cf login -a <your-api-endpoint> --sso
   ```
   (Find your API endpoint and org/space in the BTP Cockpit under your Cloud Foundry subaccount.)
3. From the repo root, push the app:
   ```bash
   cf push
   ```
   This reads `manifest.yml`, which names the app `sri-constructions-website`, uses `staticfile_buildpack`, and pushes the current directory.
4. Once deployed, `cf apps` will show the assigned route (e.g. `sri-constructions-website.cfapps.<region>.hana.ondemand.com`) — that's your live URL.

If you'd rather deploy elsewhere first (Netlify, Vercel, GitHub Pages, any static host), that works too — just upload/point the host at the repository root; there's no BTP-specific code baked into the pages themselves.

### If you outgrow static hosting

If you later need real server-side logic — e.g. actually sending contact-form emails yourself instead of relying on a mail client or a third-party form service, or a database-backed admin panel for projects instead of hand-editing `projects.json` — the natural next step is a small **Node.js/Express** app deployed as its own Cloud Foundry app on BTP (`nodejs_buildpack`), exposing an API (e.g. `POST /api/contact`, `GET /api/projects`) that this front end can call instead of the static JSON file / mailto fallback. That would be a separate, additive project — this static site does not need to change its structure to support it later; only the `FORM_ENDPOINT` constant and the `projects.js` fetch URL would need to point at the new API.

## Known limitations

- The `mailto:` contact-form fallback depends on the visitor having a configured email client; set up a form backend (see above) before relying on the contact form for real leads.
- All content, branding, and project entries are placeholders — see `docs/content-to-replace.md`.
- No automated test suite; verification was done manually via a local static server and a headless-browser pass across mobile/tablet/desktop breakpoints, checking for console errors, layout overflow, and broken links.
