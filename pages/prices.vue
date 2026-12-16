<template>
  <div class="w-full font-primary text-content-main">
    <form
      class="max-w-container w-full mx-auto px-5 py-5 laptop:px-4 laptop:py-10 flex flex-col gap-5 laptop:gap-8"
      novalidate
      @submit.prevent="submitForm"
    >
      <!-- Заголовок -->
      <div class="flex flex-col items-center gap-3">
        <h1
          class="flex flex-col items-center text-xl laptop:text-[2.5rem] laptop:leading-[1.1] font-bold text-center"
        >
          <span class="sr-only">Расчет стоимости грузоперевозки — </span>
          <span class="flex items-center justify-center gap-1 laptop:gap-2">
            <span>MiTech –</span>
            <span
              class="inline-flex items-center gap-1 laptop:gap-2 rounded-full bg-surface-cream text-amber laptop:text-primary font-semibold pl-2 pr-3 py-1 laptop:px-4 laptop:py-2"
            >
              <img
                src="../assets/svg/prices-page/highlight.svg"
                alt=""
                class="h-7 w-7 laptop:h-[52px] laptop:w-[52px]"
              />
              легкий
            </span>
          </span>
          <span class="-mt-1">расчет</span>
        </h1>
        <p
          class="max-w-container-narrow text-center text-base laptop:text-xl text-content-muted"
        >
          Цены на перевозку быстро меняются, поэтому мы не публикуем прайс.
          Заполните форму — менеджер перезвонит с расчетом в течение часа в
          рабочее время: пн–пт, 08:00–20:00.
        </p>
      </div>

      <div
        class="grid grid-cols-1 laptop:grid-cols-2 gap-5 laptop:gap-8 items-start"
      >
        <!-- Левая колонка: направление + груз -->
        <div class="flex flex-col gap-5 laptop:gap-8">
          <!-- Направление -->
          <section :class="cardClass">
            <div :class="cardHeadClass">
              <span :class="iconBoxClass">
                <img
                  src="../assets/svg/prices-page/location.svg"
                  alt=""
                  class="h-5 w-5"
                />
              </span>
              <h2 :class="cardTitleClass">Направление</h2>
            </div>
            <div :class="cardBodyClass">
              <div
                class="flex flex-col tablet:flex-row tablet:items-start gap-2"
              >
                <label
                  class="flex flex-col gap-2 laptop:gap-1 w-full tablet:w-auto tablet:flex-1 min-w-0"
                >
                  <span :class="labelClass"
                    >Откуда<span class="text-error ml-0.5" aria-hidden="true"
                      >*</span
                    ></span
                  >
                  <span :class="[inputWrapClass, errorBorder('fromCity')]">
                    <img
                      src="../assets/svg/prices-page/pin.svg"
                      alt=""
                      class="h-[18px] w-[14px] shrink-0"
                    />
                    <input
                      v-model="formData.fromCity"
                      type="text"
                      name="fromCity"
                      aria-required="true"
                      placeholder="Введите город"
                      :class="inputClass"
                      @change="v$.fromCity.$touch"
                    />
                  </span>
                  <span v-if="v$.fromCity.$error" :class="errorClass">{{
                    v$.fromCity.$errors[0]?.$message
                  }}</span>
                </label>

                <button
                  type="button"
                  class="self-center tablet:self-auto tablet:mt-[26px] laptop:mt-[30px] h-8 w-8 tablet:h-6 tablet:w-6 shrink-0 flex items-center justify-center rounded-input hover:bg-bg-subtle"
                  aria-label="Поменять города местами"
                  @click="swapCities"
                >
                  <img
                    src="../assets/svg/prices-page/swap.svg"
                    alt=""
                    class="h-4 w-[18px] rotate-90 tablet:rotate-0 transition-transform"
                  />
                </button>

                <label
                  class="flex flex-col gap-2 laptop:gap-1 w-full tablet:w-auto tablet:flex-1 min-w-0"
                >
                  <span :class="labelClass"
                    >Куда<span class="text-error ml-0.5" aria-hidden="true"
                      >*</span
                    ></span
                  >
                  <span :class="[inputWrapClass, errorBorder('toCity')]">
                    <img
                      src="../assets/svg/prices-page/pin.svg"
                      alt=""
                      class="h-[18px] w-[14px] shrink-0"
                    />
                    <input
                      v-model="formData.toCity"
                      type="text"
                      name="toCity"
                      aria-required="true"
                      placeholder="Введите город"
                      :class="inputClass"
                      @change="v$.toCity.$touch"
                    />
                  </span>
                  <span v-if="v$.toCity.$error" :class="errorClass">{{
                    v$.toCity.$errors[0]?.$message
                  }}</span>
                </label>
              </div>
            </div>
          </section>

          <!-- Груз -->
          <section :class="cardClass">
            <div :class="cardHeadClass">
              <span :class="iconBoxClass">
                <img
                  src="../assets/svg/prices-page/cargo.svg"
                  alt=""
                  class="h-5 w-5"
                />
              </span>
              <h2 :class="cardTitleClass">Груз</h2>
            </div>
            <div :class="cardBodyClass">
              <label class="flex flex-col gap-2 laptop:gap-1">
                <span :class="labelClass"
                  >Наименование груза<span
                    class="text-error ml-0.5"
                    aria-hidden="true"
                    >*</span
                  ></span
                >
                <span :class="[inputWrapClass, errorBorder('cargo')]">
                  <input
                    v-model="formData.cargo"
                    type="text"
                    name="cargo"
                    aria-required="true"
                    placeholder="Введите название груза"
                    :class="inputClass"
                    @change="v$.cargo.$touch"
                  />
                </span>
                <span v-if="v$.cargo.$error" :class="errorClass">{{
                  v$.cargo.$errors[0]?.$message
                }}</span>
              </label>

              <div class="grid grid-cols-2 gap-3 laptop:gap-6">
                <label class="flex flex-col gap-2 laptop:gap-1">
                  <span :class="labelClass"
                    >Вес, кг<span class="text-error ml-0.5" aria-hidden="true"
                      >*</span
                    ></span
                  >
                  <span :class="[inputWrapClass, errorBorder('weight')]">
                    <input
                      v-model="formData.weight"
                      type="text"
                      inputmode="decimal"
                      name="weight"
                      aria-required="true"
                      placeholder="Введите вес"
                      :class="inputClass"
                      @change="v$.weight.$touch"
                    />
                  </span>
                  <span v-if="v$.weight.$error" :class="errorClass">{{
                    v$.weight.$errors[0]?.$message
                  }}</span>
                </label>
                <label class="flex flex-col gap-2 laptop:gap-1">
                  <span :class="labelClass">Объем, м3</span>
                  <span :class="inputWrapClass">
                    <input
                      v-model="formData.volume"
                      type="text"
                      inputmode="decimal"
                      name="volume"
                      placeholder="Введите объем"
                      :class="inputClass"
                    />
                  </span>
                </label>
              </div>

              <label class="flex flex-col gap-2 laptop:gap-1">
                <span :class="labelClass">Комментарии</span>
                <textarea
                  v-model="formData.comment"
                  name="comment"
                  placeholder="Любые замечания/пожелания"
                  class="h-24 w-full resize-none rounded-input border border-border-light bg-bg-subtle px-4 py-3 text-base laptop:text-sm font-medium text-content-main outline-none transition-colors placeholder:text-content-light focus:border-primary"
                ></textarea>
              </label>

              <fieldset class="flex flex-col gap-2">
                <legend :class="labelClass" class="mb-2">
                  Дополнительные услуги
                </legend>
                <div
                  class="grid grid-cols-2 gap-x-6 gap-y-2.5 laptop:flex laptop:flex-wrap laptop:gap-x-8 laptop:gap-y-2.5"
                >
                  <div
                    v-for="opt in serviceOptions"
                    :key="opt.key"
                    class="flex"
                  >
                    <input
                      :id="`prices-${opt.key}`"
                      v-model="formData[opt.key]"
                      type="checkbox"
                      class="custom-checkbox"
                      :name="opt.key"
                    />
                    <label
                      :for="`prices-${opt.key}`"
                      class="text-sm font-normal"
                      >{{ opt.label }}</label
                    >
                  </div>
                </div>
              </fieldset>
            </div>
          </section>
        </div>

        <!-- Правая колонка: контакты + согласие + кнопка -->
        <div class="flex flex-col gap-5 laptop:gap-3">
          <section :class="cardClass">
            <div :class="cardHeadClass">
              <span :class="iconBoxClass">
                <img
                  src="../assets/svg/prices-page/contact.svg"
                  alt=""
                  class="h-5 w-5"
                />
              </span>
              <h2 :class="cardTitleClass">Контактные данные</h2>
            </div>
            <div :class="cardBodyClass">
              <div
                class="grid grid-cols-1 mobile:grid-cols-2 gap-x-3 laptop:gap-x-6 gap-y-2"
              >
                <label
                  v-for="f in contactFields"
                  :key="f.key"
                  class="flex flex-col gap-2 laptop:gap-1"
                >
                  <span :class="labelClass"
                    >{{ f.label
                    }}<span
                      v-if="f.required"
                      class="text-error ml-0.5"
                      aria-hidden="true"
                      >*</span
                    ></span
                  >
                  <span :class="[inputWrapClass, errorBorder(f.key)]">
                    <input
                      v-model="formData[f.key]"
                      :type="f.type"
                      :name="f.key"
                      :aria-required="f.required || undefined"
                      :autocomplete="f.autocomplete"
                      :inputmode="f.inputmode"
                      :placeholder="f.placeholder"
                      :class="inputClass"
                      @input="f.key === 'phone' && onPhoneInput($event)"
                      @change="v$[f.key]?.$touch()"
                    />
                  </span>
                  <span v-if="v$[f.key]?.$error" :class="errorClass">{{
                    v$[f.key].$errors[0]?.$message
                  }}</span>
                </label>

                <fieldset class="flex flex-col gap-2">
                  <legend :class="labelClass" class="mb-2">Вид связи</legend>
                  <div class="flex flex-col gap-2.5">
                    <div
                      v-for="opt in contactByOptions"
                      :key="opt.key"
                      class="flex"
                    >
                      <input
                        :id="`prices-${opt.key}`"
                        v-model="formData[opt.key]"
                        type="checkbox"
                        class="custom-checkbox"
                        :name="opt.key"
                      />
                      <label
                        :for="`prices-${opt.key}`"
                        class="text-sm font-normal"
                        >{{ opt.label }}</label
                      >
                    </div>
                  </div>
                </fieldset>
              </div>
            </div>
          </section>

          <div class="flex flex-col gap-5 laptop:gap-3">
            <div>
              <input
                id="prices-consent"
                v-model="formData.checkbox"
                type="checkbox"
                class="custom-checkbox"
                :class="{ 'is-error': v$.checkbox.$error }"
                name="consent"
              />
              <label for="prices-consent" class="text-sm font-medium">
                <span>
                  Я даю согласие на обработку моих персональных данных в
                  соответствии с
                  <a
                    href="/privacy-policy.docx"
                    target="_blank"
                    rel="noopener"
                    class="underline"
                    @click.stop
                  >
                    Политикой в отношении обработки персональных данных
                  </a>
                  и
                  <a
                    href="/personal-data-consent.docx"
                    target="_blank"
                    rel="noopener"
                    class="underline"
                    @click.stop
                  >
                    полным текстом Согласия </a
                  >.
                  <span class="text-error ml-0.5" aria-hidden="true">*</span>
                </span>
              </label>
              <p v-if="v$.checkbox.$error" :class="errorClass" class="mt-1">
                {{ v$.checkbox.$errors[0]?.$message }}
              </p>
            </div>

            <button
              type="submit"
              :disabled="isLoading"
              class="w-full rounded-input px-6 py-4 text-base laptop:text-xl font-bold text-content-main transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-content-main"
              :class="
                isLoading
                  ? 'cursor-not-allowed bg-primary opacity-70'
                  : isButtonDisabled
                    ? 'bg-primary/60 hover:bg-primary-hover'
                    : 'bg-primary hover:bg-primary-hover active:bg-primary-hover'
              "
            >
              {{ isLoading ? "Отправка..." : "Рассчитать стоимость перевозки" }}
            </button>
          </div>
        </div>
      </div>
    </form>

    <!-- Информация о расчёте, сроках и оплате -->
    <section
      class="max-w-container w-full mx-auto px-5 pb-16 laptop:px-4 laptop:pb-24"
    >
      <div
        class="rounded-card bg-surface-cream/50 px-5 py-6 tablet:px-10 tablet:py-8 desktop:px-[52px] desktop:py-10 text-sm leading-[1.4] flex flex-col gap-6"
      >
        <div class="flex flex-col gap-3">
          <h2
            class="text-base tablet:text-lg desktop:text-xl leading-[1.3] tracking-[0.01em] font-bold"
          >
            От чего зависит стоимость перевозки
          </h2>
          <p>
            Итоговая ставка рассчитывается индивидуально по каждой заявке и
            зависит от маршрута, веса и объема груза, необходимого
            температурного режима, срочности подачи транспорта и дополнительных
            услуг — например, охраны груза силами Департамента охраны МВД РБ.
            Таможенное оформление через партнеров уже включено в стоимость.
          </p>
        </div>

        <div class="flex flex-col gap-3">
          <h2
            class="text-base tablet:text-lg desktop:text-xl leading-[1.3] tracking-[0.01em] font-bold"
          >
            Сроки доставки
          </h2>
          <DeliveryTimes />
        </div>

        <div class="flex flex-col gap-3">
          <h2
            class="text-base tablet:text-lg desktop:text-xl leading-[1.3] tracking-[0.01em] font-bold"
          >
            Условия оплаты
          </h2>
          <p>
            Предлагаем гибкие условия оплаты: работаем в удобной для вас валюте,
            без НДС, по предоплате или с отсрочкой платежа. Все условия
            фиксируются в договоре до начала перевозки.
          </p>
        </div>
      </div>
    </section>

    <Transition name="fade">
      <Alert v-if="isAlertShowed" />
    </Transition>
  </div>
