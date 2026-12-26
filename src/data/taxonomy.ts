import type { CategoryId, ScenarioId } from '../types/content'

export interface CategoryDef {
  id: CategoryId
  label: string
  en: string
  hint: string
}

export const categories: CategoryDef[] = [
  { id: 'core', label: '核心工作流', en: 'Core', hint: '日常最常用的入口与思路工具' },
  { id: 'build', label: '开发与架构', en: 'Build', hint: '把设计落到代码与界面' },
  { id: 'review', label: '评审与验证', en: 'Review', hint: '找问题，更要证明修好了' },
  { id: 'writing', label: '理解与写作', en: 'Writing', hint: '把代码、历史与想法讲清楚' },
  { id: 'parallel', label: '多代理并行', en: 'Parallel', hint: '让多个 agent 同时干活' },
  { id: 'meta', label: '元技能与配置', en: 'Meta', hint: '让工具随你一起进化' },
]

export const categoryLabel: Record<CategoryId, string> = {
  core: '核心工作流',
  build: '开发与架构',
  review: '评审与验证',
  writing: '理解与写作',
  parallel: '多代理并行',
  meta: '元技能与配置',
}

export interface ScenarioDef {
  id: ScenarioId
  label: string
  en: string
  hint: string
}

export const scenarios: ScenarioDef[] = [
  { id: 'debug', label: '排查修复', en: 'Debug', hint: '从症状到根因，用证据收尾' },
  { id: 'measure', label: '度量优化', en: 'Measure', hint: '先解释数字，再改进数字' },
  { id: 'build', label: '设计实现', en: 'Build', hint: '把变化做成可验证的小步' },
  { id: 'deliver', label: '交付协作', en: 'Deliver', hint: '从开 PR 到合入，一路有据可查' },
  { id: 'flow', label: '会话续接', en: 'Flow', hint: '接手、暂停、收尾，不让上下文断掉' },
  { id: 'knowledge', label: '调研理解', en: 'Knowledge', hint: '只读调研，把答案讲清楚' },
  { id: 'meta', label: '技能创作', en: 'Meta', hint: '写一份真正会被 agent 用好的 SKILL.md' },
]

export const scenarioLabel: Record<ScenarioId, string> = Object.fromEntries(
  scenarios.map((s) => [s.id, s.label]),
) as Record<ScenarioId, string>

export interface ScenarioEntry {
  label: string
  prompt: string
  playbook: string
  icon: 'bug' | 'gauge' | 'spark' | 'shrink' | 'robot' | 'torch'
}

/** 首页「按任务找 Playbook」入口，全部指向真实存在的 playbook。 */
export const scenarioEntries: ScenarioEntry[] = [
  { label: '修 bug', prompt: '复现它、找到根因，再用运行时证据确认修好了。', playbook: 'bug-fix', icon: 'bug' },
  { label: '性能变慢', prompt: '别猜，先测。把每项优化绑回一条测量证据。', playbook: 'perf-issue', icon: 'gauge' },
  { label: '做新功能', prompt: '先把设计收成明确形状，再委派实现。', playbook: 'feature', icon: 'spark' },
  { label: '重构', prompt: '结构可以变，对外行为不能变。', playbook: 'refactoring', icon: 'shrink' },
  { label: '全自动跑完并交付', prompt: '写清退出条件，让 agent 一路验证到可合并。', playbook: 'autonomous-run', icon: 'robot' },
  { label: '接手别人的会话', prompt: '读前序轨迹，接着做，而不是从头重做。', playbook: 'session-pickup', icon: 'torch' },
]
