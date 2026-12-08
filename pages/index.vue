<template>
  <main
    ref="rootRef"
    class="w-full overflow-x-clip font-primary text-content-main"
  >
    <!-- Hero -->
    <section
      data-anim="hero"
      class="max-w-container mx-auto px-5 tablet:px-8 desktop:px-4 py-5 tablet:py-10 text-center"
    >
      <h1
        class="max-w-container-narrow mx-auto text-2xl tablet:text-[44px] desktop:text-[56px] leading-[1.1] font-bold mb-2 tablet:mb-5"
      >
        <span class="block overflow-hidden pb-1">
          <span
            data-anim="hero-line"
            class="inline-block will-change-transform"
          >
            Грузоперевозки
          </span>
        </span>
        <span class="block overflow-hidden pb-1">
          <span
            data-anim="hero-line"
            class="inline-block will-change-transform"
          >
            Беларусь — Россия
          </span>
        </span>
      </h1>
      <p
        data-anim="hero-sub"
        class="text-base tablet:text-xl desktop:text-2xl leading-[1.3] tablet:leading-[1.1] font-normal text-black mb-4 tablet:mb-8 will-change-transform"
      >
        Рефрижераторные перевозки молочной и замороженной продукции с 2012 года
      </p>

      <div
        class="max-w-container-narrow mx-auto flex flex-col tablet:flex-row tablet:items-center gap-3 tablet:gap-5 desktop:gap-12 text-left"
      >
        <img
          data-anim="hero-media"
          :src="heroDriver"
          alt="Водитель у грузового автомобиля перед рейсом"
          class="w-[300px] h-[180px] max-w-full tablet:w-[385px] tablet:h-[385px] desktop:w-[450px] desktop:h-[450px] tablet:shrink-0 mx-auto tablet:mx-0 rounded-card-xl object-cover will-change-transform"
        />

        <div
          class="flex flex-col gap-3 tablet:gap-8 desktop:gap-12 w-full tablet:flex-1"
        >
          <div
            data-anim="hero-stats"
            class="flex flex-col gap-2 tablet:gap-5"
          >
            <div
              v-for="(stat, index) in stats"
              :key="stat.title"
              data-anim="hero-stat"
              class="flex cursor-pointer items-center gap-4 tablet:gap-5 desktop:gap-9 min-h-[58px] tablet:min-h-[76px] desktop:min-h-[90px] py-1 will-change-transform"
              @click="activeStatIndex = index"
            >
              <span
                class="w-1 shrink-0 self-stretch rounded-full transition-colors duration-300"
                :class="
                  index === activeStatIndex
                    ? 'bg-accent-green'
                    : 'bg-border-light'
                "
                aria-hidden="true"
              />
              <div class="flex flex-col">
                <p
                  class="text-base tablet:text-xl desktop:text-2xl leading-[1.3] font-bold transition-colors duration-300"
                  :class="
                    index === activeStatIndex
                      ? 'text-black'
                      : 'text-content-main'
                  "
                >
                  {{ stat.title }}
                </p>
                <div
                  class="stat-desc"
                  :class="{ 'stat-desc--active': index === activeStatIndex }"
                >
                  <div class="overflow-hidden">
                    <p
                      v-if="stat.text"
                      class="pt-2 text-sm tablet:text-base desktop:text-lg leading-[1.2] font-normal text-content-muted"
                    >
                      {{ stat.text }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <NuxtLink
            data-anim="hero-cta"
            to="/prices"
            class="self-center tablet:self-start inline-flex items-center gap-2 rounded-full bg-surface-green px-6 py-3 text-sm tablet:text-base leading-none font-medium text-accent-green transition-colors hover:bg-accent-green hover:text-bg-main will-change-transform"
          >
            Рассчитать стоимость
            <img :src="arrowGreen" alt="" class="w-4 h-4" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Международные автомобильные грузоперевозки -->
    <section
      data-anim="intl-section"
      class="max-w-container mx-auto px-5 tablet:px-8 desktop:px-4 py-5 tablet:py-10"
    >
      <h2 data-anim="intl-title" class="section-title will-change-transform">
        Международные<br class="tablet:hidden" />
        <span class="title-pill bg-surface-cream text-primary">
          <img
            :src="iconWheel"
            alt=""
            class="w-7 h-7 tablet:w-10 tablet:h-10 desktop:w-[52px] desktop:h-[52px]"
          />
          автомобильные
        </span>
        <br />
        грузоперевозки
      </h2>
      <div
        data-anim="intl-card"
        class="max-w-container-narrow mx-auto rounded-card-lg bg-bg-main shadow-[0_4px_10px_rgba(32,33,36,0.1)] px-6 py-4 tablet:px-16 tablet:py-8 desktop:py-12 text-center text-sm tablet:text-base desktop:text-lg leading-[1.4] font-normal text-black will-change-transform"
      >
        <p class="mb-4 tablet:mb-5">
          Перевозим грузы между Беларусью и Россией в обе стороны: из Гродно,
          Слуцка, Дятлово, Щучина и Солигорска в Москву и Московскую область,
          Санкт-Петербург и Воронеж. Основная специализация — охлаждённая и
          замороженная молочная продукция.
        </p>
        <p>
          Работаем на собственных 20-тонных рефрижераторах и через сеть из
          более чем 20 компаний-перевозчиков. Срок доставки до Москвы и
          Санкт-Петербурга — 1,5–2 суток, до Воронежа — 3 суток.
        </p>
      </div>
    </section>

    <!-- Разнообразие услуг -->
    <section
      data-anim="services-section"
      class="max-w-container mx-auto px-5 tablet:px-8 desktop:px-4 py-5 tablet:py-10"
    >
      <h2
        data-anim="services-title"
        class="section-title will-change-transform"
      >
        Услуги
        <span class="title-pill bg-surface-blue-alt text-accent-blue">
          <img
            :src="iconPuzzle"
            alt=""
            class="w-7 h-7 tablet:w-10 tablet:h-10 desktop:w-[52px] desktop:h-[52px]"
          />
          MiTech
        </span>
        <br />
        для бизнеса
      </h2>

      <!-- Мобилка и планшет: слайдер -->
      <div data-anim="services-swiper" class="laptop:hidden">
        <Swiper
          class="!overflow-visible"
          :slides-per-view="'auto'"
          :space-between="16"
          :breakpoints="{ 768: { spaceBetween: 24 } }"
        >
          <SwiperSlide
            v-for="service in services"
            :key="service.to"
            class="!h-auto !w-[300px] tablet:!w-[400px]"
          >
            <NuxtLink
              :to="service.to"
              class="flex h-full min-h-[340px] tablet:min-h-[320px] flex-col rounded-card py-4 px-5 tablet:py-5 tablet:px-7 transition-shadow hover:shadow-lg"
              :class="service.cardClass"
            >
              <span
                class="text-sm leading-none font-medium uppercase"
                :class="service.accentClass"
              >
                {{ service.badge }}
              </span>
              <p
                class="mt-2 mb-3 tablet:mt-3 tablet:mb-4 text-base tablet:text-xl leading-[1.3] font-bold text-content-main"
              >
                {{ service.title }}
              </p>
              <p
                class="mb-5 text-sm leading-[1.4] font-normal text-content-main"
              >
                {{ service.text }}
              </p>
              <span
                class="mt-auto text-sm font-bold"
                :class="service.accentClass"
              >
                {{ service.link }}
              </span>
            </NuxtLink>
          </SwiperSlide>
        </Swiper>
      </div>

      <!-- Десктоп: сетка из трёх колонок -->
      <div
        data-anim="services-grid"
        class="hidden laptop:grid laptop:grid-cols-3 laptop:gap-6"
      >
        <NuxtLink
          v-for="service in services"
          :key="service.to"
          :to="service.to"
          data-anim="service-card"
          class="flex min-h-[340px] flex-col rounded-card py-5 px-7 transition-shadow hover:shadow-lg will-change-transform"
          :class="service.cardClass"
        >
          <span
            class="text-sm leading-none font-medium uppercase"
            :class="service.accentClass"
          >
            {{ service.badge }}
          </span>
          <h3 class="mt-3 mb-4 text-2xl font-bold leading-[1.3] text-black">
            {{ service.title }}
          </h3>
          <p class="mb-8 text-sm leading-[1.4] font-normal text-content-main">
            {{ service.text }}
          </p>
          <span
            class="mt-auto text-base font-bold"
            :class="service.accentClass"
          >
            {{ service.link }}
          </span>
        </NuxtLink>
      </div>
    </section>

    <!-- Надежная команда (3 слайда: pin + scrub на tablet/desktop, стек с reveal на mobile) -->
    <section
      data-anim="team-section"
      class="max-w-container mx-auto px-5 tablet:px-8 desktop:px-4 py-5 tablet:py-10"
    >
      <div data-anim="team-pin">
        <h2 data-anim="team-title" class="section-title will-change-transform">
          Почему
          <span class="title-pill bg-surface-green/60 text-accent-green">
            <img
              :src="iconHandshake"
              alt=""
              class="w-7 h-7 tablet:w-10 tablet:h-10 desktop:w-[52px] desktop:h-[52px]"
            />
            выбирают
          </span>
          <br />
          MiTech
        </h2>

        <div
          data-anim="team-stage"
          class="team-stage max-w-container-narrow mx-auto flex flex-col gap-4 tablet:block tablet:relative tablet:h-[480px] desktop:h-[620px] tablet:overflow-hidden tablet:rounded-card"
        >
          <article
            v-for="(slide, index) in teamSlides"
            :key="slide.number"
            data-anim="team-slide"
            class="team-slide relative overflow-hidden rounded-lg tablet:rounded-card h-[240px] tablet:h-full tablet:w-full tablet:absolute tablet:inset-0 will-change-transform"
            :class="index === 0 ? 'tablet:z-10' : 'tablet:z-0'"
          >
            <img
              data-anim="team-slide-img"
              :src="slide.img"
              :alt="slide.alt"
              class="w-full h-full object-cover will-change-transform"
            />
            <div
              class="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30"
            ></div>
            <p
              data-anim="team-slide-text"
              class="absolute inset-0 flex items-center justify-center px-10 tablet:px-16 desktop:px-48 text-center text-sm tablet:text-xl desktop:text-2xl leading-[1.4] font-normal text-bg-main will-change-transform"
            >
              {{ slide.text }}
            </p>
            <span
              data-anim="team-slide-num"
              class="absolute bottom-3 right-8 tablet:bottom-2 tablet:right-14 desktop:right-20 text-[56px] tablet:text-[140px] desktop:text-[180px] font-bold leading-none text-bg-main/50 will-change-transform"
              aria-hidden="true"
            >
              {{ slide.number }}
            </span>
          </article>
        </div>
      </div>
    </section>

    <!-- Гарантия безопасности -->
    <section
      data-anim="safety-section"
      class="max-w-container mx-auto px-5 tablet:px-8 desktop:px-4 py-5 tablet:py-10"
    >
      <h2 data-anim="safety-title" class="section-title will-change-transform">
        Какие
        <span class="title-pill bg-surface-cream text-amber">
          <img
            :src="iconShield"
            alt=""
            class="w-7 h-7 tablet:w-10 tablet:h-10 desktop:w-[52px] desktop:h-[52px]"
          />
          грузы
        </span>
        <br />
        мы перевозим
      </h2>

      <!-- Мобилка и планшет: слайдер -->
      <div data-anim="safety-swiper" class="laptop:hidden">
        <Swiper
          class="!overflow-visible"
          :slides-per-view="'auto'"
          :space-between="16"
        >
          <SwiperSlide
            v-for="card in safetyCards"
            :key="card.tag"
            class="!h-auto"
            :class="
              card.dark
                ? '!w-[260px] tablet:!w-[331px]'
                : '!w-[240px] tablet:!w-[287px]'
            "
          >
            <NuxtLink
              :to="card.to"
              class="relative flex flex-col overflow-hidden rounded-card py-4 px-5 tablet:px-7 transition-shadow hover:shadow-lg"
              :class="
                card.dark
                  ? 'h-[260px] tablet:h-[308px] bg-amber/80'
                  : 'h-[200px] tablet:h-[256px] bg-yellow-soft/40'
              "
            >
              <span
                class="relative z-10 text-sm leading-none font-normal uppercase"
                :class="card.dark ? 'text-content-main' : 'text-amber'"
              >
                {{ card.tag }}
              </span>
              <p
                class="relative z-10 mt-2 font-bold leading-[1.3] text-content-main"
                :class="
                  card.dark
                    ? 'text-base tablet:text-xl'
                    : 'text-sm tablet:text-base'
                "
              >
                {{ card.text }}
              </p>
              <img
                v-if="card.img"
                :src="card.img"
                :alt="card.imgAlt"
                class="pointer-events-none absolute w-auto"
                :class="
                  card.imgClass ||
                  'bottom-11 left-5 right-5 max-h-[68px] tablet:max-h-[85px] object-contain'
                "
              />
              <span
                class="absolute bottom-4 right-5 tablet:right-7 z-10 flex h-[30px] w-[30px] items-center justify-center rounded-full text-lg font-bold leading-none"
                :class="
                  card.dark ? 'bg-bg-main text-amber' : 'bg-amber text-bg-main'
                "
                aria-label="Подробнее"
              >
                +
              </span>
            </NuxtLink>
          </SwiperSlide>
        </Swiper>
      </div>

      <!-- Десктоп: 4 колонки, карточки разной ширины и высоты (как в макете) -->
      <div
        data-anim="safety-grid"
        class="hidden laptop:grid laptop:grid-cols-[330fr_280fr_330fr_280fr] laptop:items-start laptop:gap-5"
      >
        <NuxtLink
          v-for="card in safetyCards"
          :key="card.tag"
          :to="card.to"
          data-anim="safety-card"
          class="relative flex flex-col overflow-hidden rounded-card py-4 px-7 pb-14 transition-shadow hover:shadow-lg will-change-transform"
          :class="
            card.dark
              ? 'min-h-[346px] bg-amber/80'
              : 'min-h-[247px] bg-yellow-soft/40'
          "
        >
          <span
            class="relative z-10 text-sm leading-none font-medium uppercase"
            :class="card.dark ? 'text-content-main' : 'text-amber'"
          >
            {{ card.tag }}
          </span>
          <p
            class="relative z-10 mt-3 font-bold leading-[1.3] text-black"
            :class="card.dark ? 'text-2xl' : 'text-xl'"
          >
            {{ card.text }}
          </p>
          <img
            v-if="card.img"
            :src="card.img"
            :alt="card.imgAlt"
            class="pointer-events-none absolute w-auto"
            :class="
              card.imgDesktopClass ||
              'bottom-14 left-7 right-7 max-h-[85px] object-contain'
            "
          />
          <span
            class="absolute bottom-4 right-7 z-10 flex h-[30px] w-[30px] items-center justify-center rounded-full text-lg font-bold leading-none"
            :class="
              card.dark ? 'bg-bg-main text-amber' : 'bg-amber text-bg-main'
            "
            aria-label="Подробнее"
          >
            +
          </span>
        </NuxtLink>
      </div>
    </section>

    <!-- Довольные клиенты -->
    <section
      data-anim="clients-section"
      class="max-w-container mx-auto px-5 tablet:px-8 desktop:px-4 py-5 tablet:py-10"
    >
      <h2
        data-anim="clients-title"
        class="section-title mb-9 tablet:mb-8 will-change-transform"
      >
        Нам
        <span class="title-pill bg-surface-blue-alt text-accent-blue">
          <img
            :src="iconSmile"
            alt=""
            class="w-7 h-7 tablet:w-10 tablet:h-10 desktop:w-[52px] desktop:h-[52px]"
          />
          доверяют
        </span>
        <br />
        производители
      </h2>

      <div class="relative max-w-container-narrow mx-auto pb-4">
        <button
          type="button"
          data-anim="clients-arrow"
          class="clients-prev slider-arrow left-2 tablet:left-5"
          aria-label="Предыдущий клиент"
        >
          <svg
            viewBox="0 0 24 24"
            class="w-4 h-4"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        </button>
        <button
          type="button"
          data-anim="clients-arrow"
          class="clients-next slider-arrow right-2 tablet:right-5"
          aria-label="Следующий клиент"
        >
          <svg
            viewBox="0 0 24 24"
            class="w-4 h-4"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>

        <div data-anim="clients-track" class="will-change-transform">
          <Swiper
            class="!pt-7 tablet:!pt-12 desktop:!pt-14 !pb-10 tablet:!pb-12 !px-1"
            :modules="[SwiperPagination, SwiperNavigation, SwiperKeyboard]"
            :navigation="{ nextEl: '.clients-next', prevEl: '.clients-prev' }"
            :pagination="{ clickable: true }"
            :keyboard="true"
            :loop="true"
            :grab-cursor="true"
            :slides-per-view="1"
            :space-between="20"
            :breakpoints="{ 1024: { slidesPerView: 2, spaceBetween: 24 } }"
          >
            <SwiperSlide
              v-for="client in clients"
              :key="client.name"
              class="!h-auto"
            >
              <div
                class="relative h-full rounded-card-xl bg-bg-main shadow-[0_4px_20px_rgba(0,0,0,0.1)] px-12 py-5 tablet:px-20 tablet:py-10 laptop:px-14 desktop:py-[52px] text-center"
              >
                <img
                  :src="clientImg(client.img)"
                  :alt="`Логотип ${client.name}`"
                  class="absolute -top-6 right-5 tablet:-top-10 tablet:right-12 desktop:-top-12 desktop:right-8 h-[52px] w-[52px] tablet:h-20 tablet:w-20 desktop:h-[100px] desktop:w-[100px] rounded-xl tablet:rounded-card-lg bg-bg-main object-contain p-2 tablet:p-3 desktop:p-4 shadow-[0_4px_13px_rgba(0,0,0,0.25)]"
                />
                <h3
                  class="mb-1 tablet:mb-2 text-base tablet:text-xl leading-[26px] font-bold text-accent-blue"
                >
                  {{ client.name }}
                </h3>
                <p
                  class="mb-1 tablet:mb-2 text-sm tablet:text-base leading-snug tablet:leading-[26px] font-normal"
                >
                  {{ client.specialization }}
                </p>
                <a
                  v-if="client.website"
                  :href="`https://${client.website}`"
                  target="_blank"
                  rel="noopener nofollow"
                  class="block mb-1 tablet:mb-2 text-base tablet:text-xl leading-[26px] font-bold"
                >
                  {{ client.website }}
                </a>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section
      data-anim="faq-section"
      class="max-w-container mx-auto px-5 tablet:px-8 desktop:px-4 py-5 tablet:py-10"
    >
      <div class="max-w-container-narrow mx-auto">
        <h2
          data-anim="faq-title"
          class="mb-5 tablet:mb-8 text-center text-[26px] tablet:text-[32px] desktop:text-[40px] leading-[1.1] font-bold will-change-transform"
        >
          Часто задаваемые вопросы
        </h2>
        <div class="divide-y divide-border border-y border-border">
          <details
            v-for="item in faq"
            :key="item.question"
            data-anim="faq-item"
            class="group py-2 px-2 tablet:py-2.5 will-change-transform"
          >
            <summary
              class="flex cursor-pointer list-none items-center justify-between gap-4 text-sm tablet:text-xl desktop:text-2xl leading-[1.4] font-normal [&::-webkit-details-marker]:hidden"
            >
              <span>{{ item.question }}</span>
              <span
                class="shrink-0 text-xl tablet:text-3xl leading-none transition-transform group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p
              class="mt-2 tablet:mt-3 text-sm tablet:text-base leading-[1.4] font-normal text-content-muted"
            >
              {{ item.answer }}
              <NuxtLink :to="item.link.to" class="underline">{{
                item.link.label
              }}</NuxtLink>
            </p>
          </details>
        </div>
      </div>
    </section>

    <!-- Форма обратной связи -->
    <section
      data-anim="contact-section"
      class="max-w-container mx-auto px-0 tablet:px-8 desktop:px-4 py-5 tablet:py-10"
    >
      <div data-anim="contact-inner" class="will-change-transform">
        <ContactForm id-prefix="index-form" />
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import sliderClients from "~/assets/data/sliderClients.json";
import heroDriver from "~/assets/svg/index-page/hero-driver.jpg";
import teamParking from "~/assets/svg/index-page/team-parking.jpg";
import teamSlide2 from "~/assets/svg/index-page/team-slide-2.png";
import teamSlide3 from "~/assets/svg/index-page/team-slide-3.png";
import arrowGreen from "~/assets/svg/index-page/Frame 1336586038.svg";
import iconWheel from "~/assets/svg/index-page/Vector-2.svg";
import iconPuzzle from "~/assets/svg/index-page/Vector-1.svg";
import iconHandshake from "~/assets/svg/index-page/Vector.svg";
import iconShield from "~/assets/svg/index-page/Vector-3.svg";
import iconSmile from "~/assets/svg/index-page/Vector-4.svg";
import illustrationDelivery from "~/assets/svg/index-page/Group.svg";
import illustrationMilk from "~/assets/svg/index-page/Group (1).svg";

useHead({
  title: "Грузоперевозки Беларусь — Россия рефрижератором | MiTech",
  meta: [
    {
      name: "description",
      content:
        "Грузоперевозки между Беларусью и Россией рефрижераторами 20 т: молочная, охлажденная и замороженная продукция. Доставка в Москву за 1,5–2 суток. Расчет онлайн.",
    },
  ],
});

const clients = Object.values(sliderClients);
const clientImg = (img) => `/${img.replace(/^\.\//, "")}`;

const activeStatIndex = ref(0);

const stats = [
  {
    title: "С 2012 года на рынке",
    text: "Транспортно-экспедиционная компания из Гродно",
  },
  {
    title: "≈ 40 рейсов в месяц",
    text: "Собственные рефрижераторы и 20+ компаний-партнеров",
  },
  {
    title: "≈ 500 тонн грузов ежемесячно",
    text: "20-тонные рефрижераторы с контролем температуры",
  },
];

const services = [
  {
    to: "/services/transportation",
    badge: "Востребовано",
    title: "Рефрижераторные перевозки",
    text: "Молочная, охлажденная и замороженная продукция между Беларусью и Россией. Собственные 20-тонные рефрижераторы и более 20 компаний-партнеров.",
    link: "Подробнее о перевозках",
    cardClass: "bg-surface-blue-alt",
    accentClass: "text-accent-blue",
  },
  {
    to: "/services/freight-forwarding",
    badge: "Востребовано",
    title: "Экспедирование грузов",
    text: "Подберем транспорт и маршрут, оформим CMR и сопроводительные документы, организуем таможенное оформление через партнеров — оно включено в стоимость.",
    link: "Подробнее об экспедировании",
    cardClass: "bg-surface-cream",
    accentClass: "text-amber",
  },
  {
    to: "/prices",
    badge: "Онлайн",
    title: "Расчет стоимости",
    text: "Укажите маршрут, вес и объем груза — менеджер перезвонит с расчетом в течение часа (пн–пт, 08:00–20:00).",
    link: "Рассчитать стоимость",
    cardClass: "bg-surface-green",
    accentClass: "text-accent-green",
  },
];

const teamSlides = [
  {
    number: "1",
    img: teamParking,
    alt: "Грузовые автомобили на стоянке",
    text: "С 2012 года MiTech перевозит грузы между Беларусью и Россией. Лицензия на международные перевозки, ответственность перевозчика застрахована по CMR.",
  },
  {
    number: "2",
    img: teamSlide2,
    alt: "Грузовик на трассе",
    text: "Собственный парк — 6 рефрижераторов по 20 тонн. Когда нужно больше машин, подключаем сеть из более чем 20 компаний-перевозчиков.",
  },
  {
    number: "3",
    img: teamSlide3,
    alt: "Автомобильные грузоперевозки",
    text: "Около 40 рейсов и 500 тонн грузов в месяц. Документы, таможенное оформление и охрану груза берем на себя.",
  },
];

const safetyCards = [
  {
    tag: "Охлажденные продукты",
    text: "Рефрижераторы поддерживают заданный температурный режим на всем маршруте.",
    to: "/services/transportation",
    dark: true,
    img: illustrationDelivery,
    imgAlt: "",
  },
  {
    tag: "Замороженная продукция",
    text: "Перевозим заморозку в 20-тонных рефрижераторах.",
    to: "/services/transportation",
    dark: false,
  },
  {
    tag: "Молочная продукция",
    text: "Основная специализация: возим молочную продукцию для производителей Беларуси и России.",
    to: "/services/transportation",
    dark: true,
    img: illustrationMilk,
    imgAlt: "",
    imgClass: "-bottom-6 right-12 max-h-[171px] tablet:max-h-[203px]",
    imgDesktopClass: "-bottom-6 right-12 max-h-[212px]",
  },
  {
    tag: "Другие грузы",
    text: "Не нашли свой груз? Опишите его — подберем транспорт в партнерской сети.",
    to: "/prices",
    dark: false,
  },
];

const faq = [
  {
    question: "Сколько едет груз из Беларуси в Россию?",
    answer:
      "Из Беларуси в Москву, Московскую область и Санкт-Петербург — 1,5–2 суток, в Воронеж — около 3 суток. Обратные рейсы из России в Беларусь — в те же сроки.",
    link: { to: "/prices", label: "Рассчитать перевозку" },
  },
  {
    question: "Какие грузы вы перевозите?",
    answer:
      "Специализируемся на охлажденной и замороженной молочной продукции: возим ее в собственных 20-тонных рефрижераторах. Для других грузов подбираем транспорт в сети из более чем 20 компаний-перевозчиков.",
    link: { to: "/services/transportation", label: "Подробнее о перевозках" },
  },
  {
    question: "Какие документы нужны для перевозки?",
    answer:
      "Перевозка оформляется международной товарно-транспортной накладной CMR. Перечень сопроводительных документов зависит от вида продукции — менеджер сообщит его при расчете. Таможенное оформление организуем через партнеров, оно включено в стоимость.",
    link: { to: "/services/freight-forwarding", label: "Об экспедировании" },
  },
  {
    question: "Сколько стоит перевозка?",
    answer:
      "Стоимость зависит от маршрута, веса и объема груза, температурного режима и дополнительных услуг. Тарифы меняются быстро, поэтому прайс не публикуем: оставьте заявку — менеджер перезвонит с расчетом.",
    link: { to: "/prices", label: "Рассчитать стоимость" },
  },
  {
    question: "Какие условия оплаты?",
    answer:
      "Условия гибкие: работаем в удобной вам валюте, без НДС, по предоплате или с отсрочкой платежа. Условия фиксируем в договоре.",
    link: { to: "/contacts", label: "Связаться с нами" },
  },
  {
    question: "Застрахован ли груз в пути?",
    answer:
      "Ответственность перевозчика застрахована по Конвенции CMR. По запросу организуем охрану груза силами Департамента охраны МВД Республики Беларусь.",
    link: { to: "/contacts", label: "Связаться с нами" },
  },
  {
    question: "Работаете ли вы с другими странами СНГ?",
    answer:
      "Сейчас мы работаем по направлению Беларусь — Россия. Экспедирование по другим направлениям СНГ обсуждаем индивидуально — оставьте заявку.",
    link: { to: "/prices", label: "Оставить заявку" },
  },
];

const rootRef = ref(null);
let ctx = null;
let onWindowLoad = null;
let cleanupHeroSteps = null;

onMounted(() => {
  if (window.scrollY > 80) {
    activeStatIndex.value = stats.length - 1;
  }

  let isLocked = false;
  let lockedDir = 0;
  let stepChangeTime = 0;
  let lastWheelTime = 0;
  let lastAccumTime = 0;
  let prevAbsDelta = 0;
  let minDecayedDelta = Infinity;
  let accelCount = 0;
  let accumDelta = 0;
  let touchStartY = 0;
  let touchStepped = false;
  let touchNeedsInitialScroll = false;

  const engageLock = (dir, now, initialAbsDelta = 0) => {
    isLocked = true;
    lockedDir = dir;
    stepChangeTime = now;
    lastWheelTime = now;
    prevAbsDelta = initialAbsDelta;
    minDecayedDelta = Infinity;
    accelCount = 0;
    accumDelta = 0;
  };

  const isHeroGateReadyForDown = () => {
    const heroEl = rootRef.value?.querySelector('[data-anim="hero"]');
    const statsEl = rootRef.value?.querySelector('[data-anim="hero-stats"]');
    if (!heroEl || !statsEl) return false;
    if (heroEl.getBoundingClientRect().bottom <= 80) return false;
    return statsEl.getBoundingClientRect().bottom <= window.innerHeight - 16;
  };

  const isHeroGateReadyForUp = () => window.scrollY <= 4;

  const normalizeDeltaY = (e) => {
    if (e.deltaMode === 1) return e.deltaY * 32;
    if (e.deltaMode === 2) return e.deltaY * window.innerHeight;
    return e.deltaY;
  };

  const onWheel = (e) => {
    if (e.ctrlKey || e.metaKey) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

    const dy = normalizeDeltaY(e);
    const absDelta = Math.abs(dy);
    if (absDelta < 0.5) return;

    const dir = dy > 0 ? 1 : -1;
    const now = performance.now();

    // При возврате снизу страницы даем доскроллить до верха и останавливаемся на 3-м пункте
    if (dir < 0 && !isHeroGateReadyForUp()) {
      engageLock(-1, now, absDelta);
      return;
    }

    // Поглощаем остаточную инерцию текущего жеста скролла, чтобы скролл останавливался на каждом пункте
    if (isLocked) {
      const gap = now - lastWheelTime;
      const elapsed = now - stepChangeTime;
      lastWheelTime = now;

      let shouldUnlock = false;
      if (dir !== lockedDir) {
        shouldUnlock = true;
      } else if (gap > 130 && elapsed >= 260) {
        shouldUnlock = true;
      } else {
        if (absDelta < prevAbsDelta) {
          minDecayedDelta = Math.min(minDecayedDelta, absDelta);
          accelCount = 0;
        } else if (
          elapsed >= 380 &&
          minDecayedDelta <= 15 &&
          absDelta >= Math.max(16, minDecayedDelta * 2.2)
        ) {
          accelCount += 1;
          if (accelCount >= 2) {
            shouldUnlock = true;
          }
        }
        prevAbsDelta = absDelta;
      }

      if (!shouldUnlock) {
        if (
          (dir > 0 && isHeroGateReadyForDown()) ||
          (dir < 0 && isHeroGateReadyForUp())
        ) {
          e.preventDefault();
        }
        return;
      }

      isLocked = false;
      accumDelta = 0;
    }

    if (now - lastAccumTime > 250) {
      accumDelta = 0;
    }
    lastAccumTime = now;

    if (dir > 0) {
      if (!isHeroGateReadyForDown()) return;
      if (activeStatIndex.value < stats.length - 1) {
        e.preventDefault();
        accumDelta = Math.max(0, accumDelta) + absDelta;
        if (accumDelta >= 14) {
          activeStatIndex.value += 1;
          engageLock(1, now, absDelta);
        }
      }
    } else {
      if (!isHeroGateReadyForUp()) return;
      if (activeStatIndex.value > 0) {
        e.preventDefault();
        accumDelta = Math.min(0, accumDelta) - absDelta;
        if (accumDelta <= -14) {
          activeStatIndex.value -= 1;
          engageLock(-1, now, absDelta);
        }
      }
    }
  };

  const onTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartY = e.touches[0].clientY;
    touchStepped = false;
    touchNeedsInitialScroll = !isHeroGateReadyForDown();
  };

  const onTouchMove = (e) => {
    if (e.touches.length !== 1) return;
    const currentY = e.touches[0].clientY;
    const dy = touchStartY - currentY;
    if (Math.abs(dy) < 6) return;

    if (dy > 0) {
      if (touchNeedsInitialScroll && !isHeroGateReadyForDown()) {
        touchStartY = currentY;
        return;
      }
      touchNeedsInitialScroll = false;

      if (touchStepped || activeStatIndex.value < stats.length - 1) {
        if (!isHeroGateReadyForDown()) return;
        e.preventDefault();
        if (
          !touchStepped &&
          dy >= 28 &&
          activeStatIndex.value < stats.length - 1
        ) {
          activeStatIndex.value += 1;
          touchStepped = true;
        }
      }
    } else {
      if (!isHeroGateReadyForUp()) {
        touchStartY = currentY;
        touchStepped = true;
        return;
      }
      if (touchStepped || activeStatIndex.value > 0) {
        e.preventDefault();
        if (!touchStepped && dy <= -28 && activeStatIndex.value > 0) {
          activeStatIndex.value -= 1;
          touchStepped = true;
        }
      }
    }
  };

  const onKeyDown = (e) => {
    const tag = e.target?.tagName;
    if (
      tag === "INPUT" ||
      tag === "TEXTAREA" ||
      tag === "SELECT" ||
      tag === "BUTTON" ||
      tag === "A" ||
      tag === "SUMMARY" ||
      e.target?.isContentEditable
    ) {
      return;
    }

    const isDownKey =
      e.key === "ArrowDown" ||
      e.key === "PageDown" ||
      (e.key === " " && !e.shiftKey);
    const isUpKey =
      e.key === "ArrowUp" ||
      e.key === "PageUp" ||
      (e.key === " " && e.shiftKey);

    if (
      isDownKey &&
      isHeroGateReadyForDown() &&
      activeStatIndex.value < stats.length - 1
    ) {
      e.preventDefault();
      activeStatIndex.value += 1;
    } else if (
      isUpKey &&
      isHeroGateReadyForUp() &&
      activeStatIndex.value > 0
    ) {
      e.preventDefault();
      activeStatIndex.value -= 1;
    }
  };

  const onScroll = () => {
    const heroEl = rootRef.value?.querySelector('[data-anim="hero"]');
    if (!heroEl) return;
    if (heroEl.getBoundingClientRect().bottom <= 80) {
      activeStatIndex.value = stats.length - 1;
    }
  };

  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("touchstart", onTouchStart, { passive: true });
  window.addEventListener("touchmove", onTouchMove, { passive: false });
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("scroll", onScroll, { passive: true });

  cleanupHeroSteps = () => {
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("touchstart", onTouchStart);
    window.removeEventListener("touchmove", onTouchMove);
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("scroll", onScroll);
  };
  const { $gsap, $ScrollTrigger } = useNuxtApp();
  if (!$gsap || !$ScrollTrigger || !rootRef.value) return;

  ctx = $gsap.context(() => {
    const mm = $gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        isTabletUp: "(min-width: 768px)",
        isTabletOnly: "(min-width: 768px) and (max-width: 1023px)",
        isMobile: "(max-width: 767px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop, isTabletUp, isMobile, reduceMotion } =
          context.conditions;

        if (reduceMotion) return;

        // 1. Hero (Frame 58 -> Frame 54: 1.0s, tilted lines + vertical rise)
        const heroTl = $gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        if (isTabletUp) {
          heroTl
            .from('[data-anim="hero-line"]', {
              yPercent: 115,
              rotation: -10,
              transformOrigin: "left bottom",
              opacity: 0,
              duration: 1.0,
              stagger: 0.12,
              clearProps: "transform",
            })
            .from(
              '[data-anim="hero-sub"]',
              {
                y: 40,
                opacity: 0,
                duration: 0.85,
                ease: "power2.out",
              },
              "-=0.65",
            )
            .from(
              '[data-anim="hero-media"]',
              {
                y: 72,
                opacity: 0,
                duration: 0.95,
              },
              "-=0.6",
            )
            .from(
              '[data-anim="hero-stat"]',
              {
                y: 44,
                opacity: 0,
                duration: 0.75,
                stagger: 0.1,
                ease: "power2.out",
              },
              "-=0.75",
            )
            .from(
              '[data-anim="hero-cta"]',
              {
                y: 32,
                opacity: 0,
                duration: 0.7,
                ease: "power2.out",
              },
              "-=0.5",
            );
        } else {
          heroTl
            .from('[data-anim="hero-line"]', {
              y: 24,
              opacity: 0,
              duration: 0.7,
              stagger: 0.1,
              ease: "power2.out",
            })
            .from(
              '[data-anim="hero-sub"], [data-anim="hero-media"], [data-anim="hero-stat"], [data-anim="hero-cta"]',
              {
                y: 24,
                opacity: 0,
                duration: 0.65,
                stagger: 0.08,
                ease: "power2.out",
              },
              "-=0.45",
            );
        }

        // 2. Международные автомобильные грузоперевозки (Frame 54 -> Frame 37 -> Frame 43)
        if (isTabletUp) {
          $gsap
            .timeline({
              scrollTrigger: {
                trigger: '[data-anim="intl-section"]',
                start: "top 82%",
                once: true,
              },
            })
            .from('[data-anim="intl-title"]', {
              y: 44,
              opacity: 0,
              duration: 0.85,
              ease: "power2.out",
            })
            .from(
              '[data-anim="intl-card"]',
              {
                y: 56,
                opacity: 0,
                duration: 0.95,
                ease: "power2.out",
              },
              "-=0.6",
            );

          // Subtle scale-up emphasis on scroll exit (Figma: 1.2x title, 1.13x card)
          $gsap
            .timeline({
              scrollTrigger: {
                trigger: '[data-anim="intl-section"]',
                start: "top 25%",
                end: "bottom top",
                scrub: 1,
              },
            })
            .to(
              '[data-anim="intl-title"]',
              {
                scale: 1.08,
                y: -24,
                ease: "none",
              },
              0,
            )
            .to(
              '[data-anim="intl-card"]',
              {
                scale: 1.06,
                y: -16,
                ease: "none",
              },
              0,
            );
        } else {
          $gsap.from('[data-anim="intl-title"], [data-anim="intl-card"]', {
            y: 24,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: '[data-anim="intl-section"]',
              start: "top 86%",
              once: true,
            },
          });
        }

        // 3. Разнообразие услуг (Frame 43 -> Frame 44: rotated + scaled cards settle into 3-col grid)
        $gsap.from('[data-anim="services-title"]', {
          y: isTabletUp ? 40 : 24,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: '[data-anim="services-section"]',
            start: "top 85%",
            once: true,
          },
        });

        if (isDesktop) {
          const rotations = [-14, -22, 14];
          $gsap.from('[data-anim="service-card"]', {
            y: (i) => 110 + i * 35,
            rotation: (i) => rotations[i % rotations.length],
            scale: 0.82,
            opacity: 0,
            stagger: 0.12,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: '[data-anim="services-grid"]',
              start: "top 88%",
              end: "center 55%",
              scrub: 1,
            },
          });
        } else {
          $gsap.from('[data-anim="services-swiper"]', {
            y: 28,
            opacity: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: '[data-anim="services-swiper"]',
              start: "top 86%",
              once: true,
            },
          });
        }

        // 4. Надежная команда (3 slides: pin + scrub on >= 768px, smooth reveal on < 768px)
        if (isTabletUp) {
          $gsap.from('[data-anim="team-title"]', {
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: '[data-anim="team-section"]',
              start: "top 84%",
              once: true,
            },
          });

          const slides = $gsap.utils.toArray('[data-anim="team-slide"]');
          if (slides.length > 1) {
            slides.forEach((slide, idx) => {
              $gsap.set(slide, {
                opacity: idx === 0 ? 1 : 0,
                zIndex: idx + 1,
              });
              const img = slide.querySelector('[data-anim="team-slide-img"]');
              if (img) {
                $gsap.set(img, { scale: idx === 0 ? 1.05 : 1.08 });
              }
            });

            const teamTl = $gsap.timeline({
              scrollTrigger: {
                trigger: '[data-anim="team-pin"]',
                start: "center center",
                end: "+=220%",
                pin: true,
                scrub: 0.8,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });

            slides.forEach((slide, idx) => {
              const img = slide.querySelector('[data-anim="team-slide-img"]');
              const text = slide.querySelector('[data-anim="team-slide-text"]');
              const num = slide.querySelector('[data-anim="team-slide-num"]');

              if (idx === 0) {
                if (img) {
                  teamTl.to(img, { scale: 1, duration: 0.5, ease: "none" });
                }
                return;
              }

              const prevSlide = slides[idx - 1];
              const stepLabel = `slide-${idx}`;

              teamTl
                .addLabel(stepLabel)
                .to(
                  prevSlide,
                  {
                    opacity: 0,
                    scale: 0.96,
                    duration: 0.8,
                    ease: "power2.inOut",
                  },
                  stepLabel,
                )
                .fromTo(
                  slide,
                  { opacity: 0, scale: 1.04 },
                  {
                    opacity: 1,
                    scale: 1,
                    duration: 0.8,
                    ease: "power2.inOut",
                  },
                  stepLabel,
                );

              if (img) {
                teamTl.to(
                  img,
                  { scale: 1, duration: 1.1, ease: "power1.out" },
                  stepLabel,
                );
              }
              if (text) {
                teamTl.fromTo(
                  text,
                  { y: 28, opacity: 0 },
                  { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" },
                  `${stepLabel}+=0.15`,
                );
              }
              if (num) {
                teamTl.fromTo(
                  num,
                  { y: 36, opacity: 0 },
                  { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" },
                  `${stepLabel}+=0.15`,
                );
              }

              // Brief reading pause before next slide or unpin
              teamTl.to({}, { duration: 0.45 });
            });
          }
        } else if (isMobile) {
          $gsap.from('[data-anim="team-title"]', {
            y: 24,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            scrollTrigger: {
              trigger: '[data-anim="team-section"]',
              start: "top 86%",
              once: true,
            },
          });

          $gsap.utils.toArray('[data-anim="team-slide"]').forEach((slide) => {
            $gsap.from(slide, {
              y: 28,
              opacity: 0,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: slide,
                start: "top 88%",
                once: true,
              },
            });
          });
        }

        // 5. Гарантия безопасности (Frame 57 -> Frame 49)
        $gsap.from('[data-anim="safety-title"]', {
          y: isTabletUp ? 40 : 24,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: '[data-anim="safety-section"]',
            start: "top 82%",
            once: true,
          },
        });

        if (isDesktop) {
          $gsap.from('[data-anim="safety-card"]', {
            y: 60,
            scale: 0.95,
            opacity: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: '[data-anim="safety-grid"]',
              start: "top 82%",
              once: true,
            },
          });
        } else {
          $gsap.from('[data-anim="safety-swiper"]', {
            y: 28,
            opacity: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: '[data-anim="safety-swiper"]',
              start: "top 86%",
              once: true,
            },
          });
        }

        // 6. Довольные клиенты (Frame 50 -> Frame 51: horizontal entrance from right on desktop)
        $gsap.from('[data-anim="clients-title"]', {
          y: isTabletUp ? 40 : 24,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: '[data-anim="clients-section"]',
            start: "top 85%",
            once: true,
          },
        });

        if (isDesktop) {
          $gsap.from('[data-anim="clients-track"]', {
            x: 180,
            opacity: 0,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: '[data-anim="clients-section"]',
              start: "top 85%",
              end: "center 60%",
              scrub: 1,
            },
          });

          $gsap.from('[data-anim="clients-arrow"]', {
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: '[data-anim="clients-section"]',
              start: "top 65%",
              once: true,
            },
          });
        } else {
          $gsap.from('[data-anim="clients-track"]', {
            y: 28,
            opacity: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: '[data-anim="clients-section"]',
              start: "top 86%",
              once: true,
            },
          });
        }

        // 7. FAQ & Форма обратной связи (Frame 51 -> Frame 53)
        $gsap.from('[data-anim="faq-title"]', {
          y: isTabletUp ? 36 : 24,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: '[data-anim="faq-section"]',
            start: "top 84%",
            once: true,
          },
        });

        $gsap.from('[data-anim="faq-item"]', {
          y: isTabletUp ? 28 : 20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: '[data-anim="faq-section"]',
            start: "top 80%",
            once: true,
          },
        });

        $gsap.from('[data-anim="contact-inner"]', {
          y: isTabletUp ? 48 : 24,
          scale: isTabletUp ? 0.98 : 1,
          opacity: 0,
          duration: 0.85,
          ease: "power2.out",
          scrollTrigger: {
            trigger: '[data-anim="contact-section"]',
            start: "top 85%",
            once: true,
          },
        });
      },
    );
  }, rootRef.value);

  requestAnimationFrame(() => {
    $ScrollTrigger.refresh();
  });

  if (document.readyState !== "complete") {
    onWindowLoad = () => $ScrollTrigger.refresh();
    window.addEventListener("load", onWindowLoad, { once: true });
  }
});