</template>

<script setup>
import { useVuelidate } from "@vuelidate/core";
import { required, email, sameAs, helpers } from "@vuelidate/validators";
import { useChallengeV3 } from "vue-recaptcha";
import { handlePhoneInput, isValidPhone } from "~/utils/phone";

// Классы на токенах tailwind.config.js (макет design.fig: «Цены»)
const cardClass =
  "rounded-card border border-border-light bg-bg-main shadow-sm overflow-hidden";
const cardHeadClass =
  "flex items-center gap-4 p-4 laptop:p-6 border-b border-border-light";
const cardBodyClass = "flex flex-col gap-2 p-4 laptop:p-6";
const iconBoxClass =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-input bg-bg-main shadow-md";
const cardTitleClass = "text-base laptop:text-2xl font-bold";
const labelClass = "text-sm laptop:text-base font-bold";
const inputWrapClass =
  "flex items-center gap-2 h-11 px-4 rounded-input border bg-bg-subtle transition-colors focus-within:border-primary";
const inputClass =
  "w-full min-w-0 bg-transparent text-base laptop:text-sm font-medium text-content-main outline-none placeholder:text-content-light";
const errorClass = "text-sm text-error";

const serviceOptions = [
  { key: "temperature", label: "Температурный режим" },
  { key: "convoy", label: "Охрана груза" },
  { key: "insurance", label: "Страхование" },
  { key: "consolidatedCargo", label: "Сборный груз" },
  { key: "adr", label: "АДР" },
];

