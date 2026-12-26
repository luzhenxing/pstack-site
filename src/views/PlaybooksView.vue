<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { playbooks } from '../data/content'
import { scenarioLabel } from '../data/taxonomy'
import type { ScenarioId } from '../types/content'
import { usePageMeta } from '../composables/usePageMeta'
import { t } from '../i18n'
import PlaybookCard from '../components/PlaybookCard.vue'

usePageMeta(
  () => t('全部 Playbooks'),
  () =>
    t(
      'pstack 的 {n} 条端到端任务流程：修 bug、调查性能、做新功能、重构、全自动交付、接手会话……按任务场景找到该走的路。',
      { n: playbooks.length },
    ),
)

const route = useRoute()
const router = useRouter()
const query = ref('')

const scenarioOrder = Object.keys(scenarioLabel) as ScenarioId[]
type FilterScenario = 'all' | ScenarioId

const heroTitle = computed(() =>
  t('{n} 条流程，<br /><span class="em-word">按事找路</span>。', { n: playbooks.length }),
)

const activeScenario = computed<FilterScenario>(() => {
  const s = route.query.scenario
  if (typeof s === 'string' && scenarioOrder.includes(s as ScenarioId)) return s as ScenarioId
  return 'all'
})

const scenarioCounts = computed<Record<FilterScenario, number>>(() => {
  const counts: Record<FilterScenario, number> = { all: playbooks.length } as Record<FilterScenario, number>
  for (const scenario of scenarioOrder) {
    counts[scenario] = playbooks.filter((p) => p.scenario === scenario).length
  }
  return counts
})

const tokens = computed(() => query.value.trim().toLowerCase().split(/\s+/).filter(Boolean))

const filtered = computed(() => {
  return playbooks.filter((p) => {
    if (activeScenario.value !== 'all' && p.scenario !== activeScenario.value) return false
    if (!tokens.value.length) return true
    const haystack = [
      p.slug,
      p.zh.label,
      p.zh.tagline,
      p.zh.summary,
      p.en.label,
      p.en.tagline,
      p.en.summary,
      ...p.keywords,
      scenarioLabel[p.scenario],
    ]
      .join(' ')
      .toLowerCase()
    return tokens.value.every((token) => haystack.includes(token))
  })
})

const isFiltered = computed(() => activeScenario.value !== 'all' || tokens.value.length > 0)

function countLabel(n: number): string {
  return n === 1 ? t('1 个结果') : t('{n} 个结果', { n })
}

const resultSummary = computed(() => {
  if (!isFiltered.value) return t('全部 {n} 条流程', { n: playbooks.length })
  if (!filtered.value.length) return t('没有匹配的流程')
  const parts: string[] = []
  if (activeScenario.value !== 'all') parts.push(t(scenarioLabel[activeScenario.value]))
  if (query.value.trim()) parts.push(t('“{q}”', { q: query.value.trim() }))
  parts.push(countLabel(filtered.value.length))
  return parts.join(' · ')
})

function setScenario(scenario: FilterScenario) {
  const next = { ...route.query }
  if (scenario === 'all') delete next.scenario
  else next.scenario = scenario
  void router.replace({ query: next })
}

function resetFilters() {
  query.value = ''
  if (activeScenario.value !== 'all') setScenario('all')
}
</script>

<template>
  <div class="playbooks-view">
    <header class="page-head page-head--warm">
      <div class="wrap">
        <p class="page-kicker reveal reveal-1"><RouterLink to="/">{{ t('首页') }}</RouterLink><span aria-hidden="true">/</span>Playbooks</p>
        <div class="page-head-grid">
          <div>
            <h1 class="page-title reveal reveal-2" v-html="heroTitle"></h1>
          </div>
          <div class="page-head-side reveal reveal-3">
            <p>
              {{ t('Skill 回答「怎么做一件事」，Playbook 回答「面对这类任务，按什么顺序做」。它们由') }}
              <RouterLink to="/skills/poteto-mode" class="inline-link">/poteto-mode</RouterLink>
              {{ t('按任务路由，也可以直接阅读流程再动手。') }}
            </p>
            <div class="page-head-stats">
              <div><strong>{{ playbooks.length }}</strong><span>Playbooks</span></div>
              <div><strong>{{ scenarioOrder.length }}</strong><span>{{ t('任务场景') }}</span></div>
              <div><strong>1</strong><span>{{ t('主入口路由') }}</span></div>
            </div>
          </div>
        </div>
      </div>
    </header>

    <section class="catalog-section" :aria-label="t('Playbooks 目录')">
      <div class="wrap">
        <div class="filter-panel">
          <div class="filter-row">
            <span class="filter-label">{{ t('按场景') }}</span>
            <div class="filter-chips" role="group" :aria-label="t('按场景筛选')">
              <button
                type="button"
                class="filter-chip"
                :class="{ 'is-active': activeScenario === 'all' }"
                :aria-pressed="activeScenario === 'all'"
                @click="setScenario('all')"
              >
                {{ t('全部') }} <span>{{ scenarioCounts.all }}</span>
              </button>
              <button
                v-for="scenario in scenarioOrder"
                :key="scenario"
                type="button"
                class="filter-chip"
                :class="{ 'is-active': activeScenario === scenario }"
                :aria-pressed="activeScenario === scenario"
                @click="setScenario(scenario)"
              >
                {{ t(scenarioLabel[scenario]) }} <span>{{ scenarioCounts[scenario] }}</span>
              </button>
            </div>
          </div>
          <div class="filter-row filter-row--tools">
            <label class="catalog-search">
              <span class="sr-only">{{ t('在 Playbooks 中搜索') }}</span>
              <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="8.6" cy="8.6" r="5.4" stroke="currentColor" stroke-width="1.6" />
                <path d="M12.8 12.8l4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
              </svg>
              <input v-model="query" type="search" :placeholder="t('筛选流程：比如 性能、重构、交付…')" autocomplete="off" spellcheck="false" />
            </label>
            <p class="filter-hint"><code>/poteto-mode</code> {{ t('会自动选出合适的流程') }}</p>
          </div>
        </div>

        <div class="catalog-status" aria-live="polite">
          <p class="catalog-status-text">{{ resultSummary }}</p>
          <button v-if="isFiltered" type="button" class="catalog-reset" @click="resetFilters">{{ t('清除筛选') }} <span aria-hidden="true">×</span></button>
        </div>

        <div v-if="filtered.length" class="playbook-grid">
          <PlaybookCard v-for="(playbook, i) in filtered" :key="playbook.slug" :playbook="playbook" :index="i + 1" />
        </div>

        <div v-else class="empty-state">
          <span class="empty-mark" aria-hidden="true">∅</span>
          <h2>{{ t('没有找到对应的流程') }}</h2>
          <p>{{ t('换个更短的关键词，或者回到全部流程看看。也可以直接在主入口里描述你的任务。') }}</p>
          <button type="button" class="btn btn-primary" @click="resetFilters">{{ t('清除全部筛选') }} <span aria-hidden="true">→</span></button>
        </div>

        <div class="catalog-foot">
          <div>
            <p class="catalog-foot-kicker">{{ t('读完流程，再看看方法') }}</p>
            <p class="catalog-foot-title">{{ t('每个 Playbook 都会调用这些 Skills。') }}</p>
          </div>
          <RouterLink to="/skills" class="btn btn-dark">
            {{ t('浏览全部 Skills') }}
            <span aria-hidden="true">→</span>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
