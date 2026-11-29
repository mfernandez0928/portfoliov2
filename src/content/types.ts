import type { IconName } from '../components/icons.ts'

export type SystemId = 'cleanpro' | 'lumina' | 'budget' | 'clinic'

export type System = {
  id: SystemId
  tag: string
  name: string
  blurb: string
  /** Used in the hero Projects tab. */
  short: string
  screenshot: string
  demoUrl: string
  isDemo: boolean
}

export type Service = { icon: IconName; title: string; note: string }
export type Step = { n: string; title: string; note: string }
export type App = { name: string; note: string; url: string }
export type StackRow = { label: string; chips: string[]; ai?: true }
