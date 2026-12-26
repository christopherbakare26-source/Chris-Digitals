# Chris Digitals — Portfolio Website

Portfolio website for **Christopher Bakare** — WordPress Developer & Website Designer (Chris Digitals), Akure, Ondo State, Nigeria.

A static, five-page site built with hand-written HTML, CSS and vanilla JavaScript. No build step, no framework, no dependencies to install — open `index.html` and it runs.

## Pages

| File | Page |
|---|---|
| `index.html` | Home — hero, services preview, featured work carousel, why-work-with-me, testimonial, FAQ, CTA |
| `about.html` | About — story, full technical skills, timeline |
| `services.html` | Services — all services in detail |
| `work.html` | Work — 16 projects: 5 real client projects first, then 1 service project, then 10 design concept mockups |
| `contact.html` | Contact — enquiry form and booking panel |

## Work page — 16 projects

The Work page (and the homepage carousel) is ordered so real client work comes first:

**Real Client Work (5)**

1. Alevon Green
2. English Rose Language Centre
3. All Things Restored
4. Attic Zipper
5. RVA Construction Services

**Service Project (1)**

6. Website Quick Fix, Landing Page & Local SEO

**Design Concept mockups (10)**

7. SnapShop
8. LuxeFind
9. FreshMart
10. TrendyCart
11. BazaarHub
12. Marketly
13. ShopSphere
14. MetroMove
15. EcoRide
16. TurboRide

Each project card carries a label — `Real Client Work`, `Service Project` or `Design Concept` — so visitors can tell real client work from concept mockups at a glance.

## Structure

```
.
├── index.html
├── about.html
├── services.html
├── work.html
├── contact.html
├── robots.txt
├── sitemap.xml
├── SETUP-GUIDE.md
└── assets/
    ├── css/
    │   ├── styles.css        # all styling, design tokens at the top
    │   ├── motion.css        # scroll/reveal motion
    │   └── chatbot.css       # chatbot widget styling
    ├── js/
    │   ├── app.js            # nav, reveals, form handling, config flags
    │   ├── config.js         # public runtime config (form key, Calendly URL)
    │   ├── motion.js         # scroll/reveal behaviour
    │   └── chatbot.js        # on-site chatbot (portfolio, services, contact answers)
    └── images/
        ├── logo-header.png / logo-header-light.png
        ├── logo-footer.png / logo-footer-light.png
        ├── chris-digitals-logo.png  # original full-resolution source
        ├── christopher-bakare.png   # portrait
        ├── project-alevongreen.jpg
        ├── project-english-rose.jpg
        ├── project-all-things-restored.jpg
        ├── project-attic-zipper.jpg
        ├── project-attic-zipper-mobile.jpg
        ├── project-rva.jpg
        ├── project-quick-fix.jpg
        └── project-<concept>.jpg    # 10 design concept mockups
```

## Running locally

Any static server works:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly from the filesystem also works.

## Deploying

The site is fully static — upload the whole folder to Netlify, Vercel, Cloudflare Pages, GitHub Pages, or any cPanel/static host. `index.html` is the entry point.

To publish with GitHub Pages: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / root**.

## Configuration

Public runtime values live in `assets/js/config.js`:

- `FORM_ENDPOINT` / `FORM_ACCESS_KEY` — Web3Forms endpoint and access key for the contact form. The form submits directly from the page and shows a success message only on confirmed delivery.
- `OWNER_EMAIL` — where enquiries are delivered (also used in error messages).
- `CALENDLY_URL` / `CALENDLY_BRAND` — the public Calendly booking page used by the popup and inline embed.

`assets/js/app.js` also carries `FORM_ENDPOINT` / `FORM_ACCESS_KEY` defaults; the values in `config.js` are the live ones.

## Editing

- **Colours, type, spacing** — CSS custom properties at the top of `assets/css/styles.css`.
- **Copy** — edit the HTML directly; each page has commented section markers (`<!-- ============ HERO ============ -->`).
- **Images** — replace files in `assets/images/` keeping the same filenames.
- **New project** — copy a project `<article>` block in `work.html` and update the image, title, description, tags and links.
- **Chatbot answers** — edit the answer set in `assets/js/chatbot.js`.

## Canonical domain

Page metadata and `sitemap.xml` reference `https://chrisdigitals.com`. If the site lives at a different domain, find and replace that string across the HTML files, `sitemap.xml` and `robots.txt`.

## Notes

- Contact form, booking panel and email delivery need live credentials before launch — see Configuration above.
- Project links point to the real live client sites.
- Built to be responsive from 320px up, keyboard accessible, and respectful of `prefers-reduced-motion`.

---

© 2026 Chris Digitals. All rights reserved.
