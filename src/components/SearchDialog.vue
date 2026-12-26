<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useSearchDialog } from '../composables/useSearchDialog'
import { searchContent, type SearchResult } from '../data/search'
import { useI18n } from '../i18n'

const { open, closeSearch } = useSearchDialog()
const { t, locale } = useI18n()
const router = useRouter()
const query = ref('')
const activeIndex = ref(0)
const inputRef = ref<HTMLInputElement | null>(null)
const listRef = ref<HTMLDivElement | null>(null)
const dialogRef = ref<HTMLDivElement | null>(null)
let previouslyFocused: HTMLElement | null = null
let previousOverflow = ''

const suggestions = computed(() => ['修 bug', '测试', '架构', '重构', '并行', '写作', '交互设计'].map((item) => t(item)))
const popular = computed(() => [
  { label: 'poteto-mode', hint: t('主入口'), slug: 'poteto-mode', type: 'skill' as const },
  { label: t('测试驱动修 bug'), hint: 'tdd', slug: 'tdd', type: 'skill' as const },
  { label: t('多代理审查'), hint: 'interrogate', slug: 'interrogate', type: 'skill' as const },
  { label: t('修 bug 流程'), hint: 'playbook', slug: 'bug-fix', type: 'playbook' as const },
])

const results = computed<SearchResult[]>(() => searchContent(query.value, 16, locale.value))
const hasQuery = computed(() => query.value.trim().length > 0)

watch(results, () => {
  activeIndex.value = 0
})

watch(open, async (isOpen) => {
  if (isOpen) {
    previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    previousOverflow = document.documentElement.style.overflow
    query.value = ''
    activeIndex.value = 0
    document.documentElement.style.overflow = 'hidden'
    await nextTick()
    inputRef.value?.focus({ preventScroll: true })
  } else {
    document.documentElement.style.overflow = previousOverflow
    const target = previouslyFocused
    previouslyFocused = null
    await nextTick()
    if (target?.isConnected) target.focus({ preventScroll: true })
  }
})

watch(
  () => router.currentRoute.value.fullPath,
  () => {
    if (open.value) closeSearch()
  },
)

function choose(item: SearchResult | { slug: string; type: 'skill' | 'playbook' }) {
  closeSearch()
  if (item.type === 'skill') void router.push(`/skills/${item.slug}`)
  else if (item.type === 'playbook') void router.push(`/playbooks/${item.slug}`)
}

function onInputKeydown(e: KeyboardEvent) {
  if (!results.value.length) return
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % results.value.length
    scrollActiveIntoView()
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + results.value.length) % results.value.length
    scrollActiveIntoView()
  } else if (e.key === 'Enter') {
    e.preventDefault()
    const item = results.value[activeIndex.value]
    if (item) choose(item)
  }
}

function scrollActiveIntoView() {
  nextTick(() => {
    const el = listRef.value?.querySelector<HTMLElement>(`[data-index="${activeIndex.value}"]`)
    el?.scrollIntoView({ block: 'nearest' })
  })
}

function onDialogKeydown(e: KeyboardEvent) {
  if (e.key !== 'Tab' || !dialogRef.value) return
  const focusable = Array.from(
    dialogRef.value.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => el.tabIndex >= 0 && el.getClientRects().length > 0 && !el.closest('[aria-hidden="true"]'))
  if (!focusable.length) {
    e.preventDefault()
    return
  }
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  const active = document.activeElement
  if (e.shiftKey) {
    if (active === first || !dialogRef.value.contains(active)) {
      e.preventDefault()
      last.focus()
    }
  } else if (active === last || !dialogRef.value.contains(active)) {
    e.preventDefault()
    first.focus()
  }
}

function onGlobalKeydown(e: KeyboardEvent) {
  const target = e.target as HTMLElement | null
  const typing = !!target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if (open.value) closeSearch()
    else open.value = true
  } else if (e.key === 'Escape' && open.value) {
    e.preventDefault()
    closeSearch()
  } else if (e.key === '/' && !typing && !open.value && !e.ctrlKey && !e.metaKey && !e.altKey) {
    e.preventDefault()
    open.value = true
  }
}

