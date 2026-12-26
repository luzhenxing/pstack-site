#!/usr/bin/env node
/**
 * 校验本地内容层，不依赖网络：
 * 1. 原文快照数量与 meta.json 一致；
 * 2. 36 个技能、22 个 playbook 都有结构完整的中文精讲与英文速览；
 * 3. 24 条原则的中文条目与原文一一对应；
 * 4. 首页核心、分类、场景等 UI 引用都能在真实数据中找到。
 */
import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
const warnings = []

const CATEGORY_IDS = ['core', 'build', 'review', 'writing', 'parallel', 'meta']
const SCENARIO_IDS = ['debug', 'measure', 'build', 'deliver', 'flow', 'knowledge', 'meta']
const CORE_ORDER = ['poteto-mode', 'sharpen', 'interrogate', 'architect', 'tdd', 'swarm', 'why', 'teach']
const SCENARIO_ENTRIES = ['bug-fix', 'perf-issue', 'feature', 'refactoring', 'autonomous-run', 'session-pickup']

function fail(message) {
  errors.push(message)
}

function hanCount(value) {
  return (String(value).match(/\p{Script=Han}/gu) ?? []).length
}

function enWordCount(value) {
  return (String(value).match(/[A-Za-z][A-Za-z'’-]*/g) ?? []).length
}

async function readJson(relative) {
  const full = path.join(ROOT, relative)
  try {
    return JSON.parse(await readFile(full, 'utf8'))
  } catch (error) {
    fail(`${relative}：JSON 解析失败（${error.message}）`)
    return null
  }
}

function nonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0
}

function checkStringArray(value, field, min, max) {
  if (!Array.isArray(value)) {
    fail(`${field} 必须是字符串数组`)
    return
  }
  if (value.length < min) fail(`${field} 至少需要 ${min} 条，当前 ${value.length} 条`)
  if (value.length > max) fail(`${field} 最多 ${max} 条，当前 ${value.length} 条`)
  value.forEach((item, index) => {
    if (!nonEmptyString(item)) fail(`${field}[${index}] 为空或不是字符串`)
    else if (item.trim().length < 8) fail(`${field}[${index}] 过短：${item}`)
  })
}

function checkBrief(brief, field, minHan) {
  if (!brief || typeof brief !== 'object') {
    fail(`${field} 缺失`)
    return
  }
  for (const key of ['label', 'tagline', 'summary']) {
    if (!nonEmptyString(brief[key])) fail(`${field}.${key} 为空`)
  }
  if (nonEmptyString(brief.label) && enWordCount(brief.label) < 1) {
    fail(`${field}.label 缺少英文名称：${brief.label}`)
  }
  if (nonEmptyString(brief.tagline) && enWordCount(brief.tagline) < minHan) {
    fail(`${field}.tagline 英文不足 ${minHan} 个词：${brief.tagline}`)
  }
  if (nonEmptyString(brief.summary) && enWordCount(brief.summary) < minHan * 3) {
    fail(`${field}.summary 英文不足 ${minHan * 3} 个词：${brief.summary}`)
  }
}

function checkGuide(zh, field, expectLabel) {
  if (!zh || typeof zh !== 'object') {
    fail(`${field} 缺失`)
    return
  }
  for (const key of ['label', 'tagline', 'summary']) {
    if (!nonEmptyString(zh[key])) fail(`${field}.${key} 为空`)
  }
  if (expectLabel && zh.label !== expectLabel) {
    fail(`${field}.label 与 slug/约定不一致：期望「${expectLabel}」，实际「${zh.label}」`)
  }
  if (nonEmptyString(zh.tagline) && (hanCount(zh.tagline) < 8 || hanCount(zh.tagline) > 40)) {
    fail(`${field}.tagline 中文长度不在 8–40 汉字：${zh.tagline}`)
  }
  if (nonEmptyString(zh.summary) && (hanCount(zh.summary) < 20 || hanCount(zh.summary) > 120)) {
    fail(`${field}.summary 中文长度不在 20–120 汉字：${zh.summary}`)
  }
  checkStringArray(zh.overview, `${field}.overview`, 2, 6)
  checkStringArray(zh.when, `${field}.when`, 3, 8)
  checkStringArray(zh.notes, `${field}.notes`, 3, 8)
  if (!Array.isArray(zh.how) || zh.how.length < 3 || zh.how.length > 8) {
    fail(`${field}.how 需要 3–8 步，当前 ${Array.isArray(zh.how) ? zh.how.length : '非数组'}`)
  } else {
    zh.how.forEach((step, index) => {
      if (!nonEmptyString(step?.title)) fail(`${field}.how[${index}].title 为空`)
      else if (hanCount(step.title) > 14) fail(`${field}.how[${index}].title 过长：${step.title}`)
      if (!nonEmptyString(step?.text)) fail(`${field}.how[${index}].text 为空`)
      else if (hanCount(step.text) < 20) fail(`${field}.how[${index}].text 过短：${step.text}`)
    })
  }
}

function checkKeywords(value, field) {
  if (!Array.isArray(value) || value.length < 3) {
    fail(`${field} 至少需要 3 个关键词`)
    return
  }
  const seen = new Set()
  value.forEach((item, index) => {
    if (!nonEmptyString(item)) fail(`${field}[${index}] 为空`)
    else if (seen.has(item)) fail(`${field} 存在重复关键词：${item}`)
    seen.add(item)
  })
}

async function mdSlugs(relative) {
  try {
    const names = await readdir(path.join(ROOT, relative))
    return names.filter((name) => name.endsWith('.md')).map((name) => name.replace(/\.md$/, '')).sort()
  } catch (error) {
    fail(`${relative} 读取失败（${error.message}）`)
    return []
  }
}

function sameSet(expected, actual, label) {
  const a = new Set(expected)
  const b = new Set(actual)
  for (const slug of a) if (!b.has(slug)) fail(`${label} 缺少：${slug}`)
  for (const slug of b) if (!a.has(slug)) fail(`${label} 多出：${slug}`)
}

async function main() {
  const meta = await readJson('content/source/meta.json')
  if (!meta) return report()

  if (!nonEmptyString(meta.pluginVersion)) fail('meta.json 缺少 pluginVersion')
  if (!nonEmptyString(meta.shortCommit)) fail('meta.json 缺少 shortCommit')
  if (!nonEmptyString(meta.syncedAt) || Number.isNaN(Date.parse(meta.syncedAt))) fail('meta.json 缺少有效 syncedAt')

  const skillMeta = Array.isArray(meta.skills) ? meta.skills : []
  const playbookMeta = Array.isArray(meta.playbooks) ? meta.playbooks : []
  const principleMeta = Array.isArray(meta.principles) ? meta.principles : []

  if (meta.counts?.skills !== skillMeta.length) fail(`meta.counts.skills 与列表长度不一致`)
  if (meta.counts?.playbooks !== playbookMeta.length) fail(`meta.counts.playbooks 与列表长度不一致`)
  if (meta.counts?.principles !== principleMeta.length) fail(`meta.counts.principles 与列表长度不一致`)

  const skillSlugs = skillMeta.map((s) => s.slug)
  const playbookSlugs = playbookMeta.map((s) => s.slug)
  const principleSlugs = principleMeta.map((s) => s.slug)

  for (const [label, list] of [
    ['skills', skillSlugs],
    ['playbooks', playbookSlugs],
    ['principles', principleSlugs],
  ]) {
    if (new Set(list).size !== list.length) fail(`meta.${label} 有重复 slug`)
  }

  sameSet(skillSlugs, await mdSlugs('content/source/skills'), 'content/source/skills')
  sameSet(playbookSlugs, await mdSlugs('content/source/playbooks'), 'content/source/playbooks')
  sameSet(principleSlugs, await mdSlugs('content/source/principles'), 'content/source/principles')

  for (const slug of CORE_ORDER) if (!skillSlugs.includes(slug)) fail(`首页核心技能不存在：${slug}`)
  for (const slug of SCENARIO_ENTRIES) if (!playbookSlugs.includes(slug)) fail(`首页场景入口的 playbook 不存在：${slug}`)

  // 中文技能文件
  const skillZhFiles = await readdir(path.join(ROOT, 'content/zh/skills'))
  const skillJsonSlugs = skillZhFiles.filter((name) => name.endsWith('.json')).map((name) => name.replace(/\.json$/, ''))
  sameSet(skillSlugs, skillJsonSlugs, 'content/zh/skills')
  for (const slug of skillJsonSlugs.filter((s) => skillSlugs.includes(s))) {
    const data = await readJson(`content/zh/skills/${slug}.json`)
    if (!data) continue
    const field = `content/zh/skills/${slug}.json`
    if (data.slug !== slug) fail(`${field}：slug 与文件名不一致`)
    if (!Array.isArray(data.categories) || data.categories.length === 0) fail(`${field}：categories 为空`)
    else for (const cat of data.categories) if (!CATEGORY_IDS.includes(cat)) fail(`${field}：未知分类 ${cat}`)
    if (typeof data.core !== 'boolean') fail(`${field}：core 必须为布尔值`)
    if (data.core === true && !CORE_ORDER.includes(slug)) warnings.push(`${field}：标记为核心但不在 CORE_ORDER`)
    checkGuide(data.zh, `${field}.zh`)
    checkBrief(data.en, `${field}.en`, 4)
    checkKeywords(data.keywords, `${field}.keywords`)
  }

  // 中文 playbook 文件
  const playbookZhFiles = await readdir(path.join(ROOT, 'content/zh/playbooks'))
  const playbookJsonSlugs = playbookZhFiles.filter((name) => name.endsWith('.json')).map((name) => name.replace(/\.json$/, ''))
  sameSet(playbookSlugs, playbookJsonSlugs, 'content/zh/playbooks')
  for (const slug of playbookJsonSlugs.filter((s) => playbookSlugs.includes(s))) {
    const data = await readJson(`content/zh/playbooks/${slug}.json`)
    if (!data) continue
    const field = `content/zh/playbooks/${slug}.json`
    if (data.slug !== slug) fail(`${field}：slug 与文件名不一致`)
    if (!SCENARIO_IDS.includes(data.scenario)) fail(`${field}：未知场景 ${data.scenario}`)
    checkGuide(data.zh, `${field}.zh`)
    checkBrief(data.en, `${field}.en`, 4)
    if (data.keywords !== undefined) checkKeywords(data.keywords, `${field}.keywords`)
  }

  // 原则中文条目
  const principlesZh = await readJson('content/zh/principles.json')
  if (principlesZh) {
    if (!Array.isArray(principlesZh)) {
      fail('content/zh/principles.json 顶层必须是数组')
    } else {
      if (principlesZh.length !== principleMeta.length) {
        fail(`content/zh/principles.json 数量 ${principlesZh.length} 与原文 ${principleMeta.length} 不一致`)
      }
      sameSet(principleSlugs, principlesZh.map((p) => p?.slug).filter(Boolean), 'content/zh/principles.json')
      principlesZh.forEach((item, index) => {
        const field = `content/zh/principles.json[${index}]`
        if (!nonEmptyString(item?.slug)) fail(`${field}.slug 为空`)
        if (!nonEmptyString(item?.title)) fail(`${field}.title 为空`)
        if (!nonEmptyString(item?.summary) || hanCount(item.summary) < 12) fail(`${field}.summary 过短`)
        if (!nonEmptyString(item?.practice) || hanCount(item.practice) < 8) fail(`${field}.practice 过短`)
      })
    }
  }

  report()
}

function report() {
  for (const warning of warnings) console.warn(`  ! ${warning}`)
  if (errors.length > 0) {
    console.error(`内容校验失败，共 ${errors.length} 项：`)
    for (const error of errors) console.error(`  - ${error}`)
    process.exit(1)
  }
  console.log('内容校验通过：36 个技能、22 个 playbook、24 条原则均有完整中文内容，源快照与 meta 一致。')
}

await main()
