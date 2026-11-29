/** Placeholder for content Mark still has to supply. Production build fails while any remain. */
export const TODO = 'TODO'

export function isTodo(value: string): boolean {
  return value.startsWith(TODO)
}

/** Dotted paths of every string value that starts with TODO. */
export function findTodos(obj: unknown, path = ''): string[] {
  if (typeof obj === 'string') return isTodo(obj) ? [path] : []
  if (obj && typeof obj === 'object') {
    return Object.entries(obj).flatMap(([k, v]) => findTodos(v, path ? `${path}.${k}` : k))
  }
  return []
}
