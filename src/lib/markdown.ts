import DOMPurify from 'dompurify'
import { marked } from 'marked'

const REPO_BLOB = 'https://github.com/cursor/plugins/blob/main/'

function stripFrontmatter(markdown: string): string {
  return markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '').trimStart()
}

function stripLeadingHeading(markdown: string): string {
  return markdown.replace(/^#{1,3}\s+.*\r?\n+/, '')
}

/**
 * 把上游 Markdown 渲染为安全的 HTML，并把相对链接改写到固定提交的 GitHub 源码页。
 * 只在浏览器端调用（详情页懒渲染），所以可以放心使用 DOMParser。
 */
export function renderUpstream(markdown: string, sourcePath: string, options?: { stripTitle?: boolean }): string {
  let md = stripFrontmatter(markdown)
  if (options?.stripTitle) md = stripLeadingHeading(md)
  const rawHtml = marked.parse(md, { async: false, gfm: true }) as string
  const clean = DOMPurify.sanitize(rawHtml)
  const baseDir = sourcePath.includes('/') ? sourcePath.slice(0, sourcePath.lastIndexOf('/') + 1) : ''
  const doc = new DOMParser().parseFromString(`<div id="root">${clean}</div>`, 'text/html')
  const root = doc.getElementById('root')
  if (!root) return clean
  root.querySelectorAll('a').forEach((a) => {
    const href = a.getAttribute('href') ?? ''
    if (/^(https?:|mailto:|#)/i.test(href)) {
      if (/^https?:/i.test(href)) {
        a.setAttribute('target', '_blank')
        a.setAttribute('rel', 'noopener noreferrer')
      }
      return
    }
    try {
      const absolute = href.startsWith('/') && !href.startsWith('//')
        ? REPO_BLOB + href.replace(/^\/+/, '')
        : new URL(href, REPO_BLOB + baseDir).toString()
      a.setAttribute('href', absolute)
      a.setAttribute('target', '_blank')
      a.setAttribute('rel', 'noopener noreferrer')
    } catch {
      a.removeAttribute('href')
    }
  })
  return root.innerHTML
}

/**
 * 渲染中文精讲里的行内 Markdown（如 `code`），输出经过清洗的 HTML。
 * 仅用于本站自己维护的 content/zh 内容；仍走 DOMPurify，避免意外注入。
 */
export function renderInline(markdown: string): string {
  const raw = marked.parseInline(markdown, { async: false, gfm: true }) as string
  return DOMPurify.sanitize(raw)
}
