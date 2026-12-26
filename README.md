# pstack 中文指南

面向 [Lauren Tan（poteto）的 pstack](https://github.com/cursor/plugins/tree/main/pstack) 的非官方双语导读站。用 Vue 3 + Vite + TypeScript + Tailwind CSS v4 写成，把 pstack 的 Skills、Playbooks 和工程原则整理成一本可检索、可深读的手册；中文精讲与英文界面可随时切换。

> 这是非官方社区项目，不是 Cursor 或作者的官方文档。英文原文版权归原作者所有；中文精讲是人工整理的导读，不是逐字翻译，具体规则以上游原文为准。

## 内容

当前快照来自 `cursor/plugins` 的 `pstack/` 目录：**v0.15.51 · 3f7f415**（同步时间与完整 commit 见 `content/source/meta.json`）。

- **36 个 Skills**：其中 8 个首页核心技能，按构建、审查、写作、并行、元技能等维度分类；每个都有中文精讲与 English 原文。
- **22 条 Playbooks**：修 bug、查性能、重构、接管会话等任务流程，标明阶段数与触发方式。
- **24 条工程原则**：来自 pstack `PRINCIPLES.md`，按主题归组阅读，中文精讲与英文版本同步提供。
- **安装与上手**：Cursor 一键添加、Claude Code 插件市场安装、模型与预算配置、第一个任务怎么写。
- **站内搜索**：`Ctrl K` 或 `/` 唤起，本地匹配技能、Playbook 与原则，支持方向键与回车；英文界面下显示英文结果与摘要。
- **中英双语**：右上角的 `中 / EN` 切换整站语言。未手动选择过时跟随浏览器语言（`zh*` 用中文，其余用英文）；手动选择后写入 `localStorage` 的 `pstack-locale`，并在下一次打开时保留。英文界面直接展示英文标题、摘要、界面文案与上游原文；中文界面的详情页仍保留「中文精讲 / English 原文」单选。
- **首页工作信条带**：首屏下方用静态的六栏索引带呈现「先理解，再动手 / 深度优先 / 让测试说话 / 删除也是贡献 / 并行探索，顺序整合 / 把过程写下来」，不再使用循环跑马灯，任何宽度下都不会滚出可视区。
- 浅色 / 深色主题、移动端导航、命令一键复制、详情页目录锚点。

## 本地运行

需要 Node.js 与 npm（建议使用当前 LTS）。

```powershell
npm install
npm run dev
```

开发服务器默认在 `http://127.0.0.1:5173`。

```powershell
npm run build            # vue-tsc 类型检查 + Vite 构建 + 生成 Pages 回退文件
npm run preview          # 本地预览 dist，默认 http://127.0.0.1:4173
npm run validate:content # 校验中文精讲完整性、数量与快照一致性
npm run sync             # 重新拉取上游 pstack 原文到 content/source/
```

`npm run sync` 需要联网；GitHub API 限流时可设置 `GITHUB_TOKEN`。它只覆盖 `content/source/`，不会改动 `content/zh/` 下的人工中文精讲。上游更新后请先看 `git diff content/source/`，再按需更新精讲并重新校验、构建。

## 目录结构

```text
src/
  views/         首页、Skills、Playbooks、原则、上手指南与详情页
  components/    首屏、卡片、搜索弹层、Markdown 精讲正文、命令复制等
  data/          内容索引、分类、原则与搜索
  i18n/          语言状态、中英切换与分模块界面词典（common / home / catalog / install）
  composables/   页面元信息、主题、搜索弹层状态
  lib/           Markdown 渲染（marked + DOMPurify）、文本清洗、剪贴板
  style.css      全套设计样式与明暗主题变量
content/
  source/        上游 pstack 快照（由 sync 生成，请勿手改）
  zh/            人工中文精讲（skills / playbooks）与中文原则
scripts/
  sync-pstack.mjs        同步上游快照
  validate-content.mjs   内容校验
  postbuild.mjs          生成 404.html 与 .nojekyll
docs/
  content-schema.md      精讲 JSON 字段与写作规范
public/                  站点图标等静态资源
```

## 内容维护

- 中文精讲文件位于 `content/zh/skills/<slug>.json` 与 `content/zh/playbooks/<slug>.json`；字段、篇幅和写作原则见 [docs/content-schema.md](docs/content-schema.md)。
- 详情页将中文精讲与 `content/source/` 原文并排提供：中文精讲渲染结构化字段，English 原文直接渲染上游 Markdown。
- 来源链接固定到快照 commit；页脚与详情档案展示的版本号来自同步元数据。

## 部署到 GitHub Pages

仓库自带 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)：

1. 将项目推送到 GitHub 仓库的 `main` 分支。
2. 在仓库 **Settings → Pages → Build and deployment** 中把 Source 设为 **GitHub Actions**。
3. 推送后 workflow 会校验内容、以 `/<仓库名>/` 为 base 构建，并发布 `dist/`；也可在 Actions 页手动触发。

站点使用 History 路由，`postbuild.mjs` 会把 `index.html` 复制为 `404.html` 以支持深链回退。如果部署到用户/组织主页仓库（`<user>.github.io`）或绑定了自定义域名，请把 workflow 里的 `VITE_BASE` 改为 `/`。如果仓库默认分支不是 `main`，同步调整 workflow 的 `on.push.branches`。

## 已知边界

- 纯静态站点，无后端；搜索索引随打包体积一起加载，首次打开会下载应用脚本与字体（Vite 会提示有 chunk 超过 500 kB）。
- 站内不包含 pstack 的安装脚本本体；安装与使用以 Cursor / Claude Code 的插件机制和上游仓库为准。
- 中文精讲按快照版本整理。点「对比上游原文」或 GitHub 链接可查看固定 commit 的原文；上游后续变化需要重新同步与人工复核。
