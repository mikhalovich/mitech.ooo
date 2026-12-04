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
            Логистическая компания,
          </span>
        </span>
        <span class="block overflow-hidden pb-1">
          <span
            data-anim="hero-line"
            class="inline-block will-change-transform"
          >
            созданная для вас
          </span>
        </span>
      </h1>
      <p
        data-anim="hero-sub"
        class="text-base tablet:text-xl desktop:text-2xl leading-[1.3] tablet:leading-[1.1] font-normal text-black mb-4 tablet:mb-8 will-change-transform"
      >
        Доставим ваш груз быстро, безопасно и экономично
      </p>

      <div
        class="max-w-container-narrow mx-auto flex flex-col tablet:flex-row tablet:items-center gap-3 tablet:gap-5 desktop:gap-12 text-left"
      >
        <img
          data-anim="hero-media"
          :src="heroDriver"
          alt="Водитель грузового автомобиля"
          class="w-[300px] h-[180px] max-w-full tablet:w-[385px] tablet:h-[385px] desktop:w-[450px] desktop:h-[450px] tablet:shrink-0 mx-auto tablet:mx-0 rounded-card-xl object-cover will-change-transform"
        />

        <div
          class="flex flex-col gap-3 tablet:gap-8 desktop:gap-12 w-full tablet:flex-1"
        >
          <div class="flex flex-col gap-2 tablet:gap-5">
            <div
              v-for="(stat, index) in stats"
              :key="stat.title"
              data-anim="hero-stat"
              class="flex items-center gap-4 tablet:gap-5 desktop:gap-9 will-change-transform"
              :class="
                index === 0
                  ? 'py-1'
                  : 'min-h-[58px] tablet:min-h-[76px] desktop:min-h-[90px]'
              "
            >
              <span
                class="w-1 shrink-0 self-stretch rounded-full"
                :class="index === 0 ? 'bg-accent-green' : 'bg-border-light'"
                aria-hidden="true"
              />
              <div class="flex flex-col gap-2">
                <p
                  class="text-base tablet:text-xl desktop:text-2xl leading-[1.3] font-bold"
                  :class="index === 0 ? 'text-black' : 'text-content-main'"
                >
                  {{ stat.title }}
                </p>
                <p
                  v-if="stat.text"
                  class="text-sm tablet:text-base desktop:text-lg leading-[1.2] font-normal text-content-muted"
                >
                  {{ stat.text }}
                </p>
              </div>
            </div>
          </div>

          <NuxtLink
            data-anim="hero-cta"
            to="/contacts"
            class="self-center tablet:self-start inline-flex items-center gap-2 rounded-full bg-surface-green px-6 py-3 text-sm tablet:text-base leading-none font-medium text-accent-green transition-colors hover:bg-accent-green hover:text-bg-main will-change-transform"
          >
            Заказать обратную связь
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
          Логистические услуги позволяют сократить время доставки грузов и
          минимизировать риски потерь и повреждений.
        </p>
        <p>
          Благодаря использованию современных технологий и инновационному
          подходу, компания MiTech может обеспечить высокий уровень сервиса и
          удовлетворить потребности самых требовательных клиентов.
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
        MiTech –
        <span class="title-pill bg-surface-blue-alt text-accent-blue">
          <img
            :src="iconPuzzle"
            alt=""
            class="w-7 h-7 tablet:w-10 tablet:h-10 desktop:w-[52px] desktop:h-[52px]"
          />
          разнообразие
        </span>
        <br />
        услуг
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
                Востребовано
              </span>
              <h3
                class="mt-2 mb-3 tablet:mt-3 tablet:mb-4 text-base tablet:text-xl leading-[1.3] font-bold text-content-main"
              >
                {{ service.title }}
              </h3>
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
            Востребовано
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
          MiTech –
          <span class="title-pill bg-surface-green/60 text-accent-green">
            <img
              :src="iconHandshake"
              alt=""
              class="w-7 h-7 tablet:w-10 tablet:h-10 desktop:w-[52px] desktop:h-[52px]"
            />
            надежная
          </span>
          <br />
          команда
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
        MiTech –
        <span class="title-pill bg-surface-cream text-amber">
          <img
            :src="iconShield"
            alt=""
            class="w-7 h-7 tablet:w-10 tablet:h-10 desktop:w-[52px] desktop:h-[52px]"
          />
          гарантия
        </span>
        <br />
        безопасности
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
        MiTech –
        <span class="title-pill bg-surface-blue-alt text-accent-blue">
          <img
            :src="iconSmile"
            alt=""
            class="w-7 h-7 tablet:w-10 tablet:h-10 desktop:w-[52px] desktop:h-[52px]"
          />
          довольные
        </span>
        <br />
        клиенты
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
                  :alt="client.name"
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
                  rel="noopener"
                  class="block mb-1 tablet:mb-2 text-base tablet:text-xl leading-[26px] font-bold"
                >
                  {{ client.website }}
                </a>
                <p
                  class="text-sm tablet:text-base leading-snug tablet:leading-[26px] font-normal"
                >
                  {{ client.contacts }}
                </p>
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
              <NuxtLink to="/contacts" class="underline">Контакты</NuxtLink>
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
import { ref, onMounted, onUnmounted } from "vue";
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
  title: "Организация грузоперевозок логистической компанией MiTech",
  meta: [
    {
      name: "description",
      content:
        "Предоставляем грузоперевозки по России, Беларуси и странам СНГ. Работаем с негабаритными, опасными, сборными грузами и посылками, требующими особый температурный режим. Организуем автомобильную грузовую доставку «под ключ». Свой автопарк автомобилей",
    },
    {
      name: "keywords",
      content:
        "транспортные услуги, организация грузоперевозок, оказание транспортных услуг, услуги грузоперевозок, транспортные перевозки услуги, услуги международные грузоперевозки, международные транспортные услуги",
    },
  ],
});

