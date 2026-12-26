# 中文精讲内容规范

`content/zh/skills/<slug>.json` 与 `content/zh/playbooks/<slug>.json` 是站点的人工中文精讲数据。
英文详情页直接渲染 `content/source/` 中的上游原文；中文详情页只渲染这里写的结构化精讲，不做逐字翻译。

## 写作原则

- 先读原文：`content/source/skills/<slug>.md` 或 `content/source/playbooks/<slug>.md`，必要时参考 `content/source/README.md` 的表格。原文说过的才写，不替作者加戏。
- 中文用自然、克制的工程说明文，不喊口号、不写营销腔、不用「赋能 / 闭环 / 抓手」。可以用短句和「你」。
- 技术名词、命令、文件路径、角色名保留英文；命令用反引号包裹，例如 `/poteto-mode`、`npm test`。
- 不把 skills 写成可以独立运行的产品：多数 skill 需要由 Cursor / Claude Code 里的 agent 执行；`disable-model-invocation: true` 的必须由用户主动输入命令触发，这一点在 `notes` 里说明清楚（原文没写的不要臆造）。
- 字段必须全部填写，不能留空字符串或空数组。

## Skill JSON 结构

```json
{
  "slug": "tdd",
  "categories": ["review", "build"],
  "core": false,
  "zh": {
    "label": "测试驱动修 bug",
    "tagline": "先写一个会失败的测试，再动手修。",
    "summary": "面向修 bug 的轻量 TDD 流程：有廉价本地测试路径时，先写失败的回归测试，再改实现，最后用同一测试确认修复。",
    "overview": [
      "第一段：它解决什么问题、背后的工程判断。",
      "第二段：它怎样工作、产出什么。"
    ],
    "when": ["适用场景 1", "适用场景 2", "适用场景 3"],
    "how": [
      { "title": "理解 bug", "text": "先用一段话说明预期行为、当前行为、受影响路径和最小可观察复现。" },
      { "title": "先写失败测试", "text": "补最小的回归测试并先运行，确认它是为了预期原因而失败。" }
    ],
    "notes": ["不适用的场景说明", "边界或产出要求"]
  },
  "en": {
    "label": "Test-driven bug fixing",
    "tagline": "Write the failing test first, then make it pass.",
    "summary": "A narrow TDD loop for bug fixes: add a focused failing regression test when a cheap local test path exists, make the smallest fix, and rerun it."
  },
  "keywords": ["tdd", "测试驱动", "回归测试", "失败测试", "修 bug"]
}
```

字段要求：

- `slug`：与文件名一致（kebab-case）。
- `categories`：从 `core` / `build` / `review` / `writing` / `parallel` / `meta` 中选 1–2 个，使用分配给你的值。
- `core`：是否首页核心 8 技能之一（使用分配给你的值）。
- `zh.label`：2–10 个汉字的短标题，不是命令名的直译；`zh.tagline`：一句话钩子，≤ 30 个汉字，用于卡片；`zh.summary`：约 45–95 个汉字，用于卡片和详情导语，信息比 tagline 多。
- `zh.overview`：2–4 段，每段 55–160 个汉字，讲清定位、核心思路和工作方式。
- `zh.when`：3–6 条，「什么时候用它」的具体触发条件或任务形态。
- `zh.how`：3–6 步，`title` ≤ 14 个汉字，`text` 约 30–110 个汉字；按真实流程或关键动作，不硬凑步骤；允许写「看情况选择」。
- `zh.notes`：3–5 条，写清边界、限制、反模式、触发方式（如必须显式输入）或产出要求。
- `en.label`：2–5 个英文词的短标题；`en.tagline`：≤ 12 个英文词；`en.summary`：1–2 句、约 20–35 个英文词。用自然英文重写，不要照抄整段原文，不要出现 model 指令口吻（不要写 "Use this skill when..."）。
- `keywords`：4–8 个检索词，包含英文 slug 本身、中文别名、适用任务词。

## Playbook JSON 结构

```json
{
  "slug": "bug-fix",
  "scenario": "debug",
  "zh": {
    "label": "修 bug",
    "tagline": "先复现，再找根因，最后用运行时证据确认修好了。",
    "summary": "……",
    "overview": ["……", "……"],
    "when": ["……", "……", "……"],
    "how": [{ "title": "……", "text": "……" }],
    "notes": ["……", "……", "……"]
  },
  "en": {
    "label": "Bug fix",
    "tagline": "Reproduce first, fix the root cause, verify with evidence.",
    "summary": "……"
  }
}
```

Playbook 额外规则：

- `scenario` 取分配给它的值：`debug` / `measure` / `build` / `deliver` / `flow` / `knowledge` / `meta`。
- `zh.label` 可直接用自然的任务名（如「修 bug」「性能优化」）；`en.label` 用英文任务名（如 "Bug fix"、"Perf issue"）。
- `overview` 解释这个 playbook 负责哪类任务、它和相邻 playbook 的区别、核心原则（许多 playbook 开头有加粗的一句话，比如 "You own the contract. The structure changes. The behavior does not."，把它消化成中文）。
- `how` 写真实阶段和关键动作（2–6 步即可；不要逐条翻译 bug-fix 原文里的每个小步骤，要提炼可执行的流程）。原文有清晰步骤时按步骤，原文是规则集合时按阶段归纳。
- `notes` 写这个 playbook 的边界与放弃条件、需要的证据/产出、与其他 playbook 的衔接（如 opener 在最后调用 `opening-a-pr`）。

## 分类与场景中文名（供界面展示，无需写进 JSON）

Skills 类别：`core` 核心工作流、`build` 开发与架构、`review` 评审与验证、`writing` 理解与写作、`parallel` 多代理并行、`meta` 元技能与配置。

Playbook 场景：`debug` 排查修复、`measure` 度量优化、`build` 设计实现、`deliver` 交付协作、`flow` 会话接管、`knowledge` 调研理解、`meta` 技能创作。
