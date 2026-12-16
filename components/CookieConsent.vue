<template>
  <div>
    <!-- Баннер -->
    <section
      v-if="ready && !consent.decided && !settingsOpen"
      role="dialog"
      aria-label="Использование файлов cookie"
      class="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-container-narrow rounded-card border border-border-light bg-bg-main p-4 font-primary text-content-main shadow-[0_4px_24px_rgba(0,0,0,0.12)] tablet:inset-x-5 tablet:bottom-5 tablet:p-5"
    >
      <div
        class="flex flex-col gap-4 laptop:flex-row laptop:items-center laptop:justify-between"
      >
        <p class="text-sm leading-5 text-content-muted">
          Мы используем файлы cookie: технические — для работы сайта и защиты
          форм, аналитические — для анализа посещаемости (Яндекс.Метрика, Google
          Analytics). Аналитические cookie включаются только с вашего согласия.
          <a
            :href="POLICY_URL"
            target="_blank"
            rel="noopener"
            class="underline hover:text-content-main"
          >
            Политика обработки файлов cookie
          </a>
        </p>
        <div
          class="flex shrink-0 flex-col gap-2 mobile:flex-row mobile:items-center"
        >
          <button type="button" :class="btn" @click="acceptAll">Принять</button>
          <button type="button" :class="btn" @click="rejectAll">
            Отказаться
          </button>
          <button
            type="button"
            class="px-2 py-2 text-sm font-medium text-content-muted underline hover:text-content-main"
            @click="openSettings"
          >
            Настроить
          </button>
        </div>
      </div>
    </section>

    <!-- Модальное окно настроек -->
    <div
      v-if="settingsOpen"
      class="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4 font-primary"
      @click.self="closeSettings"
      @keydown.esc="closeSettings"
    >
      <div
        ref="modalRef"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-settings-title"
        tabindex="-1"
        class="max-h-full w-full max-w-container-blog overflow-y-auto rounded-card-lg bg-bg-main p-5 text-content-main outline-none tablet:max-w-[600px] tablet:p-8"
      >
        <h2 id="cookie-settings-title" class="text-xl font-semibold">
          Настройка файлов cookie
        </h2>
        <p class="mt-2 text-sm leading-5 text-content-muted">
          Текущий статус:
          <strong class="text-content-main">{{ statusText }}</strong
          >. Вы можете изменить или отозвать согласие в любой момент.
          <a
            :href="POLICY_URL"
            target="_blank"
            rel="noopener"
            class="underline hover:text-content-main"
          >
            Политика обработки файлов cookie
          </a>
        </p>

        <div class="mt-5 flex flex-col gap-3">
          <div class="rounded-card border border-border-light p-4">
            <div class="flex items-center justify-between gap-4">
              <h3 class="font-semibold">Необходимые (технические) cookie</h3>
              <span class="shrink-0 text-sm font-medium text-accent-green"
                >Всегда активны</span
              >
            </div>
            <p class="mt-2 text-sm leading-5 text-content-muted">
              Обеспечивают работу сайта и защиту форм от спама (Google
              reCAPTCHA). Отключить их нельзя.
            </p>
          </div>

          <div class="rounded-card border border-border-light p-4">
            <div class="flex items-center justify-between gap-4">
              <h3 id="cookie-analytics-label" class="font-semibold">
                Целевые (аналитические) cookie
              </h3>
              <button
                type="button"
                role="switch"
                :aria-checked="analyticsDraft"
                aria-labelledby="cookie-analytics-label"
                class="relative h-6 w-11 shrink-0 rounded-full border border-border transition-colors"
                :class="analyticsDraft ? 'bg-primary' : 'bg-surface-blue'"
                @click="analyticsDraft = !analyticsDraft"
              >
                <span
                  class="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-bg-main shadow transition-transform"
                  :class="analyticsDraft ? 'translate-x-5' : ''"
                />
              </button>
            </div>
            <p class="mt-2 text-sm leading-5 text-content-muted">
              Яндекс.Метрика и Google Analytics — анализ посещаемости и
              улучшение сайта.
            </p>
          </div>
        </div>

        <div
          class="mt-6 flex flex-col gap-2 mobile:flex-row mobile:justify-end"
        >
          <button type="button" :class="btn" @click="closeSettings">
            Закрыть
          </button>
          <button
            type="button"
            :class="btn"
            @click="savePreferences(analyticsDraft)"
          >
            Сохранить
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const POLICY_URL = "/cookie-policy.docx";
const btn =
  "rounded-input border border-border bg-primary px-5 py-2.5 text-sm font-semibold text-content-main transition-colors hover:bg-primary-hover";

const {
  consent,
  ready,
  settingsOpen,
  acceptAll,
  rejectAll,
  savePreferences,
  openSettings,
  closeSettings,
} = useCookieConsent();

const analyticsDraft = ref(false);
const modalRef = ref<HTMLElement | null>(null);

const statusText = computed(() => {
  if (!consent.value.decided)
    return "выбор не сделан (только технические cookie)";
  return consent.value.analytics
    ? "аналитические cookie разрешены"
    : "только технические cookie";
});

watch(settingsOpen, async (open) => {
  if (open) {
    analyticsDraft.value = consent.value.analytics;
    await nextTick();
    modalRef.value?.focus();
  }
});
</script>
