/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { content } from './src/content/index.ts'
import { findTodos } from './src/content/todo.ts'
import { renderHead, resolveSiteUrl } from './src/seo/head.ts'
import { PREVIEW_CSP } from './src/seo/headers.ts'

// Production build fails while content still has TODOs. Use `npm run build:draft` to preview with them.
function contentCheck(): Plugin {
  let enabled = false
  return {
    name: 'content-todo-check',
    apply: 'build',
    configResolved(config) {
      enabled = config.mode === 'production' && !config.build.ssr
    },
    buildStart() {
      if (!enabled) return
      const todos = findTodos(content)
      if (todos.length > 0) {
        this.error(
          `Content has ${todos.length} TODO(s). Fill them in src/content/ or run \`npm run build:draft\`.\n  ` +
            todos.join('\n  '),
        )
      }
    },
  }
}

// Title, meta, OG and JSON-LD from src/seo/head.ts (dev and build).
function seoHead(): Plugin {
  return {
    name: 'seo-head',
    transformIndexHtml(html) {
      if (!html.includes('<!--app-head-->')) throw new Error('seo-head: <!--app-head--> missing in index.html')
      return html.replace('<!--app-head-->', renderHead(resolveSiteUrl(process.env.SITE_URL)))
    },
  }
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [contentCheck(), seoHead(), react(), tailwindcss()],
  // SSR bundle only renders HTML; it needs no copy of public/.
  build: { sourcemap: false, copyPublicDir: !isSsrBuild },
  // Same policy as the live site, so `npm run preview` and the e2e tests catch CSP problems.
  preview: { headers: { 'Content-Security-Policy': PREVIEW_CSP } },
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: ['src/**/*.test.{ts,tsx}', 'scripts/**/*.test.ts'],
  },
}))
