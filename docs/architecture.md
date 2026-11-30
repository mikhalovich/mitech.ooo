# Architecture & Project Map

## Directory Structure

- `app.vue` — Root app wrapper and global `useHead` configuration
- `layouts/default.vue` — Default page layout (`Header`, `<slot />`, `Footer`)
- `pages/` — Nuxt file-based routes
- `components/` — Shared UI components and forms
- `assets/css/` — `tailwind.css` (design token CSS vars), `checkbox.css`, `swiper.css`
- `plugins/gsap.client.ts` — Client-only GSAP + ScrollTrigger plugin (`$gsap`, `$ScrollTrigger`)
- `server/middleware/redirect.js` — 301 redirect removing trailing slashes (except `/`)
- `customtypes/` & `prismicio-types.d.ts` — Prismic `Post` schema and generated types
- `public/` — Static assets (`favicon.ico`, `images/`, client/partner logos, `lorem.pdf`)

## Routes (`pages/`)

| Route | File | Notes |
| --- | --- | --- |
| `/` | `pages/index.vue` | Main landing page; GSAP ScrollTrigger animations (`data-anim` attributes), Swiper carousels, FAQ, `ContactForm` |
| `/about` | `pages/about.vue` | Company overview |
| `/prices` | `pages/prices.vue` | Pricing & tariffs |
| `/contacts` | `pages/contacts.vue` | Contact details and `ContactForm` |
| `/services` | `pages/services/index.vue` | Services overview |
| `/services/transportation` | `pages/services/transportation.vue` | Transportation service page |
| `/services/freight-forwarding` | `pages/services/freight-forwarding.vue` | Freight forwarding service page |
| `/services/software-development` | `pages/services/software-development.vue` | Software development service page |
| `/blog` | `pages/blog/index.vue` | Prismic blog listing with pagination |
| `/blog/[id]` | `pages/blog/[id].vue` | Prismic blog post detail (`uid` lookup) |

## Components (`components/`)

- `Header.vue` — Site navigation header
- `Footer.vue` — Site footer
- `ContactForm.vue` — Lead/contact form with `@vuelidate/core`, `vue-recaptcha` (`useChallengeV3('contact_form_submit')`), and `Alert.vue`. Accepts `idPrefix` prop (default `'contact-form'`) when multiple forms exist on a page.
- `Alert.vue` — Form submission feedback alert
- `LearnMoreButton.vue` — Reusable CTA button
- `AppearingLinks.vue` — Animated/interactive links block
- `BlogPost.vue` — Blog post card for `/blog`
- `AnotherPostCard.vue` — Related/another post card for `/blog/[id]`
- `Pagination.vue` & `PaginationButton.vue` — Blog pagination controls

## External Integrations (`nuxt.config.ts`)

- **Hosting:** Netlify (login via GitHub account `mikhalovich`)
- **Prismic:** endpoint `mitech1` (`@nuxtjs/prismic`)
- **GTM:** `GTM-M62Z5K4M` (`@zadigetvoltaire/nuxt-gtm`)
- **reCAPTCHA:** v2 & v3 site keys in `runtimeConfig.public.recaptcha`
- **Robots:** `@nuxtjs/robots` (`Disallow: /assets/svg/arrow.svg`)