const contactByOptions = [
  { key: "contactByPhone", label: "Телефон" },
  { key: "contactByEmail", label: "Email" },
];

const contactFields = [
  {
    key: "name",
    label: "ФИО",
    placeholder: "Введите ФИО",
    type: "text",
    required: true,
  },
  {
    key: "phone",
    label: "Телефон",
    placeholder: "Введите телефон",
    type: "tel",
    autocomplete: "tel",
    inputmode: "tel",
    required: true,
  },
  {
    key: "company",
    label: "Компания",
    placeholder: "Введите название компании",
    type: "text",
    required: false,
  },
  {
    key: "address",
    label: "Адрес компании",
    placeholder: "Введите адрес компании",
    type: "text",
    required: false,
  },
  {
    key: "email",
    label: "Email",
    placeholder: "Введите почту",
    type: "text",
    required: true,
  },
];

const isAlertShowed = ref(false);
const isLoading = ref(false);

const initialData = () => ({
  company: "",
  address: "",
  name: "",
  email: "",
  phone: "",
  cargo: "",
  weight: "",
  volume: "",
  // В макете указываются только города; страны оставлены в payload пустыми
  fromCountry: "",
  toCountry: "",
  fromCity: "",
  toCity: "",
  comment: "",
  temperature: false,
  convoy: false,
  insurance: false,
  consolidatedCargo: false,
  adr: false,
  contactByPhone: false,
  contactByEmail: false,
  checkbox: false,
  isContact: false,
});