const clients = Object.values(sliderClients);
const clientImg = (img) => `/${img.replace(/^\.\//, "")}`;

const stats = [
  {
    title: "Нам 13 лет",
    text: "Чтобы персонализировать веб-браузер, используйте темы, ночной режим и другие параметры.",
  },
  { title: "150+ маршрутов" },
  { title: "5 тонн доставленных грузов ежемесячно" },
];

const serviceText =
  "Мы специализируемся на организации автогрузоперевозок по странам СНГ. Наш опыт и обширная сеть партнеров позволяют нам осуществлять транспортировки различных видов грузов – от малогабаритных до крупногабаритных. Независимо от вашего бизнеса, мы найдем оптимальное для вас решение.";

const services = [
  {
    to: "/services/transportation",
    title: "Международные грузоперевозки",
    text: serviceText,
    link: "Подробнее о грузоперевозках",
    cardClass: "bg-surface-blue-alt",
    accentClass: "text-accent-blue",
  },
  {
    to: "/services/freight-forwarding",
    title: "Экспедирование грузов",
    text: serviceText,
    link: "Подробнее об экспедировании",
    cardClass: "bg-surface-cream",
    accentClass: "text-amber",
  },
  {
    to: "/services/software-development",
    title: "Разработка ПО для управления автопарком из электромобилей",
    text: "Мы разрабатываем программные комплексы для ведения автоматизации учета электромобилей в автопарках юридических лиц.",
    link: "Подробнее о разработке ПО",
    cardClass: "bg-surface-green",
    accentClass: "text-accent-green",
  },
];

const teamSlides = [
  {
    number: "1",
    img: teamParking,
    alt: "Парковка с грузовыми автомобилями MiTech",
    text: 'Транспортно-экспедиторская компания "MiTech" – ваш надежный партнер в сфере международных грузоперевозок и экспедирования грузов, на протяжении 13 лет.',
  },
  {
    number: "2",
    img: teamSlide2,
    alt: "Международные автомобильные маршруты MiTech",
    text: "Обеспечиваем комплексное обслуживание грузовых автоперевозок, прозрачную систему управления и эффективные решения для вашего бизнеса",
  },
  {
    number: "3",
    img: teamSlide3,
    alt: "Команда водителей и специалистов MiTech",
    text: "90% наших клиентов возвращаются к нам с новыми заказами или рекомендуют нас своим деловым партнерам, благодаря налаженным процессам и высокому уровню сервиса.",
  },
];

const safetyCards = [
  {
    tag: "Крупногабаритные грузы",
    text: "Безопасная доставка крупных грузов.",
    to: "/services/transportation",
    dark: true,
    img: illustrationDelivery,
    imgAlt: "Доставка крупногабаритных грузов",
  },
  {
    tag: "Техника",
    text: "Если вы не нашли описание своего груза, вы можете связаться с нами для уточнения деталей",
    to: "/contacts",
    dark: false,
  },
  {
    tag: "Товары народного потребления",
    text: "Мы обещаем надежность и оперативность доставки.",
    to: "/services/transportation",
    dark: true,
    img: illustrationMilk,
    imgAlt: "Молочная продукция",
    imgClass: "-bottom-6 right-12 max-h-[171px] tablet:max-h-[203px]",
    imgDesktopClass: "-bottom-6 right-12 max-h-[212px]",
  },
  {
    tag: "Продукты",
    text: "Будьте уверены, что наши рефрижераторы справятся.",
    to: "/services/transportation",
    dark: false,
  },
];

const faq = [
  {
    question: "Сколько по времени занимают грузоперевозки?",
    answer:
      "Срок зависит от маршрута и вида груза. Точные сроки уточняйте у менеджеров.",
  },
  {
    question: "Какие документы необходимы для перевоза груза?",
    answer:
      "Перечень документов зависит от направления и типа груза. Подробности – у наших менеджеров.",
  },
  {
    question: "Какие расценки у ваших услуг?",
    answer:
      "Стоимость рассчитывается индивидуально. Актуальные цены смотрите на странице «Запрос стоимости».",
  },
  {
    question: "Почему нужно обращаться именно в MiTech?",
    answer: "Мы 13 лет перевозим грузы по России, Беларуси и странам СНГ.",
  },
];

const rootRef = ref(null);
let ctx = null;
let onWindowLoad = null;

onMounted(() => {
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

onUnmounted(() => {
  if (onWindowLoad) {
    window.removeEventListener("load", onWindowLoad);
    onWindowLoad = null;
  }
  ctx?.revert();
  ctx = null;
});
</script>

<style scoped>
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
