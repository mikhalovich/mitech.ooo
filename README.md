# MITech Website (`mitech-web-stie`)

Corporate website for MITech built with **Nuxt 3**, **Tailwind CSS**, **GSAP**, and **Prismic** (blog).

## Requirements

- Node.js 22+ (pinned to `22` in `.nvmrc` for Netlify builds)
- `npm` (lockfile: `package-lock.json`)

## Setup & Development

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:3000`.

## Scripts

- `npm run dev` — Start local development server
- `npm run build` — Build application for production
- `npm run generate` — Generate static site output
- `npm run preview` — Preview production build locally
- `npm run slicemachine` — Launch Prismic Slice Machine UI

## Project Structure

- `pages/` — File-based routes (`/`, `/about`, `/prices`, `/contacts`, `/services/*`, `/blog/*`)
- `components/` — Reusable UI components (`Header`, `Footer`, `ContactForm`, blog & pagination components)
- `layouts/` — Page layouts (`default.vue`)
- `assets/css/` — Tailwind entry (`tailwind.css`) and CSS-variable design tokens
- `plugins/` — Client plugins (`gsap.client.ts`)
- `server/middleware/` — Nitro server middleware (`redirect.js` for trailing-slash 301 redirects)
- `customtypes/` — Prismic custom type schemas (`Post` for blog)
- `public/` — Static files and images

## Deployment & Hosting

- **Hosting:** Netlify
- **Account access:** Sign in to Netlify via GitHub account `mikhalovich`

## Documentation for AI Agents

- [AGENTS.md](./AGENTS.md) — Rules, tech stack, design system tokens, and verification commands
- [docs/architecture.md](./docs/architecture.md) — Route map, component catalog, and external integrations
