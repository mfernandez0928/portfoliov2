import { focus } from './focus.ts'
import { contact, hero, profile } from './site.ts'
import { apps, process, services, systems, systemsIntro } from './work.ts'

export const content = { profile, hero, contact, focus, services, process, systemsIntro, systems, apps }
export type Content = typeof content
