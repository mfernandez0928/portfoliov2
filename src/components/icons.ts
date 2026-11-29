export const ICON_NAMES = [
  'arrow', 'cog', 'box', 'chart', 'globe', 'cal', 'home', 'user', 'grid',
  'layers', 'route', 'mail', 'menu', 'x', 'chevL', 'chevD', 'badge',
] as const

export type IconName = (typeof ICON_NAMES)[number]

/** Symbol id for an icon. `home` is `i-home` so it never clashes with section `#home`. */
export function symbolId(name: IconName): string {
  return name === 'home' ? 'i-home' : name
}
