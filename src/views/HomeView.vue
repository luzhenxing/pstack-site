<script setup lang="ts">
import { computed } from 'vue'
import { countByCategory, playbooks, principles, siteMeta, skills } from '../data/content'
import { categoryLabel, scenarioEntries, scenarioLabel } from '../data/taxonomy'
import { usePageMeta } from '../composables/usePageMeta'
import PotatoMark from '../components/PotatoMark.vue'
import SkillCard from '../components/SkillCard.vue'
import CommandChip from '../components/CommandChip.vue'
import { useI18n } from '../i18n'

const { t, locale } = useI18n()

usePageMeta(
  () => (locale.value === 'zh' ? '想走得快，先扎得深' : 'Move fast, go deep'),
  () =>
    locale.value === 'zh'
      ? 'poteto 的 pstack 工程技能中文指南：36 个 Skills、22 条 Playbooks、24 条原则，告诉你什么时候用、怎么用、为什么这样用。'
      : 'An unofficial field guide to poteto’s pstack engineering skills: 36 Skills, 22 Playbooks, and 24 principles — when to use each, how it works, and why it matters.',
)

const coreOrder = ['poteto-mode', 'sharpen', 'interrogate', 'architect', 'tdd', 'swarm', 'why', 'teach']
const coreSkills = computed(() =>
  coreOrder
    .map((slug) => skills.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s)),
)

const scenarios = computed(() =>
  scenarioEntries.map((entry) => {
    const playbook = playbooks.find((p) => p.slug === entry.playbook)
    return {
      slug: entry.playbook,
      icon: entry.icon,
      kicker: playbook ? `${t(entry.label)} · ${t(scenarioLabel[playbook.scenario])}` : t(entry.label),
      title: locale.value === 'en' ? (playbook?.en.label ?? t(entry.label)) : (playbook?.zh.label ?? entry.label),
      blurb: t(entry.prompt),
    }
  }),
)

const creedItems = computed(() =>
  ['先理解，再动手', '深度优先', '让测试说话', '删除也是贡献', '并行探索，顺序整合', '把过程写下来'].map((item) =>
    t(item),
  ),
)

const heroLead = computed(() =>
  t(
    '<strong>pstack</strong> 是 poteto 为 AI 编程准备的一套工程技能：{skills} 个 Skills、{playbooks} 条 Playbooks、{principles} 条原则。这里把它们从英文仓库搬进中文语境，讲清什么时候用、怎么用，以及为什么这样用。',
    {
      skills: totalSkills.value,
      playbooks: totalPlaybooks.value,
      principles: principles.length,
    },
  ),
)

const previewPrinciples = computed(() =>
  principles.slice(0, 6).map((p) => ({
    ...p,
    title: locale.value === 'en' ? p.en.title : p.title,
    summary: locale.value === 'en' ? p.en.summary : p.summary,
  })),
)

const totalSkills = computed(() => skills.length || siteMeta.counts.skills)
const totalPlaybooks = computed(() => playbooks.length || siteMeta.counts.playbooks)
// 译文含 <code> 标签与 &lt;name&gt; 字面量；放进脚本里的 computed，避免模板属性先解码实体导致查不到键。
const claudeNoteHtml = computed(() =>
  t(
    '技能以 <code>/pstack:&lt;name&gt;</code> 调用；设置命令为 <code>/pstack:setup-pstack</code>，模型规则写入 <code>~/.claude/rules/pstack-models.md</code>。',
  ),
)
</script>

