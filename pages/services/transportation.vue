<template>
  <div class="w-full overflow-x-hidden font-primary text-content-main">
    <div class="max-w-container mx-auto tablet:px-8 desktop:px-4">
      <!-- Hero -->
      <section>
        <div
          class="relative flex flex-col justify-center overflow-hidden rounded-b-card-lg p-5 tablet:px-8 tablet:py-10 desktop:py-10 desktop:pl-20 desktop:pr-60 text-bg-main"
        >
          <picture>
            <source
              media="(min-width: 1280px)"
              srcset="/images/services/transportation-hero.jpg"
            />
            <img
              src="/images/services/transportation-hero-mobile.jpg"
              alt="Грузовой автомобиль на трассе"
              class="absolute inset-0 h-full w-full bg-content-main object-cover object-center"
            />
          </picture>
          <div
            class="absolute inset-0 bg-gradient-to-l from-transparent to-black/70"
            aria-hidden="true"
          />

          <div
            class="relative flex flex-col items-start gap-8 tablet:gap-10 desktop:max-w-[697px]"
          >
            <div class="flex flex-col gap-8 w-full">
              <nav aria-label="Хлебные крошки">
                <ol
                  class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-[1.4] tracking-[0.01em]"
                >
                  <li class="flex items-center gap-1 desktop:text-base desktop:leading-[1.4]">
                    <NuxtLink to="/" class="hover:underline">Главная</NuxtLink>
                    <img
                      src="/images/icons/arrow-right-16.svg"
                      alt=""
                      width="16"
                      height="16"
                      aria-hidden="true"
                    />
                  </li>
                  <li class="flex items-center gap-1 desktop:text-base desktop:leading-[1.4]">
                    <NuxtLink to="/services" class="hover:underline">Услуги</NuxtLink>
                    <img
                      src="/images/icons/arrow-right-16.svg"
                      alt=""
                      width="16"
                      height="16"
                      aria-hidden="true"
                    />
                  </li>
                  <li aria-current="page" class="desktop:leading-none desktop:tracking-normal">
                    Грузоперевозки Беларусь — Россия
                  </li>
                </ol>
              </nav>

              <div class="flex flex-col gap-3">
                <h1
                  class="text-xl leading-[1.1] tablet:text-[32px] tablet:leading-[1.1] desktop:text-[40px] desktop:leading-[1.17] font-bold"
                >
                  Рефрижераторные грузоперевозки Беларусь — Россия
                </h1>
                <p
                  class="text-sm leading-[1.4] tracking-[0.01em] tablet:text-base tablet:leading-[1.4] desktop:text-lg desktop:leading-[1.4] desktop:tracking-normal font-normal text-bg-main/85"
                >
                  Охлажденная и замороженная молочная продукция в 20-тонных
                  рефрижераторах. Доставка в Москву и Санкт-Петербург за
                  1,5–2 суток.
                </p>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-4">
              <NuxtLink
                to="/prices"
                class="inline-flex items-center justify-center rounded-input bg-primary hover:bg-primary-hover px-6 py-3 text-base leading-snug font-bold text-content-main transition-colors"
              >
                Рассчитать стоимость
              </NuxtLink>
              <a
                href="#contact-form"
                class="inline-flex items-center justify-center rounded-input border border-bg-main/60 px-6 py-3 text-base leading-snug font-bold text-bg-main transition-colors hover:bg-bg-main/10"
              >
                Оставить заявку
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Content -->
      <section
        class="px-5 pt-5 pb-10 tablet:px-8 tablet:py-5 desktop:px-20 desktop:py-10"
      >
        <div
          class="rounded-card bg-surface-cream/50 px-5 py-4 tablet:px-10 tablet:py-8 desktop:px-[52px] desktop:py-10 text-sm leading-[1.4]"
        >
          <div class="flex flex-col gap-6">
            <div
              v-for="item in advantages"
              :key="item.title"
              class="flex flex-col gap-5"
            >
              <h2
                class="text-base tablet:text-lg desktop:text-xl leading-[1.3] tracking-[0.01em] font-bold"
              >
                {{ item.title }}
              </h2>
              <p>
                {{ item.text }}
                <NuxtLink
                  v-if="item.link"
                  :to="item.link.to"
                  class="underline font-bold"
                >
                  {{ item.link.label }}
                </NuxtLink>
              </p>
              <DeliveryTimes v-if="item.hasTable" />
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- Form -->
    <div
      id="contact-form"
      class="max-w-container mx-auto tablet:px-8 tablet:py-10 desktop:px-4"
    >
      <ContactForm id-prefix="transportation-form" />
    </div>
  </div>
</template>

<script setup>
const advantages = [
  {
    title: 'Направления и сроки доставки',
    text: 'Перевозим грузы между Беларусью и Россией в обе стороны.',
    hasTable: true
  },
  {
    title: 'Рефрижераторы для температурных грузов',
    text: 'Собственный парк — 6 стандартных 20-тонных рефрижераторов. Машины оснащены GPS-трекерами и системой контроля температуры в пути: они поддерживают заданный температурный режим на всем маршруте, поэтому основная часть наших перевозок — охлажденная и замороженная молочная продукция.'
  },
  {
    title: 'Партнерская сеть перевозчиков',
    text: 'Когда собственных машин недостаточно, подключаем проверенных перевозчиков: в нашей сети более 20 компаний. Это позволяет принимать заявки на регулярные и срочные рейсы.'
  },
  {
    title: 'Что входит в перевозку',
    text: 'Подача машины на загрузку, транспортировка, выгрузка у получателя, оформление CMR и сопроводительных документов. Таможенное оформление организуем через партнеров — оно включено в стоимость.'
  },
  {
    title: 'Безопасность груза',
    text: 'Ответственность перевозчика застрахована по Конвенции CMR. По запросу организуем охрану груза силами Департамента охраны МВД Республики Беларусь.'
  },
  {
    title: 'Стоимость и оплата',
    text: 'Стоимость зависит от маршрута, веса и объема, температурного режима и дополнительных услуг. Работаем в удобной вам валюте, без НДС, по предоплате или с отсрочкой.',
    link: { to: '/prices', label: 'Рассчитать стоимость' }
  },
  {
    title: 'Объемы',
    text: 'С 2012 года на рынке. Сегодня — около 40 рейсов и 500 тонн грузов в месяц.'
  }
];

useSeo({
  title: 'Рефрижераторные перевозки Беларусь — Россия | MiTech',
  description:
    'Рефрижераторные перевозки из Беларуси в Москву, Санкт-Петербург и Воронеж и обратно: 20-тонные машины, срок от 1,5 суток, CMR-страхование. Запросите расчет.',
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Рефрижераторные грузоперевозки Беларусь — Россия',
      serviceType: 'Рефрижераторные автомобильные грузоперевозки',
      provider: { '@id': 'https://mitech.ooo/#organization' },
      areaServed: [
        { '@type': 'Country', name: 'Беларусь' },
        { '@type': 'Country', name: 'Россия' }
      ],
      url: 'https://mitech.ooo/services/transportation'
    },
    breadcrumbJsonLd([
      { name: 'Главная', path: '/' },
      { name: 'Услуги', path: '/services' },
      { name: 'Грузоперевозки Беларусь — Россия', path: '/services/transportation' }
    ])
  ]
});
</script>
