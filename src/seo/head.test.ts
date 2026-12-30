import { expect, test } from 'vitest'
import { renderHead, resolveSiteUrl } from './head.ts'

const head = renderHead('https://markdev.frlops.com')

test('title, description and canonical', () => {
  expect(head).toContain('<title>Mark Fernandez — Systems Developer</title>')
  expect(head).toContain('content="I build web systems, dashboards and websites for businesses in the Philippines and Finland."')
  expect(head).toContain('<link rel="canonical" href="https://markdev.frlops.com/" />')
})

test('open graph image is absolute', () => {
  expect(head).toContain('property="og:image" content="https://markdev.frlops.com/og.png"')
})

test('logo icons for browser tabs and phone home screens', () => {
  expect(head).toContain('href="/logo/icon-96.png"')
  expect(head).toContain('rel="apple-touch-icon" href="/apple-touch-icon.png"')
})

test('JSON-LD Person links to FerruleOps and cannot break out of its script tag', () => {
  expect(head).toContain('"@type":"Person"')
  expect(head).toContain('https://frlops.com/')
  const ld = head.slice(head.indexOf('ld+json">') + 9, head.lastIndexOf('</script>'))
  expect(ld).not.toContain('<')
})

test('SITE_URL must be bare https', () => {
  expect(resolveSiteUrl(undefined)).toBe('https://markdev.frlops.com')
  expect(() => resolveSiteUrl('http://x.com')).toThrow()
})
