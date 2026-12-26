/** Install & get-started page (src/views/InstallView.vue). Keys are the Chinese source strings used in the template. */
export const installEn: Record<string, string> = {
  // Page meta & hero
  '怎么安装 pstack：Cursor 一键添加插件，Claude Code 通过插件市场安装；三步配置模型、打开主入口、开始第一个任务。':
    'How to install pstack: add the plugin to Cursor in one step, or install it in Claude Code through the plugin marketplace; then configure models, open the main entry, and run your first task in three steps.',
  '把它装进你的': 'Put it into your',
  '工作流': 'workflow',
  '在 Cursor 里最快：添加插件、配置模型、用主入口开始。Claude Code 也有官方适配，命令加':
    'Fastest in Cursor: add the plugin, configure models, and start from the main entry. Claude Code has an official adapter too; add',
  '前缀。下面是完整步骤和第一次任务的写法。': 'as the prefix. Below are the full steps and how to write your first task.',
  '支持的宿主': 'Supported hosts',
  '步开始使用': 'steps to get started',
  '本文对应版本': 'Version covered',

  // 01 Quick start
  '三步上手': 'Three steps to get started',
  '装好之后，真正常用的其实只有两个命令。': 'Once it’s installed, you really only need two commands day to day.',
  '配置你的模型与推理预算': 'Configure your models and reasoning budget',
  '选一个推理预算，再选调度、实现、审查等角色用哪些模型。它会检测当前环境可用的模型 slug，确认后写入规则文件。':
    'Pick a reasoning budget, then choose which models fill the orchestration, implementation, review, and other roles. It detects the model slugs available in your environment and, once you confirm, writes them to the rules file.',
  '从主入口开始任何需要严谨的任务': 'Start any task that needs rigor from the main entry',
  '在 Cursor 的': 'In Cursor’s',
  '菜单里先选它，再输入你的任务。它会匹配一条 Playbook，打开待办清单，并在步骤触发时调用相应的 Skills。':
    'menu, pick it first, then type your task. It matches a Playbook, opens a to-do list, and brings in the right Skills when a step needs them.',
  '其他技能，按情境再用': 'Other skills, for when the situation calls',
  '大多时候，': 'Most of the time, ',
  '会在需要时替你调用': 'brings in skills like',
  '等技能。想单独用一个，或不确定该用哪个时，直接输入命令或找':
    'when they’re needed. To use one on its own, or when you’re not sure which to pick, type the command directly or ask',
  '技能名': 'skill-name',

  // 02 Cursor
  '在 Cursor 里安装': 'Install in Cursor',
  '一条命令，插件从': 'Install the plugin from',
  '安装。': 'with a single command.',
  '安装后，在输入框里敲': 'Once installed, type',
  '，就能看到': ', and skills such as',
  '等技能。': 'will show up.',
  '小技巧：让 /poteto-mode 跨轮持续生效': 'Tip: keep /poteto-mode active across turns',
  '在': 'In the',
  '菜单里选中技能后，按': 'menu, pick the skill, then press',
  '（Mac）或': ' (Mac) or',
  '（Windows），把它作为自定义模式开启。它会在每一轮都留在上下文里，直到你退出该模式。直接按':
    ' (Windows) to switch it on as a custom mode. It stays in context on every turn until you exit that mode. Pressing',
  '只会把技能附加到当前这一条消息。': 'on its own only attaches the skill to the current message.',

  // 03 Claude Code
  '在 Claude Code 里安装': 'Install in Claude Code',
  '通过插件市场添加': 'From the plugin marketplace, add',
  '，再安装 pstack。': ', then install pstack.',
  '安装的是仓库': 'installs the generated copy in',
  '中生成好的副本，包含 README 与指南。': ', which includes the README and guides.',
  '命令加': 'Add the',
  '前缀': 'prefix to commands',
  '会给插件命令和代理加前缀：': 'adds a prefix to plugin commands and agents:',
  '写成': 'becomes',
  '，其他技能同理为': ', and the same goes for other skills:',
  '模型配置写到不同的路径': 'Model config is written to a different path',
  '在 Claude Code 里运行': 'In Claude Code, run',
  '，模型选择会写入': ', and your model choices are written to',
  '个别步骤会被跳过': 'A few steps are skipped',
  '需要 Cursor 专属功能的步骤（例如 bugbot 或 automations），在 Claude Code 中会跳过，并给出一行说明。这是上游适配器的明确行为，不是安装失败。':
    'Steps that need Cursor-only features (such as bugbot or automations) are skipped in Claude Code with a one-line note. That’s deliberate behavior in the upstream adapter, not a failed install.',
  '更新与自动更新': 'Updates and auto-update',
  'Claude Code 对第三方市场默认关闭自动更新，pstack 会停留在你安装的版本。手动更新运行':
    'Claude Code disables auto-update for third-party marketplaces by default, so pstack stays on the version you installed. To update manually, run',
  '；想开启自动更新，运行': '; to turn on auto-update, run',
  '，进入': ', open the',
  '标签页，选': 'tab, select',
  '，再选': ', then choose',
  'Claude Code 相关说明来自上游 README 与适配文档；不同版本的行为细节可能有变化，请以你安装的版本为准。':
    'The Claude Code notes come from the upstream README and adapter docs; details can vary between versions, so trust the version you have installed.',

  // 04 First task
  '第一次任务怎么写': 'How to write your first task',
  '说清目标、约束和怎样算完成。下面是上游 README 里的两个真实示例。':
    'State the goal, the constraints, and what counts as done. Here are two real examples from the upstream README.',
  '修一个微妙的 bug': 'Fix a subtle bug',
  '先复现，再修，再验证': 'Reproduce first, then fix, then verify',
  '这个 PR 有个隐蔽的 bug：即使空闲，滚动位置也每 750ms 漂移一次。先复现，再修复并验证。':
    'The ask: this PR has a hidden bug — the scroll position drifts every 750ms even when idle. Reproduce it first, then fix and verify.',
  '交给它收尾': 'Hand it off to finish',
  '明确交付目标与可接受的例外': 'Name the delivery goal and the exceptions you’ll accept',
  '我要去睡了。即使 CI 偶尔抖动，也把这叠 PR 落地；我希望早上之前全部合并。':
    'The ask: land the whole stack even if CI flakes — everything merged by morning.',
  '先选技能，再写任务。': 'Pick the skill first, then write the task.',
  '在 Cursor 里先输入': 'In Cursor, type',
  '，从菜单选中它，再接着写任务。': ', select it from the menu, then carry on writing your task.',
  '可以配合': 'Works well with',
  '上游作者提到': 'The upstream author notes that',
  '与 Cursor 的': 'pairs with Cursor’s',
  '配合，适合长时间运行的任务——但退出条件仍要由你定义清楚。':
    'for long-running tasks — but you still need to define clear exit conditions.',
  '卡住了就问。': 'Stuck? Just ask.',
  '不知道用哪个技能、Playbook 或原则时，输入': 'When you don’t know which skill, Playbook, or principle to use, type',
  '，它会帮你找到下一步该输入什么。': ', and it will help you find what to type next.',

  // 05 Next
  '接下来读什么': 'What to read next',
  '装好了，挑一篇继续。': 'All set. Pick one and keep going.',
  '认识主入口 /poteto-mode': 'Meet the main entry, /poteto-mode',
  '它会读任务、选 Playbook、按需路由 Skills。先读这篇，整套系统的轮廓就清楚了。':
    'It reads the task, picks a Playbook, and routes to Skills as needed. Read this first and the whole system comes into focus.',
  '读主入口精讲': 'Read the main entry guide',
  '不确定用哪个？找 /poteto-help': 'Not sure which to use? Try /poteto-help',
  '它先弄清你想做什么，回答眼前这部分，再递给你一段可以直接输入的话。':
    'It works out what you’re trying to do, answers the part in front of you, then hands you something you can type straight in.',
  '了解 /poteto-help': 'Get to know /poteto-help',
  '浏览 22 条任务流程': 'Browse 22 task playbooks',
  '修 bug、查性能、重构、接管会话……按你手头的事找路。':
    'Fix a bug, check performance, refactor, take over a session… find your way in by the task at hand.',
  '看全部 Playbooks': 'See all Playbooks',
  '读读背后的工程原则': 'Read the engineering principles behind it all',
  '比具体命令更持久的东西：怎么理解、怎么验证、怎么取舍。':
    'What outlasts any single command: how to understand, how to verify, how to make trade-offs.',
  '读 24 条原则': 'Read the 24 principles',
  '本站内容同步自': 'Synced from',
  '的': '—',
  '中文说明为整理与翻译，安装与命令以': '. The Chinese notes are compiled and translated here; for installation and commands, rely on the',
  '上游仓库': 'upstream repository',
  '为准。': 'as the source of truth.',

  // Table of contents
  '本页目录': 'On this page',
  '刚装好，先读这篇': 'Just installed? Start here',
  '主入口决定了你 90% 的使用体验。': 'The main entry shapes 90% of your experience.',
  '读懂 /poteto-mode': 'Understand /poteto-mode',
}
