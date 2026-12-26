#!/usr/bin/env node
/**
 * GitHub Pages 是纯静态托管：把 SPA 入口复制为 404.html，
 * 让 /zh/skills/tdd 这类深链回退到应用，再由 vue-router 接管。
 */
import { copyFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
await copyFile(path.join(dist, 'index.html'), path.join(dist, '404.html'))
await writeFile(path.join(dist, '.nojekyll'), '')
console.log('✓ postbuild: 已生成 dist/404.html 与 dist/.nojekyll')