<template>
  <div class="home">
    <!-- Hero -->
    <section class="hero" aria-labelledby="hero-title">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <p class="hero-kicker reveal reveal-1">
            <span class="kicker-rule" aria-hidden="true"></span>
            {{ t('非官方中文指南') }}
            <span class="kicker-dot" aria-hidden="true"></span>
            pstack v{{ siteMeta.pluginVersion }}
          </p>
          <h1 id="hero-title" class="hero-title reveal reveal-2">
            <template v-if="locale === 'zh'">
              想走得快，<br />
              <span class="hero-em">先扎得<em>深</em><i aria-hidden="true">。</i></span>
            </template>
            <template v-else>
              Move fast,<br />
              <span class="hero-em">go <em>deep</em><i aria-hidden="true">.</i></span>
            </template>
          </h1>
          <p class="hero-lead reveal reveal-3" v-html="heroLead"></p>
          <div class="hero-actions reveal reveal-4">
            <RouterLink to="/skills/poteto-mode" class="btn btn-primary">
              {{ t('从主入口开始') }}
              <span aria-hidden="true">→</span>
            </RouterLink>
            <RouterLink to="/skills" class="btn btn-ghost">
              {{ t('浏览全部 Skills') }}
              <span aria-hidden="true">↗</span>
            </RouterLink>
          </div>
          <dl class="hero-meta reveal reveal-5">
            <div>
              <dt>{{ t('作者') }}</dt>
              <dd>poteto <span>{{ t('（土豆姐）') }}</span></dd>
            </div>
            <div>
              <dt>{{ t('上游') }}</dt>
              <dd><code>cursor/plugins</code></dd>
            </div>
            <div>
              <dt>{{ t('适配') }}</dt>
              <dd>Cursor · Claude Code</dd>
            </div>
          </dl>
        </div>

        <figure class="strata-figure reveal reveal-3">
          <figcaption class="strata-caption">
            <span class="strata-caption-label">{{ t('深度剖面') }}</span>
            <span class="strata-caption-sub">Depth over surface</span>
          </figcaption>

          <div class="strata-board">
            <div class="strata-ruler" aria-hidden="true">
              <span>0m</span>
              <i></i>
              <i></i>
              <i></i>
              <span>3m</span>
              <i></i>
              <i></i>
              <i></i>
              <span>6m</span>
              <i></i>
              <i></i>
              <i></i>
              <span>9m</span>
            </div>

            <div class="strata-stack">
              <div class="stratum stratum--coping">
                <div class="stratum-head">
                  <span class="stratum-depth">0—1m</span>
                  <span class="stratum-tag">{{ t('表层') }}</span>
                </div>
                <h2 class="stratum-title">Playbook<span>s</span></h2>
                <p class="stratum-en">{{ t('先判断任务类型，再选一条流程。') }}</p>
                <div class="stratum-foot">
                  <span class="stratum-count">{{ totalPlaybooks }}</span>
                  <span class="stratum-unit">{{ t('条流程') }}</span>
                  <span class="stratum-examples">bug-fix · perf-issue · feature</span>
                </div>
              </div>

              <div class="stratum stratum--skills">
                <div class="stratum-head">
                  <span class="stratum-depth">1—5m</span>
                  <span class="stratum-tag">{{ t('方法层') }}</span>
                </div>
                <h2 class="stratum-title">Skill<span>s</span></h2>
                <p class="stratum-en">{{ t('按需路由，把一件事做对的方法。') }}</p>
                <div class="stratum-foot">
                  <span class="stratum-count">{{ totalSkills }}</span>
                  <span class="stratum-unit">{{ t('个技能') }}</span>
                  <span class="stratum-examples">{{ t('从工程习惯到写作、并行与元技能') }}</span>
                </div>
              </div>

              <div class="stratum stratum--bedrock">
                <div class="stratum-orbit" aria-hidden="true"></div>
                <div class="stratum-head">
                  <span class="stratum-depth">5m+</span>
                  <span class="stratum-tag stratum-tag--light">{{ t('基岩') }}</span>
                </div>
                <h2 class="stratum-title">Principle<span>s</span></h2>
                <p class="stratum-en">{{ t('比技能更持久的东西：对代码库的深刻理解。') }}</p>
                <div class="stratum-foot">
                  <span class="stratum-count">{{ principles.length }}</span>
                  <span class="stratum-unit">{{ t('条原则') }}</span>
                  <span class="stratum-examples">{{ t('贯穿所有 Skills 与 Playbooks') }}</span>
                </div>
                <PotatoMark class="stratum-mark" :size="120" />
              </div>
            </div>
          </div>

          <div class="strata-tags" aria-hidden="true">
            <span># {{ t('深度优先') }}</span>
            <span># {{ t('先理解再动手') }}</span>
            <span># {{ t('可验证的小步') }}</span>
          </div>
        </figure>
      </div>

      <p class="hero-ghost" aria-hidden="true">pstack</p>
    </section>

    <!-- Working creeds: a static index instead of a moving marquee, so no item can slide out of view. -->
    <section class="creed-band" :aria-label="t('pstack 的几条工作信条')">
      <div class="wrap creed-band-inner">
        <p class="creed-band-label">
          <span class="creed-band-mark" aria-hidden="true">✳</span>
          <span>{{ t('工作信条') }}</span>
          <em>Working creeds</em>
        </p>
        <ol class="creed-list">
          <li v-for="(item, i) in creedItems" :key="item" class="creed-item">
            <span class="creed-num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="creed-text">{{ item }}</span>
          </li>
        </ol>
      </div>
    </section>

    <!-- Core skills -->
    <section id="core-skills" class="section core-section" aria-labelledby="core-title">
      <div class="wrap">
        <header class="section-head">
          <div class="section-head-main">
            <p class="section-kicker"><span>01</span> {{ t('Skills · 工程技能') }}</p>
            <h2 id="core-title" class="section-title">
              <template v-if="locale === 'zh'">先认识这<span class="em-word">八个</span>技能。</template>
              <template v-else>Meet the <span class="em-word">core eight</span> skills.</template>
            </h2>
          </div>
          <div class="section-head-side">
            <p>
              {{ t('把 poteto 的工作方式拆成可调用的方法。从主入口开始，或跳过它，直接找到你现在需要的那一个。') }}
            </p>
            <RouterLink to="/skills" class="text-link">{{ t('全部 {n} 个 Skills', { n: totalSkills }) }} <span aria-hidden="true">→</span></RouterLink>
          </div>
        </header>

        <div class="skill-grid">
          <template v-for="(skill, i) in coreSkills" :key="skill.slug">
            <SkillCard
              :skill="skill"
              :index="i + 1"
              :variant="skill.slug === 'poteto-mode' ? 'feature' : 'default'"
            />
          </template>
          <RouterLink to="/skills" class="skill-more-tile">
            <span class="skill-more-count">{{ totalSkills - coreSkills.length }}+</span>
            <span class="skill-more-title">
              <template v-if="locale === 'zh'">还有更多<br />按需取用</template>
              <template v-else>More to<br />reach for</template>
            </span>
            <span class="skill-more-arrow" aria-hidden="true">↗</span>
          </RouterLink>
        </div>

        <ul class="category-strip" :aria-label="t('技能分类')">
          <li v-for="(label, key) in categoryLabel" :key="key">
            <span>{{ t(label) }}</span>
            <strong>{{ countByCategory(key as keyof typeof categoryLabel) }}</strong>
          </li>
        </ul>
      </div>
    </section>

    <!-- Playbooks by task -->
    <section id="playbooks" class="section playbook-section" aria-labelledby="playbook-title">
      <div class="wrap">
        <header class="section-head">
          <div class="section-head-main">
            <p class="section-kicker"><span>02</span> {{ t('Playbooks · 任务流程') }}</p>
            <h2 id="playbook-title" class="section-title">
              <template v-if="locale === 'zh'">按任务找<span class="em-word">流程</span>。</template>
              <template v-else>Find a <span class="em-word">workflow</span> by task.</template>
            </h2>
          </div>
          <div class="section-head-side">
            <p
              v-html="
                t(
                  '不知道用哪个技能？先说清楚你遇到的事。Playbooks 是端到端的工作流，通常由 <code>/poteto-mode</code> 按任务路由。',
                )
              "
            ></p>
            <RouterLink to="/playbooks" class="text-link">{{ t('全部 {n} 条 Playbooks', { n: totalPlaybooks }) }} <span aria-hidden="true">→</span></RouterLink>
          </div>
        </header>

        <div class="scenario-grid">
          <RouterLink
            v-for="(item, i) in scenarios"
            :key="item.slug"
            :to="`/playbooks/${item.slug}`"
            class="scenario-tile"
          >
            <div class="scenario-tile-top">
              <span class="scenario-tile-num">0{{ i + 1 }}</span>
              <span class="scenario-tile-icon" :class="`icon-${item.icon}`" aria-hidden="true">
                <template v-if="item.icon === 'bug'">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="7" y="7" width="10" height="13" rx="5" />
                    <path d="M9 7l1.5-2.5M15 7l-1.5-2.5M7 11H3.5M7 15H3.5M7 18l-3 2M17 11h3.5M17 15h3.5M17 18l3 2M12 10v10" />
                  </svg>
                </template>
                <template v-else-if="item.icon === 'gauge'">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M4 17a9 9 0 1116 0" />
                    <path d="M12 14l4.5-4.5" />
                    <circle cx="12" cy="14" r="1.6" />
                    <path d="M4 21h16" />
                  </svg>
                </template>
                <template v-else-if="item.icon === 'spark'">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 3l2.2 6.3L20 12l-5.8 2.7L12 21l-2.2-6.3L4 12l5.8-2.7z" />
                  </svg>
                </template>
                <template v-else-if="item.icon === 'shrink'">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
                    <rect x="9" y="9" width="6" height="6" rx="1" />
                  </svg>
                </template>
                <template v-else-if="item.icon === 'robot'">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="4" y="8" width="16" height="11" rx="3" />
                    <path d="M12 8V4M9 4h6M2.5 12v3M21.5 12v3M9 13v1.5M15 13v1.5M9.5 16.5h5" />
                  </svg>
                </template>
                <template v-else>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 3c1.8 3.2 5.4 4.5 8 4.8-.4 3.2-1.5 6.3-3.6 8.5-1.7 1.8-3.4 2.9-4.4 3.7-1-.8-2.7-1.9-4.4-3.7C5.5 14.1 4.4 11 4 7.8 6.6 7.5 10.2 6.2 12 3z" />
                    <path d="M12 8v7" />
                  </svg>
                </template>
              </span>
            </div>
            <p class="scenario-tile-kicker">{{ item.kicker }}</p>
            <h3 class="scenario-tile-title">{{ item.title }}</h3>
            <p class="scenario-tile-blurb">{{ item.blurb }}</p>
            <div class="scenario-tile-foot">
              <code>{{ item.slug }}</code>
              <span class="scenario-tile-arrow" aria-hidden="true">→</span>
            </div>
          </RouterLink>
        </div>

        <div class="playbook-note">
          <span class="playbook-note-mark" aria-hidden="true">✳</span>
          <p>
            <strong>{{ t('Playbook 和 Skill 有什么不同？') }}</strong>
            {{ t('Skill 是「怎么做某件事」的方法；Playbook 是「面对这类任务，按什么顺序做」。Playbooks 会组合多个 Skills，也会反过来约束它们的使用时机。') }}
          </p>
          <RouterLink to="/playbooks" class="text-link">{{ t('看全部流程') }} <span aria-hidden="true">→</span></RouterLink>
        </div>
      </div>
    </section>

    <!-- Principles preview -->
    <section id="principles-preview" class="section principles-preview" aria-labelledby="principles-title">
      <div class="wrap principles-layout">
        <div class="principles-intro">
          <p class="section-kicker"><span>03</span> {{ t('Principles · 工程原则') }}</p>
          <h2 id="principles-title" class="section-title">
            <template v-if="locale === 'zh'">代码库是<span class="em-word">地基</span>，<br />不是附件。</template>
            <template v-else>The codebase is the <span class="em-word">foundation</span>,<br />not an attachment.</template>
          </h2>
          <p class="principles-lead">
            {{ t('pstack 里最不容易过时的部分，不是某个技能的具体步骤，而是它们共同依赖的判断：先理解再动手，小步可验证，把过程写下来，删掉不必要的东西。') }}
          </p>
          <blockquote class="principles-quote">
            <span class="quote-mark" aria-hidden="true">“</span>
            <p>{{ t('技能会换，模型会换。怎么读代码、怎么验证、怎么取舍，才是能带走的东西。') }}</p>
          </blockquote>
          <RouterLink to="/principles" class="btn btn-dark">
            {{ t('读全部 {n} 条原则', { n: principles.length }) }}
            <span aria-hidden="true">→</span>
          </RouterLink>
        </div>

        <ol class="principle-list">
          <li v-for="p in previewPrinciples" :key="p.slug" class="principle-row">
            <RouterLink :to="`/principles#principle-${p.slug}`" class="principle-row-link">
              <span class="principle-row-num">{{ String(p.index).padStart(2, '0') }}</span>
              <span class="principle-row-main">
                <span class="principle-row-title">{{ p.title }}</span>
                <span class="principle-row-summary">{{ p.summary }}</span>
              </span>
              <span class="principle-row-arrow" aria-hidden="true">↗</span>
            </RouterLink>
          </li>
        </ol>
      </div>
    </section>

    <!-- Install -->
    <section id="install-preview" class="section install-preview" aria-labelledby="install-title">
      <div class="wrap">
        <div class="install-panel">
          <div class="install-main">
            <p class="section-kicker section-kicker--light"><span>04</span> {{ t('Get started · 开始使用') }}</p>
            <h2 id="install-title" class="section-title install-title">
            <template v-if="locale === 'zh'">三步，把它装进你的<span class="em-word">工作流</span>。</template>
            <template v-else>Three steps to make it part of your <span class="em-word">workflow</span>.</template>
            </h2>
            <p
              class="install-lead"
              v-html="
                t(
                  '在 Cursor 里最快：添加插件、配置模型、用主入口开始。Claude Code 也有官方适配，命令加 <code>pstack:</code> 前缀。',
                )
              "
            ></p>
            <RouterLink to="/install" class="btn btn-light">
              {{ t('查看完整安装与上手') }}
              <span aria-hidden="true">→</span>
            </RouterLink>
          </div>

          <div class="install-steps">
            <div class="install-step">
              <span class="install-step-num">01</span>
              <div class="install-step-body">
                <h3>{{ t('在 Cursor 添加插件') }}</h3>
                <CommandChip command="/add-plugin pstack" />
                <p v-html="t('从 <code>cursor/plugins</code> 安装 pstack。')"></p>
              </div>
            </div>
            <div class="install-step">
              <span class="install-step-num">02</span>
              <div class="install-step-body">
                <h3>{{ t('配置调度与审查模型') }}</h3>
                <CommandChip command="/setup-pstack" />
                <p>{{ t('按预算把任务分给合适的模型，写入你的规则文件。') }}</p>
              </div>
            </div>
            <div class="install-step">
              <span class="install-step-num">03</span>
              <div class="install-step-body">
                <h3>{{ t('从主入口开始一件事') }}</h3>
                <CommandChip command="/poteto-mode" />
                <p>{{ t('描述目标，它会读代码库、选 Playbook、按需调用 Skills。') }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="claude-note">
          <div class="claude-note-head">
            <span class="claude-note-badge">Claude Code</span>
            <h3>{{ t('用 Claude Code？只差一点前缀。') }}</h3>
          </div>
          <div class="claude-note-cmds">
            <code>/plugin marketplace add cursor/plugins</code>
            <code>/plugin install pstack@cursor-plugins</code>
          </div>
          <p v-html="claudeNoteHtml"></p>
        </div>
      </div>
    </section>
  </div>
</template>
