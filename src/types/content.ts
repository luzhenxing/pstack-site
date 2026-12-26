export type CategoryId = 'core' | 'build' | 'review' | 'writing' | 'parallel' | 'meta'

export type ScenarioId =
  | 'debug'
  | 'measure'
  | 'build'
  | 'deliver'
  | 'flow'
  | 'knowledge'
  | 'meta'

export interface GuideStep {
  title: string
  text: string
}

export interface LocalizedGuide {
  label: string
  tagline: string
  summary: string
  overview: string[]
  when: string[]
  how: GuideStep[]
  notes: string[]
}

export interface LocalizedBrief {
  label: string
  tagline: string
  summary: string
}

export interface SkillZhFile {
  slug: string
  categories: CategoryId[]
  core: boolean
  zh: LocalizedGuide
  en: LocalizedBrief
  keywords: string[]
}

export interface PlaybookZhFile {
  slug: string
  scenario: ScenarioId
  zh: LocalizedGuide
  en: LocalizedBrief
  keywords?: string[]
}

export interface Skill {
  slug: string
  name: string
  description: string
  disableModelInvocation: boolean
  sourcePath: string
  rawUrl: string
  githubUrl: string
  categories: CategoryId[]
  core: boolean
  zh: LocalizedGuide
  en: LocalizedBrief
  keywords: string[]
  sourceEn: string
}

export interface Playbook {
  slug: string
  name: string
  description: string
  sourcePath: string
  rawUrl: string
  githubUrl: string
  scenario: ScenarioId
  zh: LocalizedGuide
  en: LocalizedBrief
  keywords: string[]
  sourceEn: string
}

export interface PrincipleCopy {
  title: string
  summary: string
  practice: string
}

export interface Principle {
  slug: string
  title: string
  summary: string
  practice: string
  index: number
  en: PrincipleCopy
}

export interface SearchItem {
  type: 'skill' | 'playbook' | 'principle'
  slug: string
  title: string
  subtitle: string
  href: string
  badge: string
  keywords: string
  summary: string
}
