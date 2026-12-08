<template>
  <div class="min-h-screen flex flex-col justify-between bg-bg-main font-primary text-content-main">
    <Header />
    <main class="max-w-container w-full mx-auto px-5 py-16 tablet:px-8 tablet:py-24 desktop:px-4 text-center">
      <div class="max-w-container-narrow mx-auto flex flex-col items-center gap-6">
        <span class="inline-flex items-center rounded-full bg-surface-cream px-4 py-1.5 text-sm font-bold text-amber">
          Ошибка {{ error?.statusCode || 404 }}
        </span>
        <h1 class="text-2xl tablet:text-[40px] leading-[1.1] font-bold">
          Страница не найдена
        </h1>
        <p class="text-base tablet:text-lg text-content-muted max-w-[540px]">
          Возможно, ссылка устарела или страница была перемещена. Вы можете перейти на главную или выбрать нужный раздел ниже.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
          <NuxtLink
            to="/"
            class="inline-flex items-center justify-center rounded-input bg-primary hover:bg-primary-hover px-6 py-3 text-base font-bold text-content-main transition-colors"
          >
            На главную
          </NuxtLink>
          <NuxtLink
            to="/services/transportation"
            class="inline-flex items-center justify-center rounded-input border border-border px-5 py-3 text-base font-medium text-content-main hover:bg-bg-subtle transition-colors"
          >
            Грузоперевозки
          </NuxtLink>
          <NuxtLink
            to="/prices"
            class="inline-flex items-center justify-center rounded-input border border-border px-5 py-3 text-base font-medium text-content-main hover:bg-bg-subtle transition-colors"
          >
            Расчёт стоимости
          </NuxtLink>
          <NuxtLink
            to="/contacts"
            class="inline-flex items-center justify-center rounded-input border border-border px-5 py-3 text-base font-medium text-content-main hover:bg-bg-subtle transition-colors"
          >
            Контакты
          </NuxtLink>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup>
defineProps({
  error: {
    type: Object,
    default: () => ({ statusCode: 404 }),
  },
});

useHead({
  title: "Страница не найдена | MiTech",
  meta: [{ name: "robots", content: "noindex" }],
});
</script>
