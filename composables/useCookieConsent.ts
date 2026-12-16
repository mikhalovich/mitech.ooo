const STORAGE_KEY = 'mitech_cookie_consent'

export interface CookieConsentState {
  necessary: true
  analytics: boolean
  decided: boolean
}

export const useCookieConsent = () => {
  const consent = useState<CookieConsentState>('cookie-consent', () => ({
    necessary: true,
    analytics: false,
    decided: false,
  }))
  // false на сервере и до гидратации — чтобы баннер не мигал
  const ready = useState<boolean>('cookie-consent-ready', () => false)
  const settingsOpen = useState<boolean>('cookie-consent-settings-open', () => false)

  const persist = () => {
    if (!import.meta.client) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(consent.value))
    } catch {
      /* localStorage недоступен — выбор действует до перезагрузки */
    }
  }

  const load = () => {
    if (!import.meta.client) return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        consent.value = {
          necessary: true,
          analytics: parsed.analytics === true,
          decided: parsed.decided === true,
        }
      }
    } catch {
      /* повреждённое значение — считаем, что выбора не было */
    }
    ready.value = true
  }

  const savePreferences = (analytics: boolean) => {
    consent.value = { necessary: true, analytics, decided: true }
    persist()
    settingsOpen.value = false
  }

  const acceptAll = () => savePreferences(true)
  const rejectAll = () => savePreferences(false)
  const openSettings = () => { settingsOpen.value = true }
  const closeSettings = () => { settingsOpen.value = false }

  return { consent, ready, settingsOpen, load, acceptAll, rejectAll, savePreferences, openSettings, closeSettings }
}