onMounted(() => window.addEventListener('keydown', onGlobalKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onGlobalKeydown)
  document.documentElement.style.overflow = previousOverflow
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="open" class="search-backdrop" @mousedown.self="closeSearch">
        <div
          ref="dialogRef"
          class="search-dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="search-title"
          @keydown="onDialogKeydown"
        >
          <h2 id="search-title" class="sr-only">{{ t('站内搜索') }}</h2>
          <div class="search-input-row">
            <svg width="19" height="19" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="8.6" cy="8.6" r="5.4" stroke="currentColor" stroke-width="1.7" />
              <path d="M12.8 12.8l4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
            </svg>
            <input
              ref="inputRef"
              v-model="query"
              class="search-input"
              type="search"
              :placeholder="t('搜索技能、Playbook 或原则…')"
              autocomplete="off"
              spellcheck="false"
              role="combobox"
              aria-labelledby="search-title"
              aria-haspopup="listbox"
              :aria-expanded="hasQuery"
              :aria-controls="hasQuery ? 'search-results' : undefined"
              aria-autocomplete="list"
              :aria-activedescendant="hasQuery && results.length ? `search-item-${activeIndex}` : undefined"
              @keydown="onInputKeydown"
            />
            <button type="button" class="search-close" :aria-label="t('关闭搜索')" @click="closeSearch">
              <kbd>Esc</kbd>
            </button>
          </div>

          <div v-if="!hasQuery" class="search-empty">
            <div class="search-block">
              <p class="search-block-label">{{ t('试试搜这些') }}</p>
              <div class="search-suggestions">
                <button
                  v-for="s in suggestions"
                  :key="s"
                  type="button"
                  class="search-suggestion"
                  @click="query = s; inputRef?.focus()"
                >
                  {{ s }}
                </button>
              </div>
            </div>
            <div class="search-block">
              <p class="search-block-label">{{ t('从这里开始') }}</p>
              <div class="search-popular">
                <button
                  v-for="item in popular"
                  :key="item.slug"
                  type="button"
                  class="search-popular-item"
                  @click="choose(item)"
                >
                  <span class="search-popular-label">{{ item.label }}</span>
                  <span class="search-popular-hint">{{ item.hint }} ↗</span>
                </button>
              </div>
            </div>
            <p class="search-tip">
              {{ t('共 {n} 条内容，全部在本地检索。中文按关键词、英文按名称与 slug 匹配。', { n: 36 + 22 + 24 }) }}
            </p>
          </div>

          <div
            v-else
            id="search-results"
            ref="listRef"
            class="search-results"
            :role="results.length ? 'listbox' : undefined"
            :aria-label="results.length ? t('搜索结果') : undefined"
          >
            <template v-if="results.length">
              <button
                v-for="(item, i) in results"
                :id="`search-item-${i}`"
                :key="`${item.type}-${item.slug}`"
                :data-index="i"
                type="button"
                role="option"
                tabindex="-1"
                :aria-selected="i === activeIndex"
                class="search-result"
                :class="{ 'is-active': i === activeIndex }"
                @mouseenter="activeIndex = i"
                @click="choose(item)"
              >
                <span class="search-result-icon" :class="`type-${item.type}`" aria-hidden="true">
                  {{ item.type === 'skill' ? 'S' : item.type === 'playbook' ? 'P' : '№' }}
                </span>
                <span class="search-result-main">
                  <span class="search-result-head">
                    <span class="search-result-title">{{ item.title }}</span>
                    <span class="search-result-sub">{{ item.subtitle }}</span>
                  </span>
                  <span class="search-result-summary">{{ item.summary }}</span>
                </span>
                <span class="search-result-badge">{{ item.badge }}</span>
              </button>
            </template>
            <div v-else class="search-no-result" role="status">
              <p class="search-no-result-title">{{ t('没有找到「{q}」', { q: query.trim() }) }}</p>
              <p>{{ t('换个更短的中文或英文关键词试试，比如「测试」「review」「perf」。') }}</p>
            </div>
          </div>

          <div class="search-footer" aria-hidden="true">
            <span><kbd>↑</kbd><kbd>↓</kbd> {{ t('选择') }}</span>
            <span><kbd>↵</kbd> {{ t('打开') }}</span>
            <span><kbd>Esc</kbd> {{ t('关闭') }}</span>
            <span class="search-footer-brand">{{ t('pstack 中文指南') }}</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
