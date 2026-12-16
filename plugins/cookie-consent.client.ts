// Управляет запуском GTM в зависимости от согласия на аналитические cookie.
const clearAnalyticsCookies = () => {
  const names = document.cookie.split(';').map((c) => c.split('=')[0].trim())
  const host = location.hostname
  const parts = host.split('.')
  const domains = ['', host, `.${host}`]
  if (parts.length > 2) domains.push(`.${parts.slice(-2).join('.')}`)
  else domains.push(`.${host}`)
  names
    .filter((n) => /^(_ym_|_ga|_gid|_gat|_gcl_|_fbp|yandexuid|yabs-sid|ymex|i$|yuidss)/.test(n) || n === '_ym_uid')
    .forEach((n) => {
      domains.forEach((d) => {
        document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ''}`
      })
    })
}

export default defineNuxtPlugin((nuxtApp) => {
  const { consent, load } = useCookieConsent()
  const gtm = useGtm()

  nuxtApp.hook('app:mounted', () => {
    load()
    watch(
      () => consent.value.analytics,
      (enabled, previous) => {
        if (enabled) {
          gtm?.enable(true)
        } else {
          gtm?.enable(false)
          if (previous) {
            clearAnalyticsCookies()
          }
        }
      },
      { immediate: true },
    )
  })
})
