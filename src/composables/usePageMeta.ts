import { toValue, watchEffect, type MaybeRefOrGetter } from 'vue'
import { t } from '../i18n'

export function usePageMeta(title: MaybeRefOrGetter<string>, description?: MaybeRefOrGetter<string>) {
  watchEffect(() => {
    const pageTitle = toValue(title)
    const siteName = t('pstack 中文指南')
    document.title = pageTitle ? `${pageTitle} · ${siteName}` : `${siteName} · ${t('想走得快，先扎得深')}`
    if (description !== undefined) {
      const meta = document.querySelector('meta[name="description"]')
      if (meta) meta.setAttribute('content', toValue(description))
    }
  })
}
