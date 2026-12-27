/// <reference types="node" />
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { SITE_URL } from './head.ts'
import { CSP, PREVIEW_CSP } from './headers.ts'

const read = (path: string) => readFileSync(path, 'utf8')

test('Cloudflare and Vercel send the same CSP', () => {
  expect(read('public/_headers')).toContain(`Content-Security-Policy: ${CSP}`)
  expect(read('vercel.json')).toContain(CSP)
})

test('CSP allows the inline sidebar script by its exact hash', () => {
  const scripts = [...read('index.html').matchAll(/<script>([\s\S]*?)<\/script>/g)]
  expect(scripts).toHaveLength(1)
  const hash = createHash('sha256').update(scripts[0]![1]!).digest('base64')
  expect(CSP).toContain(`script-src 'self' 'sha256-${hash}'`)
})

test('preview CSP works on plain http localhost', () => {
  expect(PREVIEW_CSP).not.toContain('upgrade-insecure-requests')
})

test('sample addresses stay out of search engines', () => {
  expect(read('public/_headers')).toMatch(/workers\.dev\/\*\s+X-Robots-Tag: noindex/)
  expect(read('vercel.json')).toContain('"X-Robots-Tag"')
})

test('robots.txt and sitemap.xml use the live address', () => {
  expect(read('public/robots.txt')).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`)
  expect(read('public/sitemap.xml')).toContain(`<loc>${SITE_URL}/</loc>`)
})
