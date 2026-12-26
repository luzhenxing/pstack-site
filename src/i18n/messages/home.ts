/** HomeView: hero, strata diagram, working creeds, previews, and page metadata. */
export const homeEn: Record<string, string> = {
  // Hero
  '非官方中文指南': 'Unofficial guide',
  '<strong>pstack</strong> 是 poteto 为 AI 编程准备的一套工程技能：{skills} 个 Skills、{playbooks} 条 Playbooks、{principles} 条原则。这里把它们从英文仓库搬进中文语境，讲清什么时候用、怎么用，以及为什么这样用。':
    '<strong>pstack</strong> is poteto’s engineering skill set for AI-assisted programming: {skills} Skills, {playbooks} Playbooks, and {principles} principles. This guide explains when to reach for each one, how to use it, and why it works.',
  '从主入口开始': 'Start with the main entry',
  '浏览全部 Skills': 'Browse all Skills',
  '作者': 'Author',
  '（土豆姐）': '(Lauren Tan)',
  '上游': 'Upstream',
  '适配': 'Works with',

  // Strata figure
  '深度剖面': 'Depth profile',
  '表层': 'Surface layer',
  '先判断任务类型，再选一条流程。': 'Identify the task, then choose a workflow.',
  '条流程': 'playbooks',
  '方法层': 'Method layer',
  '按需路由，把一件事做对的方法。': 'Routed on demand: how to do one thing right.',
  '个技能': 'skills',
  '从工程习惯到写作、并行与元技能': 'From engineering habits to writing, parallel work, and meta-skills',
  '基岩': 'Bedrock',
  '比技能更持久的东西：对代码库的深刻理解。': 'What outlasts any skill: a deep understanding of the codebase.',
  '条原则': 'principles',
  '贯穿所有 Skills 与 Playbooks': 'Runs through every Skill and Playbook',
  '深度优先': 'Depth first',
  '先理解再动手': 'Understand, then act',
  '可验证的小步': 'Small, verifiable steps',

  // Working creeds (static band replacing the old ticker)
  'pstack 的几条工作信条': 'A few working creeds behind pstack',
  '工作信条': 'Working creeds',
  '先理解，再动手': 'Understand first, then act.',
  '让测试说话': 'Let the tests speak.',
  '删除也是贡献': 'Deleting is a contribution.',
  '并行探索，顺序整合': 'Explore in parallel, integrate in sequence.',
  '把过程写下来': 'Write the process down.',

  // Section 01: core skills
  'Skills · 工程技能': 'Skills · Engineering skills',
  '把 poteto 的工作方式拆成可调用的方法。从主入口开始，或跳过它，直接找到你现在需要的那一个。':
    'Poteto’s way of working, broken into methods you can call on demand. Start with the main entry, or skip it and go straight to what you need right now.',
  '全部 {n} 个 Skills': 'All {n} Skills',
  '技能分类': 'Skill categories',

  // Section 02: playbooks by task
  'Playbooks · 任务流程': 'Playbooks · Task workflows',
  '不知道用哪个技能？先说清楚你遇到的事。Playbooks 是端到端的工作流，通常由 <code>/poteto-mode</code> 按任务路由。':
    'Not sure which skill to use? Start by describing what you’re dealing with. Playbooks are end-to-end workflows, usually routed by <code>/poteto-mode</code> for the task.',
  '全部 {n} 条 Playbooks': 'All {n} Playbooks',
  'Playbook 和 Skill 有什么不同？': 'What’s the difference between a Playbook and a Skill?',
  'Skill 是「怎么做某件事」的方法；Playbook 是「面对这类任务，按什么顺序做」。Playbooks 会组合多个 Skills，也会反过来约束它们的使用时机。':
    'A Skill is a method for doing one thing well. A Playbook is the order in which to do things when facing a whole class of task. Playbooks combine multiple Skills — and also constrain when those Skills should be used.',
  '看全部流程': 'See all workflows',

  // Section 03: principles preview
  'Principles · 工程原则': 'Principles · Engineering principles',
  'pstack 里最不容易过时的部分，不是某个技能的具体步骤，而是它们共同依赖的判断：先理解再动手，小步可验证，把过程写下来，删掉不必要的东西。':
    'The most durable part of pstack isn’t the steps of any single skill — it’s the judgment they all share: understand before acting, work in small verifiable steps, write the process down, and delete what isn’t needed.',
  '技能会换，模型会换。怎么读代码、怎么验证、怎么取舍，才是能带走的东西。':
    'Skills change. Models change. How you read code, verify your work, and make trade-offs — that’s what stays with you.',
  '读全部 {n} 条原则': 'Read all {n} principles',

  // Section 04: install preview
  'Get started · 开始使用': 'Get started · Quick start',
  '在 Cursor 里最快：添加插件、配置模型、用主入口开始。Claude Code 也有官方适配，命令加 <code>pstack:</code> 前缀。':
    'Cursor is the fastest route: add the plugin, configure your models, and start from the main entry. Claude Code is officially supported too — prefix commands with <code>pstack:</code>.',
  '查看完整安装与上手': 'See the full setup guide',
  '在 Cursor 添加插件': 'Add the plugin in Cursor',
  '从 <code>cursor/plugins</code> 安装 pstack。': 'Install pstack from <code>cursor/plugins</code>.',
  '配置调度与审查模型': 'Configure routing and review models',
  '按预算把任务分给合适的模型，写入你的规则文件。':
    'Route tasks to the right models for your budget and write the choice into your rules file.',
  '从主入口开始一件事': 'Start a task from the main entry',
  '描述目标，它会读代码库、选 Playbook、按需调用 Skills。':
    'Describe the goal. It reads the codebase, picks a Playbook, and calls Skills only when needed.',
  '用 Claude Code？只差一点前缀。': 'Using Claude Code? It just takes a prefix.',
  '技能以 <code>/pstack:&lt;name&gt;</code> 调用；设置命令为 <code>/pstack:setup-pstack</code>，模型规则写入 <code>~/.claude/rules/pstack-models.md</code>。':
    'Skills are invoked as <code>/pstack:&lt;name&gt;</code>. The setup command is <code>/pstack:setup-pstack</code>, and model rules are written to <code>~/.claude/rules/pstack-models.md</code>.',

  // Home page metadata
  'Move fast, go deep': 'Move fast, go deep',
}
