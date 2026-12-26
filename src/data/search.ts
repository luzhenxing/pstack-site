import type { SearchItem } from '../types/content'
import { playbooks, principles, skills } from './content'
import { categoryLabel, scenarioLabel } from './taxonomy'
import { plainText } from '../lib/text'
import { locale, translateIn, type Locale } from '../i18n'

/**
 * The index is rebuilt for a locale so result titles, badges and summaries match the UI.
 * Keywords stay bilingual in both locales, so an English term works while browsing in Chinese
 * and a Chinese term still finds its entry while browsing in English.
 */
export function buildSearchIndex(lang: Locale): SearchItem[] {
  const isEn = lang === 'en'
  return [
    ...skills.map<SearchItem>((s) => ({
      type: 'skill',
      slug: s.slug,
      title: isEn ? s.en.label : s.zh.label,
      subtitle: isEn ? s.slug : s.en.label,
      href: `/skills/${s.slug}`,
      badge: s.core
        ? translateIn(lang, '核心 Skill')
        : `Skill · ${translateIn(lang, categoryLabel[s.categories[0]])}`,
      keywords: [
        s.slug,
        s.name,
        s.en.label,
        s.en.tagline,
        s.en.summary,
        s.zh.label,
        ...s.keywords,
        ...s.categories,
        categoryLabel[s.categories[0]],
        translateIn('en', categoryLabel[s.categories[0]]),
      ]
        .join(' ')
        .toLowerCase(),
      summary: plainText(isEn ? s.en.summary : s.zh.summary),
    })),
    ...playbooks.map<SearchItem>((p) => ({
      type: 'playbook',
      slug: p.slug,
      title: isEn ? p.en.label : p.zh.label,
      subtitle: isEn ? p.slug : p.en.label,
      href: `/playbooks/${p.slug}`,
      badge: `Playbook · ${translateIn(lang, scenarioLabel[p.scenario])}`,
      keywords: [
        p.slug,
        p.name,
        p.en.label,
        p.en.tagline,
        p.en.summary,
        p.zh.label,
        ...p.keywords,
        p.scenario,
        scenarioLabel[p.scenario],
        translateIn('en', scenarioLabel[p.scenario]),
      ]
        .join(' ')
        .toLowerCase(),
      summary: plainText(isEn ? p.en.summary : p.zh.summary),
    })),
    ...principles.map<SearchItem>((p) => ({
      type: 'principle',
      slug: p.slug,
      title: isEn ? p.en.title : p.title,
      subtitle: p.slug.replace(/-/g, ' '),
      href: `/principles#principle-${p.slug}`,
      badge: 'Principle',
      keywords: [p.slug, p.title, p.summary, p.practice, p.en.title, p.en.summary, p.en.practice]
        .join(' ')
        .toLowerCase(),
      summary: plainText(isEn ? p.en.summary : p.summary),
    })),
  ]
}

/** Chinese index kept for callers that only need the default (Chinese) catalog. */
export const searchIndex: SearchItem[] = buildSearchIndex('zh')

const indexCache: Partial<Record<Locale, SearchItem[]>> = { zh: searchIndex }

export function getSearchIndex(lang: Locale = locale.value): SearchItem[] {
  const cached = indexCache[lang]
  if (cached) return cached
  const built = buildSearchIndex(lang)
  indexCache[lang] = built
  return built
}

export interface SearchResult extends SearchItem {
  score: number
}

/**
 * 轻量本地检索：标题命中 > 关键词命中 > 摘要命中。
 * 不做分词，中文按子串匹配，英文按小写词匹配；对 82 条内容足够快。
 */
export function searchContent(query: string, limit = 14, lang: Locale = locale.value): SearchResult[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const tokens = q.split(/\s+/).filter(Boolean)
  const results: SearchResult[] = []
  for (const item of getSearchIndex(lang)) {
    const title = `${item.title} ${item.subtitle}`.toLowerCase()
    const summary = item.summary.toLowerCase()
    let score = 0
    for (const token of tokens) {
      let tokenScore = 0
      if (title.includes(token)) tokenScore += 10
      if (`/${item.slug}`.toLowerCase() === token || item.slug.toLowerCase() === token) tokenScore += 16
      if (item.slug.toLowerCase().includes(token)) tokenScore += 6
      if (item.keywords.includes(token)) tokenScore += 5
      if (summary.includes(token)) tokenScore += 2
      if (tokenScore === 0) {
        score = 0
        break
      }
      score += tokenScore
    }
    if (score > 0) results.push({ ...item, score })
  }
  return results.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, limit)
}
