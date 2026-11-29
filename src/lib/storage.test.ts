import { afterEach, expect, test, vi } from 'vitest'
import { safeGet, safeSet } from './storage.ts'

afterEach(() => vi.restoreAllMocks())

test('reads and writes when storage works', () => {
  safeSet('k', 'v')
  expect(safeGet('k')).toBe('v')
})

test('returns null and does not throw when storage is blocked', () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked') })
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
  expect(safeGet('k')).toBeNull()
  expect(() => safeSet('k', 'v')).not.toThrow()
})
