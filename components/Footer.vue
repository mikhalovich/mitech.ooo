<template>
  <footer class="w-full bg-bg-main shadow-[0_-4px_5px_rgba(127,127,127,0.05)]">
    <div
      class="mx-auto max-w-screen-desktop px-5 py-6 font-primary text-base leading-[22px] tablet:px-8 tablet:py-[30px] tablet:text-sm tablet:leading-[19px] desktop:px-0 desktop:py-12 desktop:text-base desktop:leading-[22px]"
    >
      <div
        class="flex flex-col gap-6 tablet:gap-5 desktop:flex-row desktop:items-center desktop:justify-between"
      >
        <div class="flex items-center gap-3">
          <NuxtLink
            class="font-logo text-[28px] leading-[normal] text-content-main tablet:text-5xl"
            to="/"
            >MITech</NuxtLink
          >
          <p class="max-w-[231px] text-sm font-medium leading-5 text-black">
            С 2012 года перевозим грузы между Беларусью и Россией
          </p>
        </div>

        <div
          class="flex flex-col gap-4 tablet:flex-row tablet:items-center tablet:gap-9 desktop:gap-12"
        >
          <div class="flex flex-col gap-0.5">
            <p class="font-medium text-black">Беларусь, г. Гродно, 230005</p>
            <p class="text-content-light">ул. Гаспадарчая, 23/4-1, оф. 205</p>
          </div>

          <a class="flex flex-col gap-0.5" href="mailto:contact@mitech.ooo">
            <span class="font-medium text-black">contact@mitech.ooo</span>
            <span class="text-content-light">Почта для связи</span>
          </a>

          <div class="flex items-center gap-3">
            <div class="flex items-center gap-2">
              <a
                href="https://t.me/+375297827334"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Написать в Telegram"
                class="inline-flex transition-opacity hover:opacity-80"
              >
                <img
                  src="~/assets/svg/app-footer/social-1.svg"
                  alt="Telegram"
                  class="h-[38px] w-[38px] tablet:h-10 tablet:w-10 desktop:h-11 desktop:w-11"
                />
              </a>
              <a
                href="https://wa.me/375297827334"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Написать в WhatsApp"
                class="inline-flex transition-opacity hover:opacity-80"
              >
                <img
                  src="~/assets/svg/app-footer/social-2.svg"
                  alt="WhatsApp"
                  class="h-[38px] w-[38px] tablet:h-10 tablet:w-10 desktop:h-11 desktop:w-11"
                />
              </a>
            </div>
            <a class="flex flex-col gap-0.5" href="tel:+375297827334">
              <span class="font-medium text-black">+375 (29) 782-73-34</span>
              <span class="text-content-light">Пн–Пт, 08:00–20:00</span>
            </a>
          </div>
        </div>
      </div>

      <div
        class="mt-6 flex flex-col gap-3 border-t border-border-light pt-5 text-sm text-content-light tablet:flex-row tablet:flex-wrap tablet:items-center tablet:justify-between"
      >
        <nav
          aria-label="Навигация в подвале"
          class="flex flex-wrap items-center gap-x-5 gap-y-2 font-medium"
        >
          <NuxtLink
            to="/services/transportation"
            class="transition-colors hover:text-content-main"
          >
            Грузоперевозки
          </NuxtLink>
          <NuxtLink
            to="/services/freight-forwarding"
            class="transition-colors hover:text-content-main"
          >
            Экспедирование
          </NuxtLink>
          <NuxtLink
            to="/prices"
            class="transition-colors hover:text-content-main"
          >
            Расчёт стоимости
          </NuxtLink>
          <NuxtLink
            to="/blog"
            class="transition-colors hover:text-content-main"
          >
            Блог
          </NuxtLink>
          <NuxtLink
            to="/contacts"
            class="transition-colors hover:text-content-main"
          >
            Контакты
          </NuxtLink>
        </nav>

        <div class="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>ООО "ЭмАйТех", УНП 591037980</span>
          <a
            href="/privacy-policy.docx"
            target="_blank"
            rel="noopener"
            class="underline transition-colors hover:text-content-main"
          >
            Политика обработки персональных данных
          </a>
          <button
            type="button"
            class="underline transition-colors hover:text-content-main"
            @click="openSettings"
          >
            Настройка файлов cookie
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const { openSettings } = useCookieConsent();
</script>
