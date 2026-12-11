# Dresberg Global Limited — Website Redesign

A complete redesign of [dresberg-global-website](https://github.com/laoluafolami/dresberg-global-website)
with a cinematic dark theme, a real-time 3D globe hero (Three.js), and Framer Motion
animations throughout — scroll reveals, 3D tilt cards, animated counters, magnetic
filter pills, layout-animated galleries and word-by-word headline reveals.

## Pages (all original links preserved)

| Route | Page |
| --- | --- |
| `/` | Home — 3D globe hero, services, stats, values, featured insights, CTA |
| `/about` | About — story, mission/vision, divisions, values |
| `/services` | Services — all 7 divisions with availability filters & deep-link anchors (`#travel`, `#ecommerce`, …) |
| `/blog` | Blog — searchable, category-filterable insights |
| `/blog/:slug` | Article pages with share & related reading |
| `/careers` | Careers — department filters, expandable roles, application form |
| `/contact` | Contact — working form (validation + success state), office hours, socials, map |
| `/privacy` `/terms` `/cookies` | Legal pages |
| `*` | Custom 404 |

External links kept from the original site: Selar consultation
(`https://selar.com/776j679167`, ₦15,000), WhatsApp `+234 707 899 8979`,
`info@dresbergglobal.com`, phone, and all seven social profiles (Facebook, X,
LinkedIn, Instagram, TikTok, YouTube, WhatsApp).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Deploy

`netlify.toml` is included (build command `npm run build`, publish `dist`),
and `public/_redirects` provides the SPA fallback. Works on Netlify, Vercel or any static host.

## Stack

React 18 · Vite · TypeScript · Tailwind CSS · Framer Motion · Three.js · Lucide icons · react-router-dom