const formData = reactive(initialData());

// Невидимая reCAPTCHA v3 (ключ — runtimeConfig.public.recaptcha.v3SiteKey),
// токен получаем перед отправкой, как в ContactForm.vue
const { execute: executeRecaptcha } = useChallengeV3("prices_form_submit");

const onPhoneInput = (event) =>
  handlePhoneInput(event, (value) => {
    formData.phone = value;
  });

const rules = computed(() => {
  return {
    name: {
      required: helpers.withMessage("Это поле обязательное", required),
    },
    email: {
      required: helpers.withMessage("Это поле обязательное", required),
      email: helpers.withMessage("e-mail введён некорректно", email),
    },
    phone: {
      required: helpers.withMessage("Это поле обязательное", required),
      format: helpers.withMessage("Неверный формат", isValidPhone),
    },
    cargo: {
      required: helpers.withMessage("Это поле обязательное", required),
    },
    weight: {
      required: helpers.withMessage("Это поле обязательное", required),
    },
    fromCity: {
      required: helpers.withMessage("Это поле обязательное", required),
    },
    toCity: {
      required: helpers.withMessage("Это поле обязательное", required),
    },
    checkbox: {
      sameAs: helpers.withMessage(
        "Для отправки разрешите обработку персональных данных",
        sameAs(true),
      ),
    },
  };
});

