/// <reference types="node" />
import { afterEach, expect, test, vi } from 'vitest'
import { readFileSync } from 'node:fs'
import { initMotion } from './motion.ts'

const css = readFileSync('src/styles/site.css', 'utf8')

afterEach(() => {
  vi.unstubAllGlobals()
  document.documentElement.classList.remove('motion')
})

test('reveal and chibi hiding only apply under html.motion (content visible without JS)', () => {
  const hiding = css.split('}').filter((rule) => /opacity:0/.test(rule) && /\.(rv|chibi)\b/.test(rule))
  expect(hiding.length).toBeGreaterThan(0)
  for (const rule of hiding) expect(rule).toMatch(/html\.motion/)
})

test('reduced motion: no motion class and no smooth scroll', () => {
  vi.stubGlobal('matchMedia', (q: string) => ({ matches: q.includes('reduce'), addEventListener() {}, removeEventListener() {} }))
  const stop = initMotion()
  expect(document.documentElement).not.toHaveClass('motion')
  expect(document.documentElement).not.toHaveClass('lenis')
  stop()
})

test('normal motion: adds html.motion and cleans up', () => {
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
  const stop = initMotion()
  expect(document.documentElement).toHaveClass('motion')
  stop()
  expect(document.documentElement).not.toHaveClass('motion')
})
