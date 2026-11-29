import { useEffect, type RefObject } from 'react'

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

/** While active: focus the first item, keep Tab inside `ref`, close on Escape; on release return focus. */
export function useFocusTrap(
  ref: RefObject<HTMLElement | null>,
  active: boolean,
  returnFocusTo: RefObject<HTMLElement | null>,
  onEscape: () => void,
): void {
  useEffect(() => {
    const root = ref.current
    if (!active || !root) return
    const items = () => [...root.querySelectorAll<HTMLElement>(FOCUSABLE)]
    items()[0]?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onEscape()
        return
      }
      if (e.key !== 'Tab') return
      const list = items()
      const first = list[0]
      const last = list[list.length - 1]
      if (!first || !last) return
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    const back = returnFocusTo.current
    return () => {
      document.removeEventListener('keydown', onKey)
      back?.focus()
    }
  }, [ref, active, returnFocusTo, onEscape])
}