const isButtonDisabled = computed(() => {
  const emailPattern = new RegExp("^.+@.+\\..+$");
  return !(
    formData.name &&
    formData.phone &&
    formData.cargo &&
    formData.weight &&
    formData.fromCity &&
    formData.toCity &&
    emailPattern.test(formData.email) &&
    formData.checkbox
  );
});

const v$ = useVuelidate(rules, formData);

const errorBorder = (key) =>
  v$.value[key]?.$error
    ? "border-error"
    : "border-border-light hover:border-primary/60";

function swapCities() {
  [formData.fromCity, formData.toCity] = [formData.toCity, formData.fromCity];
}

async function submitForm() {
  if (isLoading.value) return;
  if (await v$.value.$validate()) {
    isLoading.value = true;
    try {
      const recaptchaToken = await executeRecaptcha();
      await $fetch(
        "https://hgu39dkq4d.execute-api.eu-north-1.amazonaws.com/default/emailSender",
        {
          method: "POST",
          body: JSON.stringify({ ...formData, recaptchaToken }),
        },
      );
      isAlertShowed.value = true;
      Object.assign(formData, initialData());
      v$.value.$reset();
    } catch (error) {
    } finally {
      isLoading.value = false;
      setTimeout(() => (isAlertShowed.value = false), 2000);
    }
  }
}

useSeo({
  title: "Расчет стоимости грузоперевозки Беларусь — Россия | MiTech",
  description:
    "Рассчитайте стоимость грузоперевозки Беларусь — Россия: укажите маршрут, вес и объем груза, температурный режим. Менеджер MiTech подготовит предложение.",
  jsonLd: breadcrumbJsonLd([
    { name: "Главная", path: "/" },
    { name: "Расчёт стоимости", path: "/prices" },
  ]),
});
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
