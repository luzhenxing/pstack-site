#!/usr/bin/env node
/**
 * 从 cursor/plugins 仓库同步 pstack 原文到 content/source/。
 * 只写 content/source/，绝不改动 content/zh/ 下的人工中文精讲。
 * 用法：npm run sync   （可选环境变量 GITHUB_TOKEN 提升 API 限额）
 */
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import YAML from 'yaml'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, 'content', 'source')
const REPO = 'cursor/plugins'
const REF = 'main'
const PREFIX = 'pstack'
const API = `https://api.github.com/repos/${REPO}`
const RAW = `https://raw.githubusercontent.com/${REPO}`

const token = process.env.GITHUB_TOKEN
const apiHeaders = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'pstack-site-sync',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
}

async function ghJson(relative) {
  const res = await fetch(`${API}/${relative}`, { headers: apiHeaders })
  if (!res.ok) {
    const hint = res.status === 403 && res.headers.get('x-ratelimit-remaining') === '0'
      ? '（GitHub API 限额已用尽，请设置 GITHUB_TOKEN 后重试）'
      : ''
    throw new Error(`GitHub API ${res.status} ${relative}${hint}`)
  }
  return res.json()
}

async function fetchRaw(relative, commit) {
  const url = `${RAW}/${commit}/${relative}`
  let lastError
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'pstack-site-sync' } })
      if (res.ok) return await res.text()
      if (res.status === 404) throw new Error(`404 ${relative}`)
      lastError = new Error(`HTTP ${res.status} ${relative}`)
    } catch (error) {
      lastError = error
      if (String(error).includes('404')) break
    }
    await new Promise((resolve) => setTimeout(resolve, 400 * (attempt + 1)))
  }
  throw new Error(`下载失败：${lastError?.message ?? relative}`)
}

function parseFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!match) return { data: {}, body: text }
  try {
    const data = YAML.parse(match[1]) ?? {}
    return { data: typeof data === 'object' ? data : {}, body: text.slice(match[0].length) }
  } catch (error) {
    console.warn(`  ! frontmatter 解析失败，按无 frontmatter 处理：${error.message}`)
    return { data: {}, body: text }
  }
}

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length)
  let cursor = 0
  async function worker() {
    while (cursor < items.length) {
      const index = cursor
      cursor += 1
      results[index] = await fn(items[index], index)
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker))
  return results
}

function sortBySlug(a, b) {
  return a.slug.localeCompare(b.slug, 'en')
}

