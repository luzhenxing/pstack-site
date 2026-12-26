/**
 * 把中文精讲里的行内 Markdown（主要是反引号代码）还原为纯文本，
 * 供卡片摘要、搜索片段、meta 描述等不适合渲染 HTML 的位置使用。
 */
export function plainText(input: string): string {
  return input.replace(/`/g, '')
}
