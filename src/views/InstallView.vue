<script setup lang="ts">
import { computed } from 'vue'
import { siteMeta } from '../data/content'
import { usePageMeta } from '../composables/usePageMeta'
import { locale, t } from '../i18n'
import CommandChip from '../components/CommandChip.vue'

usePageMeta(
  () => t('安装与上手'),
  () => t('怎么安装 pstack：Cursor 一键添加插件，Claude Code 通过插件市场安装；三步配置模型、打开主入口、开始第一个任务。'),
)

/** Punctuation and separators that sit next to inline markup, so they can follow the active locale. */
const period = computed(() => (locale.value === 'zh' ? '。' : '.'))
const listSep = computed(() => (locale.value === 'zh' ? '、' : ', '))
const parenOpen = computed(() => (locale.value === 'zh' ? '（' : ' ('))
const parenClose = computed(() => (locale.value === 'zh' ? '）' : ')'))

const nextReads = computed(() => [
  { to: '/skills/poteto-mode', index: '01', title: t('认识主入口 /poteto-mode'), desc: t('它会读任务、选 Playbook、按需路由 Skills。先读这篇，整套系统的轮廓就清楚了。'), cta: t('读主入口精讲') },
  { to: '/skills/poteto-help', index: '02', title: t('不确定用哪个？找 /poteto-help'), desc: t('它先弄清你想做什么，回答眼前这部分，再递给你一段可以直接输入的话。'), cta: t('了解 /poteto-help') },
  { to: '/playbooks', index: '03', title: t('浏览 22 条任务流程'), desc: t('修 bug、查性能、重构、接管会话……按你手头的事找路。'), cta: t('看全部 Playbooks') },
  { to: '/principles', index: '04', title: t('读读背后的工程原则'), desc: t('比具体命令更持久的东西：怎么理解、怎么验证、怎么取舍。'), cta: t('读 24 条原则') },
])
</script>

