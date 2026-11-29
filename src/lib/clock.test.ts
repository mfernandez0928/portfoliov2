import { expect, test } from 'vitest'
import { formatClock } from './clock.ts'

test('Helsinki summer time is UTC+3', () => {
  expect(formatClock(new Date('2026-07-01T12:00:00Z'), 'Europe/Helsinki')).toBe('15:00')
})
test('Helsinki winter time is UTC+2', () => {
  expect(formatClock(new Date('2026-01-15T12:00:00Z'), 'Europe/Helsinki')).toBe('14:00')
})
test('Manila is UTC+8 all year', () => {
  expect(formatClock(new Date('2026-01-15T12:00:00Z'), 'Asia/Manila')).toBe('20:00')
})
