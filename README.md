# Bot Avishkaar — Website

React + TypeScript + Vite + Tailwind. SEO-ready (meta tags, OG/Twitter, sitemap, robots.txt),
component-driven, and content is data-file editable — no code changes needed for routine updates.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # production build → dist/
```

## Add a new kit / product

Edit **`src/data/products.ts`** only. Copy an existing object, change the fields, save.
Drop the product photo in **`public/products/`** and point `image` at it (e.g. `/products/my-kit.png`).
The kit automatically appears on the homepage (if `featured: true`) and on `/kits`.

## Edit site text

- Nav links, stats, features, process steps, testimonials → **`src/lib/constants.ts`**
- Site name/tagline/email → `SITE` object in the same file

## Folder structure

```
src/
  components/
    layout/     Header, Footer, SEO (per-page meta tags)
    sections/    Hero, Features, ProductGrid, HowItWorks, Testimonials, CTA
    ui/          Button, ProductCard, SectionHeading — reusable primitives
  data/          products.ts — your editable content
  types/         Product type
  pages/         Home, Kits, About, Contact — one route each
  lib/           constants.ts — site-wide config/copy
```

## SEO

- `index.html` and `SEO.tsx` set title/description/canonical/OG/Twitter tags per page.
- Update `public/sitemap.xml` and the canonical `SITE.url` in `constants.ts` once the
  real domain is live.
- Replace `public/logo.png` with a clean export of the logo for favicon/OG image use.

## Brand tokens (from the logo)

| Token | Hex | Use |
|---|---|---|
| `circuit` | `#2E86DE` | Primary — robot half |
| `neural` | `#F7941D` | Secondary — brain half |
| `ink` | `#0B1220` | Dark backgrounds/text |
| `spark` | `#FFD166` | Accent glow, highlights |

Fonts: **Space Grotesk** (headings), **Inter** (body), **JetBrains Mono** (labels/specs).