async function main() {
  console.log('→ 读取 cursor/plugins main 分支与 pstack 目录…')
  const [branch, skillsListing, playbooksListing] = await Promise.all([
    ghJson(`branches/${REF}`),
    ghJson(`contents/${PREFIX}/skills?ref=${REF}`),
    ghJson(`contents/${PREFIX}/skills/poteto-mode/playbooks?ref=${REF}`),
  ])
  const commit = branch.commit.sha
  const shortCommit = commit.slice(0, 7)

  const skillDirs = skillsListing.filter((entry) => entry.type === 'dir').map((entry) => entry.name).sort()
  const playbookFiles = playbooksListing
    .filter((entry) => entry.type === 'file' && entry.name.endsWith('.md'))
    .map((entry) => entry.name)
    .sort()

  const skillSlugs = skillDirs.filter((name) => !name.startsWith('principle-'))
  const principleDirs = skillDirs.filter((name) => name.startsWith('principle-'))

  const requests = []
  for (const slug of skillSlugs) {
    requests.push({
      kind: 'skill', slug,
      remote: `${PREFIX}/skills/${slug}/SKILL.md`,
      local: `skills/${slug}.md`,
    })
  }
  for (const slug of principleDirs.map((name) => name.replace(/^principle-/, ''))) {
    requests.push({
      kind: 'principle', slug,
      remote: `${PREFIX}/skills/principle-${slug}/SKILL.md`,
      local: `principles/${slug}.md`,
    })
  }
  for (const file of playbookFiles) {
    requests.push({
      kind: 'playbook', slug: file.replace(/\.md$/, ''),
      remote: `${PREFIX}/skills/poteto-mode/playbooks/${file}`,
      local: `playbooks/${file}`,
    })
  }
  requests.push(
    { kind: 'root', slug: 'plugin', remote: `${PREFIX}/plugin.json`, local: 'plugin.json' },
    { kind: 'root', slug: 'readme', remote: `${PREFIX}/README.md`, local: 'README.md' },
    { kind: 'root', slug: 'license', remote: `${PREFIX}/LICENSE`, local: 'LICENSE' },
  )

  console.log(`→ 下载 ${requests.length} 个文件 @ ${shortCommit}…`)
  const downloaded = await mapLimit(requests, 6, async (req) => {
    const text = await fetchRaw(req.remote, commit)
    return { ...req, text, data: req.kind === 'root' ? {} : parseFrontmatter(text).data }
  })

  const plugin = JSON.parse(downloaded.find((item) => item.local === 'plugin.json').text)
  const rawBase = `${RAW}/${commit}/${PREFIX}`
  const webBase = `https://github.com/${REPO}/blob/${commit}/${PREFIX}`

  const skills = downloaded
    .filter((item) => item.kind === 'skill')
    .map((item) => ({
      slug: item.slug,
      name: String(item.data.name ?? item.slug),
      description: String(item.data.description ?? ''),
      disableModelInvocation: item.data['disable-model-invocation'] === true,
      sourcePath: item.remote,
      rawUrl: `${RAW}/${commit}/${item.remote}`,
      githubUrl: `${webBase}/skills/${item.slug}/SKILL.md`,
    }))
    .sort(sortBySlug)

  const playbooks = downloaded
    .filter((item) => item.kind === 'playbook')
    .map((item) => ({
      slug: item.slug,
      name: String(item.data.name ?? item.slug),
      description: String(item.data.description ?? ''),
      sourcePath: item.remote,
      rawUrl: `${RAW}/${commit}/${item.remote}`,
      githubUrl: `${webBase}/skills/poteto-mode/playbooks/${item.slug}.md`,
    }))
    .sort(sortBySlug)

  const principles = downloaded
    .filter((item) => item.kind === 'principle')
    .map((item) => ({
      slug: item.slug,
      name: String(item.data.name ?? `principle-${item.slug}`),
      description: String(item.data.description ?? ''),
      sourcePath: item.remote,
      rawUrl: `${RAW}/${commit}/${item.remote}`,
      githubUrl: `${webBase}/skills/principle-${item.slug}/SKILL.md`,
    }))
    .sort(sortBySlug)

  const meta = {
    repo: REPO,
    pstackPath: PREFIX,
    ref: REF,
    commit,
    shortCommit,
    syncedAt: new Date().toISOString(),
    pluginVersion: String(plugin.version ?? 'unknown'),
    pluginName: String(plugin.name ?? 'pstack'),
    webBase,
    rawBase,
    counts: { skills: skills.length, playbooks: playbooks.length, principles: principles.length },
    skills,
    playbooks,
    principles,
  }

  // 全部下载完成后再落盘；先清理旧快照里的过期文件。
  await mkdir(OUT, { recursive: true })
  for (const dir of ['skills', 'principles', 'playbooks']) {
    const target = path.join(OUT, dir)
    await mkdir(target, { recursive: true })
    const wanted = new Set(
      downloaded.filter((item) => item.local.startsWith(`${dir}/`)).map((item) => path.basename(item.local)),
    )
    for (const existing of await readdir(target)) {
      if (!wanted.has(existing)) await rm(path.join(target, existing), { force: true })
    }
  }

  let changed = 0
  async function writeIfChanged(file, content) {
    const target = path.join(OUT, file)
    await mkdir(path.dirname(target), { recursive: true })
    let previous = null
    try { previous = await readFile(target, 'utf8') } catch { /* new file */ }
    if (previous !== content) {
      await writeFile(target, content, 'utf8')
      changed += 1
    }
  }
  for (const item of downloaded) await writeIfChanged(item.local, item.text)

  // meta 去掉时间戳后比较，避免无变化时也刷新 syncedAt。
  let previousMeta = null
  try { previousMeta = JSON.parse(await readFile(path.join(OUT, 'meta.json'), 'utf8')) } catch { /* new */ }
  const contentUnchanged = previousMeta && JSON.stringify({ ...previousMeta, syncedAt: '' }) === JSON.stringify({ ...meta, syncedAt: '' })
  if (contentUnchanged) {
    meta.syncedAt = previousMeta.syncedAt
  } else {
    changed += 1
  }
  await writeIfChanged('meta.json', `${JSON.stringify(meta, null, 2)}\n`)

  console.log(`✓ 已同步 pstack v${meta.pluginVersion} @ ${shortCommit} → ${skills.length} skills / ${playbooks.length} playbooks / ${principles.length} principles（${changed} 个文件有变化）`)
  console.log('  快照位置：content/source/（中文精讲目录 content/zh/ 未被触碰）')
}

main().catch((error) => {
  console.error(`✗ 同步失败：${error.message}`)
  process.exitCode = 1
})
