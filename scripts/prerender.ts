// Injects the server-rendered app into dist/index.html. Runs after the client and SSR builds.
// Runs after `vite build` (client) and `vite build --ssr` (dist-ssr/).
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const MARKER = '<!--app-html-->'
const templatePath = resolve('dist/index.html')
const serverEntry = pathToFileURL(resolve('dist-ssr/entry-server.js')).href

const template = await readFile(templatePath, 'utf8')
if (!template.includes(MARKER)) {
  throw new Error(`prerender: ${MARKER} not found in ${templatePath}`)
}

const mod: { render: () => string } = await import(serverEntry)
const html = mod.render()
if (!html.trim()) {
  throw new Error('prerender: render() returned empty HTML')
}

await writeFile(templatePath, template.replace(MARKER, html))
console.log(`prerender: wrote ${html.length} chars into dist/index.html`)