<template>
  <div class="install-view">
    <header class="page-head page-head--warm">
      <div class="wrap">
        <p class="page-kicker reveal reveal-1"><RouterLink to="/">{{ t('首页') }}</RouterLink><span aria-hidden="true">/</span>{{ t('安装与上手') }}</p>
        <div class="page-head-grid">
          <div>
            <h1 class="page-title reveal reveal-2">{{ t('把它装进你的') }}<br /><span class="em-word">{{ t('工作流') }}</span>{{ period }}</h1>
          </div>
          <div class="page-head-side reveal reveal-3">
            <p>
              {{ t('在 Cursor 里最快：添加插件、配置模型、用主入口开始。Claude Code 也有官方适配，命令加') }}
              <code>pstack:</code>
              {{ t('前缀。下面是完整步骤和第一次任务的写法。') }}
            </p>
            <div class="page-head-stats">
              <div><strong>2</strong><span>{{ t('支持的宿主') }}</span></div>
              <div><strong>3</strong><span>{{ t('步开始使用') }}</span></div>
              <div><strong>v{{ siteMeta.pluginVersion }}</strong><span>{{ t('本文对应版本') }}</span></div>
            </div>
          </div>
        </div>
      </div>
    </header>

    <div class="wrap install-layout">
      <article class="install-content">
        <!-- 01 Quick start -->
        <section id="quick-start" class="install-section">
          <div class="install-section-head">
            <span class="install-section-num">01</span>
            <div>
              <h2>{{ t('三步上手') }}</h2>
              <p>{{ t('装好之后，真正常用的其实只有两个命令。') }}</p>
            </div>
          </div>

          <div class="quick-steps">
            <div class="quick-step">
              <span class="quick-step-num">1</span>
              <div class="quick-step-body">
                <h3>{{ t('配置你的模型与推理预算') }}</h3>
                <CommandChip command="/setup-pstack" />
                <p>
                  {{ t('选一个推理预算，再选调度、实现、审查等角色用哪些模型。它会检测当前环境可用的模型 slug，确认后写入规则文件。') }}
                </p>
              </div>
            </div>
            <div class="quick-step">
              <span class="quick-step-num">2</span>
              <div class="quick-step-body">
                <h3>{{ t('从主入口开始任何需要严谨的任务') }}</h3>
                <CommandChip command="/poteto-mode" />
                <p>
                  {{ t('在 Cursor 的') }} <code>/</code> {{ t('菜单里先选它，再输入你的任务。它会匹配一条 Playbook，打开待办清单，并在步骤触发时调用相应的 Skills。') }}
                </p>
              </div>
            </div>
            <div class="quick-step">
              <span class="quick-step-num">3</span>
              <div class="quick-step-body">
                <h3>{{ t('其他技能，按情境再用') }}</h3>
                <p>
                  {{ t('大多时候，') }}<code>/poteto-mode</code> {{ t('会在需要时替你调用') }} <code>why</code>{{ listSep }}<code>architect</code>{{ listSep }}<code>tdd</code>{{ listSep }}<code>interrogate</code>{{ listSep }}<code>unslop</code> {{ t('等技能。想单独用一个，或不确定该用哪个时，直接输入命令或找') }}
                  <RouterLink to="/skills/poteto-help" class="inline-link">/poteto-help</RouterLink>{{ period }}
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- 02 Cursor -->
        <section id="cursor" class="install-section">
          <div class="install-section-head">
            <span class="install-section-num">02</span>
            <div>
              <h2>{{ t('在 Cursor 里安装') }}</h2>
              <p>{{ t('一条命令，插件从') }} <code>cursor/plugins</code> {{ t('安装。') }}</p>
            </div>
          </div>

          <div class="install-command-card">
            <span class="install-command-label">Cursor</span>
            <CommandChip command="/add-plugin pstack" />
            <p>{{ t('安装后，在输入框里敲') }} <code>/</code>{{ t('，就能看到') }} <code>/poteto-mode</code> {{ t('等技能。') }}</p>
          </div>

          <div class="tip-card">
            <span class="tip-mark" aria-hidden="true">✳</span>
            <div>
              <h3>{{ t('小技巧：让 /poteto-mode 跨轮持续生效') }}</h3>
              <p>
                {{ t('在') }} <code>/</code> {{ t('菜单里选中技能后，按') }} <kbd>Option</kbd> + <kbd>Enter</kbd>{{ t('（Mac）或') }} <kbd>Alt</kbd> +
                <kbd>Enter</kbd>{{ t('（Windows），把它作为自定义模式开启。它会在每一轮都留在上下文里，直到你退出该模式。直接按') }} <kbd>Enter</kbd> {{ t('只会把技能附加到当前这一条消息。') }}
              </p>
            </div>
          </div>
        </section>

        <!-- 03 Claude Code -->
        <section id="claude-code" class="install-section">
          <div class="install-section-head">
            <span class="install-section-num">03</span>
            <div>
              <h2>{{ t('在 Claude Code 里安装') }}</h2>
              <p>{{ t('通过插件市场添加') }} <code>cursor/plugins</code>{{ t('，再安装 pstack。') }}</p>
            </div>
          </div>

          <div class="install-command-card install-command-card--stacked">
            <span class="install-command-label">Claude Code</span>
            <div class="install-command-list">
              <CommandChip command="/plugin marketplace add cursor/plugins" />
              <CommandChip command="/plugin install pstack@cursor-plugins" />
            </div>
            <p>Claude Code {{ t('安装的是仓库') }} <code>harness/pstack/</code> {{ t('中生成好的副本，包含 README 与指南。') }}</p>
          </div>

          <div class="claude-detail-grid">
            <div class="claude-detail">
              <h3>{{ t('命令加') }} <code>pstack:</code> {{ t('前缀') }}</h3>
              <p>
                Claude Code {{ t('会给插件命令和代理加前缀：') }}<code>/poteto-mode</code> {{ t('写成') }} <code>/pstack:poteto-mode</code>{{ t('，其他技能同理为') }} <code>/pstack:&lt;{{ t('技能名') }}&gt;</code>{{ period }}
              </p>
            </div>
            <div class="claude-detail">
              <h3>{{ t('模型配置写到不同的路径') }}</h3>
              <p>
                {{ t('在 Claude Code 里运行') }} <code>/pstack:setup-pstack</code>{{ t('，模型选择会写入') }} <code>~/.claude/rules/pstack-models.md</code>{{ period }}
              </p>
            </div>
            <div class="claude-detail">
              <h3>{{ t('个别步骤会被跳过') }}</h3>
              <p>
                {{ t('需要 Cursor 专属功能的步骤（例如 bugbot 或 automations），在 Claude Code 中会跳过，并给出一行说明。这是上游适配器的明确行为，不是安装失败。') }}
              </p>
            </div>
            <div class="claude-detail">
              <h3>{{ t('更新与自动更新') }}</h3>
              <p>
                {{ t('Claude Code 对第三方市场默认关闭自动更新，pstack 会停留在你安装的版本。手动更新运行') }}
                <code>claude plugin update pstack@cursor-plugins</code>{{ t('；想开启自动更新，运行') }} <code>/plugin</code>{{ t('，进入') }} <strong>marketplaces</strong> {{ t('标签页，选') }} <code>cursor-plugins</code>{{ t('，再选') }} <strong>enable auto-update</strong>{{ period }}
              </p>
            </div>
          </div>
          <p class="install-source-note">
            {{ t('Claude Code 相关说明来自上游 README 与适配文档；不同版本的行为细节可能有变化，请以你安装的版本为准。') }}
            <a :href="siteMeta.guide" target="_blank" rel="noopener noreferrer">{{ t('上游新手指南') }} <span aria-hidden="true">↗</span></a>
          </p>
        </section>

        <!-- 04 First task -->
        <section id="first-task" class="install-section">
          <div class="install-section-head">
            <span class="install-section-num">04</span>
            <div>
              <h2>{{ t('第一次任务怎么写') }}</h2>
              <p>{{ t('说清目标、约束和怎样算完成。下面是上游 README 里的两个真实示例。') }}</p>
            </div>
          </div>

          <div class="prompt-examples">
            <figure class="prompt-example">
              <figcaption>
                <span class="prompt-example-tag">{{ t('修一个微妙的 bug') }}</span>
                <span class="prompt-example-hint">{{ t('先复现，再修，再验证') }}</span>
              </figcaption>
              <pre><code><span class="prompt-slash">/poteto-mode</span> this pr has a subtle bug where the scroll drifts every 750ms even when idle. repro first, then fix and verify.</code></pre>
              <p>{{ t('这个 PR 有个隐蔽的 bug：即使空闲，滚动位置也每 750ms 漂移一次。先复现，再修复并验证。') }}</p>
            </figure>

            <figure class="prompt-example">
              <figcaption>
                <span class="prompt-example-tag">{{ t('交给它收尾') }}</span>
                <span class="prompt-example-hint">{{ t('明确交付目标与可接受的例外') }}</span>
              </figcaption>
              <pre><code><span class="prompt-slash">/poteto-mode</span> i'm going to bed. land the stack even if ci flakes. i want everything merged by morning.</code></pre>
              <p>{{ t('我要去睡了。即使 CI 偶尔抖动，也把这叠 PR 落地；我希望早上之前全部合并。') }}</p>
            </figure>
          </div>

          <div class="prompt-tips">
            <div>
              <span class="prompt-tip-num">A</span>
              <p><strong>{{ t('先选技能，再写任务。') }}</strong>{{ t('在 Cursor 里先输入') }} <code>/poteto-mode</code>{{ t('，从菜单选中它，再接着写任务。') }}</p>
            </div>
            <div>
              <span class="prompt-tip-num">B</span>
              <p><strong>{{ t('可以配合') }} <code>/loop</code>{{ period }}</strong>{{ t('上游作者提到') }} <code>/poteto-mode</code> {{ t('与 Cursor 的') }} <code>/loop</code> {{ t('配合，适合长时间运行的任务——但退出条件仍要由你定义清楚。') }}</p>
            </div>
            <div>
              <span class="prompt-tip-num">C</span>
              <p><strong>{{ t('卡住了就问。') }}</strong>{{ t('不知道用哪个技能、Playbook 或原则时，输入') }} <code>/poteto-help</code>{{ t('，它会帮你找到下一步该输入什么。') }}</p>
            </div>
          </div>
        </section>

        <!-- 05 Next -->
        <section id="next" class="install-section">
          <div class="install-section-head">
            <span class="install-section-num">05</span>
            <div>
              <h2>{{ t('接下来读什么') }}</h2>
              <p>{{ t('装好了，挑一篇继续。') }}</p>
            </div>
          </div>
          <div class="next-reads">
            <RouterLink v-for="item in nextReads" :key="item.to" :to="item.to" class="next-read-card">
              <span class="next-read-index">{{ item.index }}</span>
              <h3>{{ item.title }}</h3>
              <p>{{ item.desc }}</p>
              <span class="next-read-cta">{{ item.cta }} <span aria-hidden="true">→</span></span>
            </RouterLink>
          </div>
          <p class="install-source-note">
            {{ t('本站内容同步自') }} <code>cursor/plugins</code> {{ t('的') }} <code>pstack</code> v{{ siteMeta.pluginVersion }}{{ parenOpen }}<code>{{ siteMeta.shortCommit }}</code>{{ parenClose }}{{ t('中文说明为整理与翻译，安装与命令以') }} <a :href="siteMeta.upstream" target="_blank" rel="noopener noreferrer">{{ t('上游仓库') }} <span aria-hidden="true">↗</span></a> {{ t('为准。') }}
          </p>
        </section>
      </article>

      <aside class="install-toc" :aria-label="t('本页目录')">
        <div class="install-toc-inner">
          <p class="toc-title">{{ t('本页目录') }}</p>
          <ol class="toc-list">
            <li><a href="#quick-start" class="toc-link"><span class="toc-num">01</span><span>{{ t('三步上手') }}</span></a></li>
            <li><a href="#cursor" class="toc-link"><span class="toc-num">02</span><span>{{ t('在 Cursor 里安装') }}</span></a></li>
            <li><a href="#claude-code" class="toc-link"><span class="toc-num">03</span><span>{{ t('在 Claude Code 里安装') }}</span></a></li>
            <li><a href="#first-task" class="toc-link"><span class="toc-num">04</span><span>{{ t('第一次任务怎么写') }}</span></a></li>
            <li><a href="#next" class="toc-link"><span class="toc-num">05</span><span>{{ t('接下来读什么') }}</span></a></li>
          </ol>
          <div class="install-toc-card">
            <p class="install-toc-card-title">{{ t('刚装好，先读这篇') }}</p>
            <p>{{ t('主入口决定了你 90% 的使用体验。') }}</p>
            <RouterLink to="/skills/poteto-mode" class="text-link">{{ t('读懂 /poteto-mode') }} <span aria-hidden="true">→</span></RouterLink>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>
