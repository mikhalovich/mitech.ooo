# AGENTS.md

Project instructions and context for AI coding agents working in `mitech-web-stie`.

## Tech Stack

- **Framework:** Nuxt 3 (`^3.7.4`), Vue 3 (`<script setup>`), Vite
- **Styling:** Tailwind CSS (`@nuxtjs/tailwindcss`) with CSS-variable design tokens in `assets/css/tailwind.css` and `tailwind.config.js`
- **Animations:** GSAP (`gsap` + `ScrollTrigger`) registered via `plugins/gsap.client.ts` (`$gsap`, `$ScrollTrigger`)
- **CMS:** Prismic (`@nuxtjs/prismic`, endpoint `mitech1`) — used **only** for blog posts (`Post` custom type: `uid`, `img`, `title`, `date`, `content`). All other site content is local in Vue components.
- **Forms & Validation:** `@vuelidate/core`, `@vuelidate/validators`, `vue-recaptcha` (`useChallengeV3`)
- **Sliders:** `nuxt-swiper` (custom styles in `assets/css/swiper.css`)
- **Analytics & SEO:** `@zadigetvoltaire/nuxt-gtm`, `@nuxtjs/robots`, `useHead`

## Verification Commands

- **Do NOT run `npm run build` automatically after code changes** — the user typically has `npm run dev` running, and `nuxt build` overwrites `.nuxt/`, breaking the live dev server with 500 errors. Run `npm run build` only when explicitly requested by the user.
- `npm run dev` — local dev server (`http://localhost:3000`)

## Strict Rules

1. **Prismic Blog Contract:** On `pages/blog/index.vue` and `pages/blog/[id].vue`, preserve `usePrismic()` queries and field bindings (`uid`, `img`, `title`, `date`, `content`). Do not modify `customtypes/` or `slicemachine.config.json` unless explicitly asked.
2. **Logic, Analytics & SEO Preservation:** Do not remove or alter form validation (`v$`), reCAPTCHA v3 execution (`ContactForm.vue`), GTM tracking, Swiper configs, `useHead` meta tags, or `server/middleware/redirect.js` (trailing-slash 301 redirect).
3. **Styling & Tokens:** Use Tailwind utility classes and design tokens from `tailwind.config.js` / `assets/css/tailwind.css`. Avoid arbitrary values (e.g. `mt-[37px]`, `text-[#123456]`) unless no token exists.
4. **GSAP Animations:** Use `$gsap` and `$ScrollTrigger` from `useNuxtApp()` inside `onMounted` with `$gsap.context(..., rootRef)` and clean up in `onBeforeUnmount`. Always respect `prefers-reduced-motion` via `$gsap.matchMedia()` (see `pages/index.vue`).
5. **Scope:** Only modify the files/sections requested. Reuse existing components in `components/` instead of duplicating UI.

## Design System Tokens (Tailwind)

- **Fonts:** `font-primary` / `font-sans` (`Open Sans`, default), `font-logo` (`Baumans` — MITech logo only).
- **Breakpoints:** `mobile` (`440px`), `tablet` (`768px`), `max-tablet` (`max: 768px`), `laptop` (`1024px`), `desktop` (`1280px`).
- **Containers:** `max-w-container` (`1312px`), `max-w-container-service` (`1158px`), `max-w-container-blog` (`1044px`), `max-w-container-narrow` (`960px`).
- **Radii:** `rounded-input` (`8px`), `rounded-card` (`16px`), `rounded-card-lg` (`20px`), `rounded-card-xl` (`24px`).
- **Colors (CSS variables in `assets/css/tailwind.css`):**
  - **Backgrounds / Surfaces:** `bg-bg-main` (`#FFFFFF`), `bg-bg-subtle` (`#FCFCFC`), `bg-surface-cream` (`#FEF6DB`), `bg-surface-blue` (`#F2F5FB`), `bg-surface-blue-alt` (`#E8F0FE`), `bg-surface-green` (`#C7E7D0`), `bg-surface-beige` (`#F4F2E9`).
  - **Text:** `text-content-main` (`#202124`), `text-content-muted` (`#5F6368`), `text-content-light` (`#969696`), `text-content-blog` (`#2C373F`).
  - **Brand & Accents:** `bg-primary` / `hover:bg-primary-hover` (`#FFBB00` / `#ECAD00`), `bg-amber` (`#FBB406`), `bg-yellow-soft` (`#FFE795`), `bg-accent-blue` (`#1967D2`), `bg-accent-green` (`#177531`).
  - **Borders & Errors:** `border-border` (`#DADCE0`), `border-border-light` (`#EBEBEB`), `text-error` / `border-error` (`#E31111`), `text-error-dark` (`#AD0000`).

## Detailed Reference

- See `docs/architecture.md` for the full route map, component catalog, and asset layout.
- If working from a `.fig` export, use the project skill `.agents/skills/figma-to-ui/SKILL.md`.
- For SEO audits, copywriting, and meta tag updates, follow `.agents/rules/seo-copywriting.md`.
