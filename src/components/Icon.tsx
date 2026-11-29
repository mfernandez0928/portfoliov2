import { symbolId, type IconName } from './IconSprite.tsx'

type Props = { name: IconName; className?: string; label?: string }

export function Icon({ name, className = 'i', label }: Props) {
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true as const }
  return (
    <svg className={className} focusable="false" {...a11y}>
      <use href={`#${symbolId(name)}`} />
    </svg>
  )
}
