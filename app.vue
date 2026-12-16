<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>
import { useRecaptchaProvider } from 'vue-recaptcha';

useRecaptchaProvider();

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness'],
  '@id': 'https://mitech.ooo/#organization',
  name: 'MiTech',
  legalName: 'ООО «ЭмАйТех»',
  taxID: '591037980',
  url: 'https://mitech.ooo/',
  logo: 'https://mitech.ooo/og-image.jpg',
  image: 'https://mitech.ooo/og-image.jpg',
  description:
    'Транспортно-экспедиционная компания из Гродно: рефрижераторные грузоперевозки и экспедирование между Беларусью и Россией.',
  foundingDate: '2012',
  telephone: '+375297827334',
  email: 'contact@mitech.ooo',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'ул. Гаспадарчая, 23/4-1, оф. 205',
    addressLocality: 'Гродно',
    postalCode: '230005',
    addressCountry: 'BY'
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '20:00'
    }
  ],
  areaServed: [
    { '@type': 'Country', name: 'Беларусь' },
    { '@type': 'Country', name: 'Россия' }
  ],
  sameAs: [
    'https://yandex.by/maps/org/mitech_/100614216891/',
    'https://t.me/+375297827334',
    'https://wa.me/375297827334'
  ]
};

useHead({
  title: 'MiTech',
  htmlAttrs: { lang: 'ru' },
  meta: [
    { property: 'og:site_name', content: 'MiTech' },
    { property: 'og:locale', content: 'ru_RU' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'google-site-verification', content: 'a0_Z6alQ3eFmrUyx_DhTcxX2UOrrdtEsbfvQ-jXKKnE' },
    { name: 'yandex-verification', content: 'f5491f05b32e59f1' }
  ],
  script: [
    {
      key: 'org-json-ld',
      type: 'application/ld+json',
      innerHTML: JSON.stringify(organizationSchema)
    }
  ]
});
</script>

<style>
.loader {
  width: 98px;
  height: 98px;
  margin: 0 auto;
  border-radius: 50%;
  position: relative;
  animation: rotate 1s linear infinite
}
.loader::before , .loader::after {
  content: "";
  box-sizing: border-box;
  position: absolute;
  inset: 0px;
  border-radius: 50%;
  border: 5px solid #3e7ec5;
  animation: prixClipFix 2s linear infinite ;
}
.loader::after{
  transform: rotate3d(90, 90, 0, 180deg );
  border-color: #fee500;
}

@keyframes rotate {
  0%   {transform: rotate(0deg)}
  100%   {transform: rotate(360deg)}
}

@keyframes prixClipFix {
  0%   {clip-path:polygon(50% 50%,0 0,0 0,0 0,0 0,0 0)}
  50%  {clip-path:polygon(50% 50%,0 0,100% 0,100% 0,100% 0,100% 0)}
  75%, 100%  {clip-path:polygon(50% 50%,0 0,100% 0,100% 100%,100% 100%,100% 100%)}
}
</style>
