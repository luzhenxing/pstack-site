<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { skills } from '../data/content'
import { categoryLabel } from '../data/taxonomy'
import type { CategoryId } from '../types/content'
import { usePageMeta } from '../composables/usePageMeta'
import { locale, t } from '../i18n'
import SkillCard from '../components/SkillCard.vue'

usePageMeta(
  () => t('全部 Skills'),
  () =>
    t(
      'pstack 的 {n} 个工程技能中文精讲，按核心工作流、开发与架构、评审与验证、理解与写作、多代理并行、元技能分类浏览。',
      { n: skills.length },
    ),
)

const route = useRoute()
const router = useRouter()

const categoryOrder = Object.keys(categoryLabel) as CategoryId[]
type FilterCategory = 'all' | CategoryId

function firstQueryValue(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

const query = ref(firstQueryValue(route.query.q))
const coreOnly = ref(route.query.core === '1')
let writeTimer: number | undefined
let composing = false
const pendingKeys = new Set<string>()

const heroTitle = computed(() =>
  t('{n} 个技能，<br /><span class="em-word">按需取用</span>。', { n: skills.length }),
)

const activeCategory = computed<FilterCategory>(() => {
  const c = route.query.category
  if (typeof c === 'string' && categoryOrder.includes(c as CategoryId)) return c as CategoryId
  return 'all'
})

const categoryCounts = computed<Record<FilterCategory, number>>(() => {
  const counts: Record<FilterCategory, number> = { all: skills.length } as Record<FilterCategory, number>
  for (const cat of categoryOrder) {
    counts[cat] = skills.filter((s) => s.categories.includes(cat)).length
  }
  return counts
})

const coreCount = computed(() => skills.filter((s) => s.core).length)

const tokens = computed(() => query.value.trim().toLowerCase().split(/\s+/).filter(Boolean))

const filtered = computed(() => {
  return skills.filter((skill) => {
    if (activeCategory.value !== 'all' && !skill.categories.includes(activeCategory.value)) return false
    if (coreOnly.value && !skill.core) return false
    if (!tokens.value.length) return true
    const haystack = [
      skill.slug,
      skill.zh.label,
      skill.zh.tagline,
      skill.zh.summary,
      skill.en.label,
      skill.en.tagline,
      skill.en.summary,
      ...skill.keywords,
      ...skill.categories,
    ]
      .join(' ')
      .toLowerCase()
    return tokens.value.every((token) => haystack.includes(token))
  })
})

const isFiltered = computed(() => activeCategory.value !== 'all' || coreOnly.value || tokens.value.length > 0)

function countLabel(n: number): string {
  return n === 1 ? t('1 个结果') : t('{n} 个结果', { n })
}

const resultSummary = computed(() => {
  if (!isFiltered.value) return t('全部 {n} 个技能', { n: skills.length })
  if (!filtered.value.length) return t('没有匹配的技能')
  const parts: string[] = []
  if (activeCategory.value !== 'all') parts.push(t(categoryLabel[activeCategory.value]))
  if (coreOnly.value) parts.push(t('核心'))
  if (query.value.trim()) parts.push(t('“{q}”', { q: query.value.trim() }))
  parts.push(countLabel(filtered.value.length))
  return parts.join(' · ')
})

function setCategory(cat: FilterCategory) {
  writeFilters(cat, query.value, coreOnly.value)
}

function filterKey(cat: FilterCategory, q: string, core: boolean): string {
  return `${cat}|${q}|${core ? '1' : '0'}`
}

function routeFilterKey(): string {
  return filterKey(activeCategory.value, firstQueryValue(route.query.q).trim(), route.query.core === '1')
}

function writeFilters(cat: FilterCategory, q: string, core: boolean) {
  if (writeTimer !== undefined) {
    window.clearTimeout(writeTimer)
    writeTimer = undefined
  }
  const text = q.trim()
  const next = { ...route.query }
  if (cat === 'all') delete next.category
  else next.category = cat
  if (text) next.q = text
  else delete next.q
  if (core) next.core = '1'
  else delete next.core

  const key = filterKey(cat, text, core)
  if (routeFilterKey() === key && pendingKeys.size === 0) return
  pendingKeys.add(key)
  void router.replace({ query: next }).finally(() => pendingKeys.delete(key))
}

function scheduleQueryWrite() {
  if (composing) return
  if (writeTimer !== undefined) window.clearTimeout(writeTimer)
  writeTimer = window.setTimeout(() => {
    writeTimer = undefined
    writeFilters(activeCategory.value, query.value, coreOnly.value)
  }, 180)
}

function onCompositionStart() {
  composing = true
}

function onCompositionEnd() {
  composing = false
  scheduleQueryWrite()
}

function onCoreChange(event: Event) {
  coreOnly.value = (event.target as HTMLInputElement).checked
  writeFilters(activeCategory.value, query.value, coreOnly.value)
}

function syncFromRoute() {
  const key = routeFilterKey()
  if (pendingKeys.has(key)) {
    pendingKeys.delete(key)
    return
  }
  if (writeTimer !== undefined) {
    window.clearTimeout(writeTimer)
    writeTimer = undefined
  }
  const routeQ = firstQueryValue(route.query.q)
  if (query.value.trim() !== routeQ) query.value = routeQ
  const routeCore = route.query.core === '1'
  if (coreOnly.value !== routeCore) coreOnly.value = routeCore
}

function resetFilters() {
  query.value = ''
  coreOnly.value = false
  writeFilters('all', '', false)
}

watch(() => [route.query.category, route.query.q, route.query.core], syncFromRoute)
onBeforeUnmount(() => {
  if (writeTimer !== undefined) window.clearTimeout(writeTimer)
})
</script>

<template>
  <div class="skills-view">
    <header class="page-head">
      <div class="wrap">
        <p class="page-kicker reveal reveal-1"><RouterLink to="/">{{ t('首页') }}</RouterLink><span aria-hidden="true">/</span>Skills</p>
        <div class="page-head-grid">
          <div>
            <h1 class="page-title reveal reveal-2" v-html="heroTitle"></h1>
          </div>
          <div class="page-head-side reveal reveal-3">
            <p>
              {{ t('每个 Skill 是一件「把事情做对」的方法工具。它们都在 Cursor 里以斜杠命令调用。不确定从哪开始？先读主入口') }}
              <RouterLink to="/skills/poteto-mode" class="inline-link">/poteto-mode</RouterLink><template v-if="locale === 'zh'">。</template>
            </p>
            <div class="page-head-stats">
              <div><strong>{{ skills.length }}</strong><span>Skills</span></div>
              <div><strong>{{ coreCount }}</strong><span>{{ t('核心技能') }}</span></div>
              <div><strong>{{ categoryOrder.length }}</strong><span>{{ t('类别') }}</span></div>
            </div>
          </div>
        </div>
      </div>
    </header>

    <section class="catalog-section" :aria-label="t('技能目录')">
      <div class="wrap">
        <div class="filter-panel">
          <div class="filter-row">
            <span class="filter-label">{{ t('按类别') }}</span>
            <div class="filter-chips" role="group" :aria-label="t('按类别筛选')">
              <button
                type="button"
                class="filter-chip"
                :class="{ 'is-active': activeCategory === 'all' }"
                :aria-pressed="activeCategory === 'all'"
                @click="setCategory('all')"
              >
                {{ t('全部') }} <span>{{ categoryCounts.all }}</span>
              </button>
              <button
                v-for="cat in categoryOrder"
                :key="cat"
                type="button"
                class="filter-chip"
                :class="{ 'is-active': activeCategory === cat }"
                :aria-pressed="activeCategory === cat"
                @click="setCategory(cat)"
              >
                {{ t(categoryLabel[cat]) }} <span>{{ categoryCounts[cat] }}</span>
              </button>
            </div>
          </div>
          <div class="filter-row filter-row--tools">
            <label class="catalog-search">
              <span class="sr-only">{{ t('在 Skills 中搜索') }}</span>
              <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="8.6" cy="8.6" r="5.4" stroke="currentColor" stroke-width="1.6" />
                <path d="M12.8 12.8l4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
              </svg>
              <input
                v-model="query"
                type="search"
                :placeholder="t('筛选技能：名称、slug、关键词…')"
                autocomplete="off"
                spellcheck="false"
                @input="scheduleQueryWrite"
                @compositionstart="onCompositionStart"
                @compositionend="onCompositionEnd"
              />
            </label>
            <label class="filter-toggle">
              <input v-model="coreOnly" type="checkbox" @change="onCoreChange" />
              <span class="toggle-track" aria-hidden="true"><span class="toggle-thumb"></span></span>
              <span class="toggle-text">{{ t('只看核心') }} <em>{{ coreCount }}</em></span>
            </label>
          </div>
        </div>

        <div class="catalog-status" aria-live="polite">
          <p class="catalog-status-text">{{ resultSummary }}</p>
          <button v-if="isFiltered" type="button" class="catalog-reset" @click="resetFilters">{{ t('清除筛选') }} <span aria-hidden="true">×</span></button>
        </div>

        <div v-if="filtered.length" class="skill-grid skill-grid--catalog">
          <SkillCard v-for="(skill, i) in filtered" :key="skill.slug" :skill="skill" :index="i + 1" />
        </div>

        <div v-else class="empty-state">
          <span class="empty-mark" aria-hidden="true">∅</span>
          <h2>{{ t('这组条件下没有技能') }}</h2>
          <p>{{ t('试试更短的关键词或切换类别。全部 {n} 个技能都在这里，只是被筛选条件暂时藏起来了。', { n: skills.length }) }}</p>
          <button type="button" class="btn btn-primary" @click="resetFilters">{{ t('清除全部筛选') }} <span aria-hidden="true">→</span></button>
        </div>

        <div class="catalog-foot">
          <div>
            <p class="catalog-foot-kicker">{{ t('不知道先读哪个？') }}</p>
            <p class="catalog-foot-title">{{ t('从主入口读懂整套工作流。') }}</p>
          </div>
          <RouterLink to="/skills/poteto-mode" class="btn btn-dark">
            {{ t('读 /poteto-mode 精讲') }}
            <span aria-hidden="true">→</span>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
