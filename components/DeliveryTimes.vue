<template>
  <div class="overflow-x-auto rounded-input border border-border bg-bg-main">
    <table class="w-full border-collapse text-left text-xs tablet:text-sm leading-[1.4]">
      <thead>
        <tr class="border-b border-border bg-bg-subtle font-bold">
          <th class="px-2.5 py-2.5 tablet:px-4 tablet:py-3">Откуда</th>
          <th class="px-2.5 py-2.5 tablet:px-4 tablet:py-3">Куда</th>
          <th class="px-2.5 py-2.5 tablet:px-4 tablet:py-3 whitespace-nowrap">Срок</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border">
        <tr v-for="row in rows" :key="`${row.from}-${row.to}`">
          <td class="px-2.5 py-2.5 tablet:px-4 tablet:py-3">{{ row.from }}</td>
          <td class="px-2.5 py-2.5 tablet:px-4 tablet:py-3">{{ row.to }}</td>
          <td class="px-2.5 py-2.5 tablet:px-4 tablet:py-3 whitespace-nowrap font-medium">{{ row.term }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
const rows = [
  {
    from: "Гродно, Слуцк, Дятлово, Щучин, Солигорск",
    to: "Москва и Московская область",
    term: "1,5–2 суток",
  },
  {
    from: "Гродно, Слуцк, Дятлово, Щучин, Солигорск",
    to: "Санкт-Петербург",
    term: "1,5–2 суток",
  },
  {
    from: "Гродно, Слуцк, Дятлово, Щучин, Солигорск",
    to: "Воронеж",
    term: "3 суток",
  },
  {
    from: "Москва и МО, Санкт-Петербург, Воронеж",
    to: "Беларусь",
    term: "в те же сроки",
  },
];
</script>
