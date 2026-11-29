import { expect, test } from 'vitest'
import { render } from './entry-server.tsx'

test('prerendered HTML contains every section and the projects panel', () => {
  const html = render()
  expect(html).toContain('Your business,')
  for (const id of ['home', 'about', 'systems', 'apps', 'contact']) expect(html).toContain(`id="${id}"`)
  expect(html).toMatch(/id="p1"[^>]*role="tabpanel"/)
  expect(html).toContain('Budget Tracker Pro')
})
