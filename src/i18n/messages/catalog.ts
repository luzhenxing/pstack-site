/** Catalog views (Skills, Playbooks), card/detail pages, Principles and NotFound. */
export const catalogEn: Record<string, string> = {
  // Skills listing
  'pstack 的 {n} 个工程技能中文精讲，按核心工作流、开发与架构、评审与验证、理解与写作、多代理并行、元技能分类浏览。':
    'A guide to {n} pstack engineering skills, organized by category: core workflow, build & architecture, review & verification, understanding & writing, parallel agents, and meta & setup.',
  '{n} 个技能，<br /><span class="em-word">按需取用</span>。':
    '{n} skills,<br /><span class="em-word">use on demand</span>.',
  '每个 Skill 是一件「把事情做对」的方法工具。在 Cursor 里大多用斜杠命令调用；需要显式触发的会另外标明，也可以由主入口按需带入。不确定从哪开始？先读主入口':
    'Each Skill is a method for getting something done right. Most are invoked in Cursor as slash commands; ones that need an explicit trigger say so, and the main entry can bring others in as needed. Not sure where to start? Read the main entry first',
  '核心技能': 'Core skills',
  '类别': 'Categories',
  '技能目录': 'Skill catalog',
  '按类别': 'By category',
  '按类别筛选': 'Filter by category',
  '全部': 'All',
  '在 Skills 中搜索': 'Search Skills',
  '筛选技能：名称、slug、关键词…': 'Filter skills: name, slug, keyword…',
  '只看核心': 'Core only',
  '清除筛选': 'Clear filters',
  '1 个结果': '1 result',
  '{n} 个结果': '{n} results',
  '全部 {n} 个技能': 'All {n} skills',
  '没有匹配的技能': 'No matching skills',
  '核心': 'Core',
  '“{q}”': '“{q}”',
  '这组条件下没有技能': 'No skills match these filters',
  '试试更短的关键词或切换类别。全部 {n} 个技能都在这里，只是被筛选条件暂时藏起来了。':
    'Try a shorter keyword or switch categories. All {n} skills are here — the filters are just hiding them for now.',
  '清除全部筛选': 'Clear all filters',
  '不知道先读哪个？': 'Not sure where to begin?',
  '从主入口读懂整套工作流。': 'Start with the main entry to grasp the whole workflow.',
  '读 /poteto-mode 精讲': 'Read the /poteto-mode guide',

  // Playbooks listing
  'pstack 的 {n} 条端到端任务流程：修 bug、调查性能、做新功能、重构、全自动交付、接手会话……按任务场景找到该走的路。':
    'End-to-end task playbooks ({n} in total) for pstack: fixing bugs, investigating performance, building features, refactoring, shipping autonomously, taking over sessions, and more. Find the right path by task scenario.',
  '{n} 条流程，<br /><span class="em-word">按事找路</span>。':
    '{n} playbooks,<br /><span class="em-word">match the task</span>.',
  'Skill 回答「怎么做一件事」，Playbook 回答「面对这类任务，按什么顺序做」。它们由':
    'Skills answer “how to do a thing”; playbooks answer “in what order to do it for this kind of task”. They are routed by ',
  '按任务路由，也可以直接阅读流程再动手。':
    ' based on your task, and you can also read a playbook and follow it yourself.',
  '任务场景': 'Task scenarios',
  '主入口路由': 'Main-entry routes',
  'Playbooks 目录': 'Playbook catalog',
  '按场景': 'By scenario',
  '按场景筛选': 'Filter by scenario',
  '在 Playbooks 中搜索': 'Search Playbooks',
  '筛选流程：比如 性能、重构、交付…': 'Filter playbooks: try performance, refactor, delivery…',
  '会自动选出合适的流程': 'picks the right playbook for you',
  '全部 {n} 条流程': 'All {n} playbooks',
  '没有匹配的流程': 'No matching playbooks',
  '没有找到对应的流程': 'No matching playbooks found',
  '换个更短的关键词，或者回到全部流程看看。也可以直接在主入口里描述你的任务。':
    'Try a shorter keyword, or go back to all playbooks. You can also just describe your task in the main entry.',
  '读完流程，再看看方法': 'Finished the playbook? Explore the methods',
  '每个 Playbook 都会调用这些 Skills。': 'Every playbook draws on these Skills.',

  // Skills & Playbooks detail (shared)
  '面包屑': 'Breadcrumb',
  '阅读语言': 'Reading language',
  '中文精讲': 'Chinese guide',
  'English 原文': 'English original',
  '英文原文': 'English original',
  '未找到技能': 'Skill not found',
  '未找到流程': 'Playbook not found',
  '精讲总览': 'Guide overview',
  '流程总览': 'Playbook overview',
  '在 Cursor 中调用': 'Invoke in Cursor',
  'Claude Code 用': 'For Claude Code',
  '调用方式': 'Invocation',
  '显式斜杠命令': 'Explicit slash command',
  '按需调用': 'Invoked on demand',
  '主要类别': 'Primary category',
  '上游版本': 'Upstream version',
  '触发说明': 'Trigger notes',
  '在 GitHub 看源文件': 'View source on GitHub',
  '本页内容 · 英文原文': 'On this page · English original',
  'Upstream original': 'Upstream original',
  '中文精讲是结构化的解读，不是逐字翻译。': 'The Chinese guide is a structured walkthrough, not a literal translation.',
  '英文原文直接来自上游仓库，按固定提交同步。':
    'The English original comes directly from the upstream repository, synced at a pinned commit.',
  '对比上游原文': 'Compare with upstream',
  '在 GitHub 查看': 'View on GitHub',
  '基于上游 {path} 整理': 'Curated from upstream {path}',
  '英文原文 · 未翻译 · 来自 cursor/plugins': 'English original · untranslated · from cursor/plugins',
  '下面直接渲染上游': 'Below is the upstream English Markdown original from',
  '的英文 Markdown 原文。中文精讲是本站整理的结构化导读；两者内容范围不同，遇到细节差异请以原文为准。':
    ' (untranslated). The Chinese guide is a structured introduction curated by this site; the two cover different scopes, so where details differ, trust the original.',
  '关于这篇内容': 'About this content',
  '英文原文版权归原作者所有，本站按固定提交同步展示。':
    'The English original belongs to its original authors; this site displays it synced at a pinned commit.',
  '中文精讲由本站基于上游 {commit} 的原文整理，方便理解，不替代原文。':
    'This Chinese guide was curated by this site from the upstream original at {commit} to make it easier to follow; it does not replace the original.',
  'GitHub 源文件': 'Source file on GitHub',
  '已经是第一个技能': 'This is already the first skill',
  '已经是最后一个技能': 'This is already the last skill',
  '已经是第一条流程': 'This is already the first playbook',
  '已经是最后一条流程': 'This is already the last playbook',
  '没有找到技能': 'Skill not found',
  '没有找到流程': 'Playbook not found',
  '它可能还没同步进来，或者名字拼写有出入。去全部 Skills 里找找看。':
    'It may not be synced yet, or the name might be slightly different. Try browsing all Skills.',
  '它可能还没同步进来，或者名字拼写有出入。去全部 Playbooks 里找找看。':
    'It may not be synced yet, or the name might be slightly different. Try browsing all Playbooks.',
  '浏览全部 Playbooks': 'Browse all Playbooks',

  // Skill detail
  '需主动输入斜杠命令；在 /poteto-mode 等流程中也可按需被路由使用。':
    'Invoked explicitly as a slash command; it can also be routed in as needed by workflows such as /poteto-mode.',
  '可由模型按需调用，也可以手动输入斜杠命令。':
    'The model can invoke it on demand, or you can type its slash command manually.',
  '技能信息': 'Skill facts',
  '技能档案': 'Skill profile',
  '相邻技能': 'Neighboring skills',
  '上一个技能': 'Previous skill',
  '下一个技能': 'Next skill',
  '返回全部 Skills': 'Back to all Skills',
  '去看看 Playbooks': 'Explore Playbooks',

  // Playbook detail
  '触发方式': 'How it is triggered',
  '描述你的任务，由主入口按需路由到这条流程。':
    'Describe your task, and the main entry routes it to this playbook as needed.',
  '读主入口': 'Read the main entry',
  'Playbook 不是独立斜杠命令。你不需要记住它的名字——把任务讲清楚，或在阅读后按它的步骤自己推进。':
    'A playbook is not a standalone slash command. You do not need to remember its name — just describe the task clearly, or follow its steps yourself after reading.',
  '流程信息': 'Playbook facts',
  '流程档案': 'Playbook profile',
  '说明任务，由 /poteto-mode 路由': 'Describe the task; /poteto-mode routes it',
  '流程步骤': 'Stages',
  '{n} 个阶段': '{n} stages',
  '流程由主入口路由，本身不是斜杠命令。':
    'Playbooks are routed by the main entry; they are not slash commands themselves.',
  '相邻流程': 'Neighboring playbooks',
  '上一条流程': 'Previous playbook',
  '下一条流程': 'Next playbook',
  '返回全部 Playbooks': 'Back to all Playbooks',

  // Principles
  '从 pstack 的技能与文档中提炼的 {n} 条工作原则：怎么读代码、怎么验证、怎么取舍、怎么协作。':
    '{n} working principles distilled from pstack’s skills and documentation: how to read code, verify results, make trade-offs, and collaborate.',
  '代码库是地基，<br /><span class="em-word">不是附件</span>。':
    'The codebase is the foundation,<br /><span class="em-word">not an attachment</span>.',
  '说明：这 {n} 条是本站从上游原文中提炼、归并的阅读线索，方便建立整体印象，并非上游逐条列出的官方清单。遇到具体做法，仍以对应 Skill / Playbook 的原文为准。':
    'Note: these {n} principles are reading threads distilled and merged by this site from the upstream originals to help you build a big picture. They are not an official, itemized list from upstream. For specific practices, follow the original text of the matching Skill or Playbook.',
  '跳到第 {n} 条：{title}': 'Jump to principle {n}: {title}',
  'Skills 会更新，模型会换代，但「怎么理解代码、怎么验证、怎么取舍」可以一直用。下面是从 pstack 的文档与技能里提炼出的 {n} 条工作原则，按从思考到交付的大致顺序排列。':
    'Skills change and models get upgraded, but knowing how to read code, verify work, and make trade-offs never goes out of date. Below are {n} working principles distilled from pstack’s docs and skills, ordered roughly from thinking to shipping.',
  '个 Skills 背后': 'Skills behind them',
  '条 Playbooks 背后': 'Playbooks behind them',
  '工程原则列表': 'Engineering principles list',
  '快速跳转到原则': 'Quick jump to a principle',
  '快速跳转': 'Jump to',
  '读完了原则？': 'Finished the principles?',
  '看看它们在具体任务里长什么样。': 'See what they look like in real tasks.',
  '认识主入口': 'Meet the main entry',
  '浏览 Playbooks': 'Browse Playbooks',

  // NotFound
  '页面走丢了': 'Page not found',
  '这一层，<br /><span class="em-word">还没挖到</span><i aria-hidden="true">。</i>':
    'Nothing on this layer,<br /><span class="em-word">not dug up yet</span><i aria-hidden="true">.</i>',
  '主入口 /poteto-mode': 'Main entry /poteto-mode',
  '先读这篇，整套系统就清楚了': 'Start here to see how the whole system fits together',
  '{n} 个技能，按类别浏览': 'Browse {n} skills by category',
  '按任务场景找到流程': 'Find a playbook by task scenario',
  '三步把它装进工作流': 'Bring it into your workflow in three steps',
  '你要找的页面不在这里。可能是链接拼错了，或者这个技能还没收录进来。别担心，往深处走回主干道就好。':
    'The page you are looking for is not here. The link may be mistyped, or this skill has not been added yet. No worries — head back up to the main path.',
  '搜索站点': 'Search the site',
}
