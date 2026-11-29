import { useSyncExternalStore } from 'react'
import { safeGet, safeSet } from './storage.ts'

const KEY = 'sbcol'
const listeners = new Set<() => void>()
let memory: boolean | null = null // used when storage is blocked

function read(): boolean {
  const saved = safeGet(KEY)
  return saved === null ? (memory ?? false) : saved === '1'
}

export function setCollapsed(value: boolean): void {
  memory = value
  safeSet(KEY, value ? '1' : '0')
  listeners.forEach((l) => l())
}

/** Sidebar collapsed preference. Server snapshot is `false`; the client re-renders with the saved value after hydration. */
export function useCollapsed(): boolean {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    read,
    () => false,
  )
}

/** Test helper: forget the in-memory fallback. */
export function resetCollapsedMemory(): void {
  memory = null
}
