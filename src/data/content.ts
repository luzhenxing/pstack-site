import type {
  CategoryId,
  Playbook,
  PlaybookZhFile,
  Principle,
  Skill,
  SkillZhFile,
} from '../types/content'
import metaJson from '../../content/source/meta.json'
import principlesZh from '../../content/zh/principles.json'
import principlesEn from '../../content/en/principles.json'

interface SkillMeta {
  slug: string
  name: string
  description: string
  disableModelInvocation: boolean
  sourcePath: string
  rawUrl: string
  githubUrl: string
}

interface PlaybookMeta {
  slug: string
  name: string
  description: string
  sourcePath: string
  rawUrl: string
  githubUrl: string
}

interface MetaFile {
  pluginVersion: string
  shortCommit: string
  syncedAt: string
  counts: { skills: number; playbooks: number; principles: number }
  skills: SkillMeta[]
  playbooks: PlaybookMeta[]
}

export interface RawPrinciple {
  slug: string
  title: string
  summary: string
  practice: string
}

function slugOf(path: string): string {
  return path.split('/').pop()!.replace(/\.(json|md)$/, '')
}

function bySlug<T>(files: Record<string, T>): Map<string, T> {
  return new Map(Object.entries(files).map(([path, value]) => [slugOf(path), value]))
}

const meta = metaJson as unknown as MetaFile

const skillZh = bySlug(
  import.meta.glob('../../content/zh/skills/*.json', { eager: true, import: 'default' }) as Record<
    string,
    SkillZhFile
  >,
)
const playbookZh = bySlug(
  import.meta.glob('../../content/zh/playbooks/*.json', { eager: true, import: 'default' }) as Record<
    string,
    PlaybookZhFile
  >,
)
const skillSource = bySlug(
  import.meta.glob('../../content/source/skills/*.md', {
    eager: true,
    query: '?raw',
    import: 'default',
  }) as Record<string, string>,
)
const playbookSource = bySlug(
  import.meta.glob('../../content/source/playbooks/*.md', {
    eager: true,
    query: '?raw',
    import: 'default',
  }) as Record<string, string>,
)

/** 首页核心 8 技能，按推荐阅读顺序。 */
export const CORE_ORDER = [
  'poteto-mode',
  'sharpen',
  'interrogate',
  'architect',
  'tdd',
  'swarm',
  'why',
  'teach',
] as const

const recommendedOrder = [
  ...CORE_ORDER,
  'in-your-own-words',
  'poteto-help',
  'reframe',
  'figure-it-out',
  'statechart',
  'make-bot-ui',
  'typescript-best-practices',
  'arena',
  'benchmark-checklist',
  'blast-radius',
  'no-comments',
  'create-verification-skill',
  'maintain-verification-skill',
  'create-formal-verification-skill',
  'maintain-formal-verification-skill',
  'automate-me',
  'correct',
  'reflect',
  'setup-pstack',
  'no-prose',
  'show-me-your-work',
  'how',
  'recall',
  'ketchup',
  'ketchup-video',
  'technical-writing',
  'bro',
  'unslop',
]

function orderIndex(slug: string): number {
  const i = recommendedOrder.indexOf(slug)
  return i === -1 ? 999 : i
}

export const skills: Skill[] = meta.skills
  .map((row) => {
    const zh = skillZh.get(row.slug)
    if (!zh) return null
    return {
      ...row,
      categories: zh.categories,
      core: zh.core,
      zh: zh.zh,
      en: zh.en,
      keywords: zh.keywords,
      sourceEn: skillSource.get(row.slug) ?? '',
    }
  })
  .filter((item): item is Skill => item !== null)
  .sort((a, b) => orderIndex(a.slug) - orderIndex(b.slug) || a.slug.localeCompare(b.slug))

const playbookScenarioOrder = [
  'bug-fix',
  'runtime-forensics',
  'trace-forensics',
  'perf-issue',
  'hillclimb',
  'eval',
  'feature',
  'refactoring',
  'prototype',
  'visual-parity',
  'investigation',
  'autonomous-run',
  'autopilot-full',
  'autopilot-stack',
  'babysit',
  'shipping',
  'opening-a-pr',
  'session-pickup',
  'pause-safely',
  'worktree-cleanup',
  'multi-phase-plan',
  'authoring-a-skill',
]

function playbookOrder(slug: string): number {
  const i = playbookScenarioOrder.indexOf(slug)
  return i === -1 ? 999 : i
}

export const playbooks: Playbook[] = meta.playbooks
  .map((row) => {
    const zh = playbookZh.get(row.slug)
    if (!zh) return null
    return {
      ...row,
      scenario: zh.scenario,
      zh: zh.zh,
      en: zh.en,
      keywords: [...(zh.keywords ?? [row.slug, row.name])],
      sourceEn: playbookSource.get(row.slug) ?? '',
    }
  })
  .filter((item): item is Playbook => item !== null)
  .sort((a, b) => playbookOrder(a.slug) - playbookOrder(b.slug) || a.slug.localeCompare(b.slug))

const rawPrinciples = principlesZh as unknown as RawPrinciple[]
const rawPrinciplesEn = principlesEn as unknown as RawPrinciple[]
const principleEnBySlug = new Map(rawPrinciplesEn.map((p) => [p.slug, p]))

export const principles: Principle[] = rawPrinciples.map((p, index) => ({
  ...p,
  index: index + 1,
  en: {
    title: principleEnBySlug.get(p.slug)?.title ?? p.title,
    summary: principleEnBySlug.get(p.slug)?.summary ?? p.summary,
    practice: principleEnBySlug.get(p.slug)?.practice ?? p.practice,
  },
}))

export const siteMeta = {
  pluginVersion: meta.pluginVersion,
  shortCommit: meta.shortCommit,
  syncedAt: meta.syncedAt,
  counts: meta.counts,
  upstream: 'https://github.com/cursor/plugins/tree/main/pstack',
  license: 'https://github.com/cursor/plugins/blob/main/pstack/LICENSE',
  guide: 'https://github.com/cursor/plugins/blob/main/pstack/docs/guide/README.md',
}

export function countByCategory(id: CategoryId): number {
  return skills.filter((s) => s.categories.includes(id)).length
}

export function findSkill(slug: string): Skill | undefined {
  return skills.find((s) => s.slug === slug)
}

export function findPlaybook(slug: string): Playbook | undefined {
  return playbooks.find((p) => p.slug === slug)
}

export function skillNeighbors(slug: string): { prev?: Skill; next?: Skill } {
  const i = skills.findIndex((s) => s.slug === slug)
  return { prev: i > 0 ? skills[i - 1] : undefined, next: i >= 0 && i < skills.length - 1 ? skills[i + 1] : undefined }
}

export function playbookNeighbors(slug: string): { prev?: Playbook; next?: Playbook } {
  const i = playbooks.findIndex((p) => p.slug === slug)
  return {
    prev: i > 0 ? playbooks[i - 1] : undefined,
    next: i >= 0 && i < playbooks.length - 1 ? playbooks[i + 1] : undefined,
  }
}
