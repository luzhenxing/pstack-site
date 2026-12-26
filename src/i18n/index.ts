import { readonly, ref } from 'vue'
import { commonEn } from './messages/common'
import { homeEn } from './messages/home'
import { catalogEn } from './messages/catalog'
import { installEn } from './messages/install'

export type Locale = 'zh' | 'en'

export const LOCALE_STORAGE_KEY = 'pstack-locale'

/** All English UI copy, keyed by the Chinese source string used in the templates. */
const enMessages: Record<string, string> = {
  ...commonEn,
  ...homeEn,
  ...catalogEn,
  ...installEn,
}

function isLocale(value: unknown): value is Locale {
  return value === 'zh' || value === 'en'
}

function readStoredLocale(): Locale | null {
  if (typeof window === 'undefined') return null
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    return isLocale(saved) ? saved : null
  } catch {
    return null
  }
}

/** Chinese browsers and systems get Chinese; every other system language falls back to English. */
export function detectSystemLocale(): Locale {
  if (typeof navigator === 'undefined') return 'zh'
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language]
  const preferred = languages.find((item): item is string => typeof item === 'string' && item.trim().length > 0)
  if (!preferred) return 'en'
  return preferred.trim().toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

function initialLocale(): Locale {
  return readStoredLocale() ?? detectSystemLocale()
}

const localeRef = ref<Locale>(initialLocale())
export const locale = readonly(localeRef)

function applyDocumentLocale(next: Locale) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.lang = next === 'zh' ? 'zh-CN' : 'en'
  root.dataset.locale = next
}

function setLocale(next: Locale) {
  if (!isLocale(next)) return
  localeRef.value = next
  applyDocumentLocale(next)
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, next)
  } catch {
    // Storage can be unavailable (private mode or blocked cookies); switching still works for this tab.
  }
}

/** Translate a Chinese UI string into a given locale. `params` fill `{name}` placeholders. */
export function translateIn(lang: Locale, zh: string, params?: Record<string, string | number>): string {
  let output = lang === 'en' ? (enMessages[zh] ?? zh) : zh
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      output = output.replaceAll(`{${key}}`, String(value))
    }
  }
  return output
}

/** Translate a Chinese UI string into the active locale. `params` fill `{name}` placeholders. */
export function t(zh: string, params?: Record<string, string | number>): string {
  return translateIn(localeRef.value, zh, params)
}

export function useI18n() {
  return { locale, setLocale, t }
}

applyDocumentLocale(localeRef.value)

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key !== LOCALE_STORAGE_KEY) return
    const next = event.newValue
    if (isLocale(next)) {
      localeRef.value = next
      applyDocumentLocale(next)
    } else if (next === null) {
      // The stored preference was cleared in another tab: fall back to the system language.
      localeRef.value = detectSystemLocale()
      applyDocumentLocale(localeRef.value)
    }
  })
}
