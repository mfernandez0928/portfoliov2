import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { useAutoCycle } from './useAutoCycle.ts'

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

test('advances every interval and wraps around', () => {
  const { result } = renderHook(() => useAutoCycle(3, 3500, false))
  expect(result.current[0]).toBe(0)
  act(() => void vi.advanceTimersByTime(3500))
  expect(result.current[0]).toBe(1)
  act(() => void vi.advanceTimersByTime(7000))
  expect(result.current[0]).toBe(0)
})

test('does not advance while paused', () => {
  const { result } = renderHook(() => useAutoCycle(3, 3500, true))
  act(() => void vi.advanceTimersByTime(10_000))
  expect(result.current[0]).toBe(0)
})