onBeforeUnmount(() => {
  cleanupHeroSteps?.();
  cleanupHeroSteps = null;
  if (onWindowLoad) {
    window.removeEventListener("load", onWindowLoad);
    onWindowLoad = null;
  }
  ctx?.revert();
  ctx = null;
});
</script>

<style scoped>
.stat-desc {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
}

.stat-desc--active {
  grid-template-rows: 1fr;
  opacity: 1;
}

@media (prefers-reduced-motion: no-preference) {
  .stat-desc {
    transition:
      grid-template-rows 0.3s ease-out,
      opacity 0.25s ease-out;
  }
}
.section-title {
  @apply max-w-container-service mx-auto mb-5 tablet:mb-8 text-center text-xl tablet:text-[32px] desktop:text-[40px] leading-[1.35] tablet:leading-[1.1] font-bold;
}
.title-pill {
  @apply inline-flex items-center gap-1 tablet:gap-2 rounded-full py-1 pl-2 pr-3 tablet:py-2 tablet:px-4 font-semibold leading-none align-middle;
}
.slider-arrow {
  @apply absolute top-1/2 z-10 flex h-9 w-9 tablet:h-10 tablet:w-10 -translate-y-1/2 items-center justify-center rounded-full bg-accent-blue text-bg-main transition-colors hover:bg-accent-blue-hover;
}

@media (prefers-reduced-motion: reduce) {
  .team-stage {
    display: flex;
    flex-direction: column;
    height: auto;
    overflow: visible;
  }
  .team-slide {
    position: relative;
    inset: auto;
    height: 360px;
  }
}
</style>
