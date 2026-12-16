// https://nuxt.com/docs/api/configuration/nuxt-config
import { defineNuxtConfig } from "nuxt/config";

export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ["~/assets/css/tailwind.css"],

  modules: [
    "@nuxtjs/tailwindcss",
    "nuxt-swiper",
    "@zadigetvoltaire/nuxt-gtm",
    "@nuxtjs/robots",
    "vue-recaptcha/nuxt",
    "@nuxtjs/prismic"
  ],

  runtimeConfig: {
    public: {
      siteUrl: 'https://mitech.ooo',
      gtm: {
        id: 'GTM-M62Z5K4M',
        enabled: false,
      },
      robots: {
        UserAgent: '*',
        Disallow: '/privacy-policy.docx',
        Sitemap: 'https://mitech.ooo/sitemap.xml'
      },
      recaptcha: {
        v2SiteKey: '6LfTr1gpAAAAAFkdO2iq5hzwjjlBez9UtwLR1CM5',
        v3SiteKey: '6Lcdix8pAAAAAGtU7J-k9JnnWyYg-plgJBrK4Sk7',
      }
    }
  },

  prismic: {
    endpoint: "mitech1"
  },

  routeRules: {
    '/about': { redirect: { to: '/', statusCode: 301 } }
  }
});