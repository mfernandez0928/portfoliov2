import type { App, Service, Step, System } from './types.ts'

export const services: Service[] = [
  { icon: 'cog', title: 'Business systems', note: 'Job orders, staff, records' },
  { icon: 'box', title: 'POS & inventory', note: 'Check stock from your phone' },
  { icon: 'chart', title: 'Dashboards', note: 'Numbers you can trust' },
  { icon: 'globe', title: 'Websites', note: 'Fast, custom, yours' },
]

export const process: Step[] = [
  { n: '01', title: 'Free systems check', note: 'We look at how you work now.' },
  { n: '02', title: 'Plan & quote', note: 'Fixed scope, clear price.' },
  { n: '03', title: 'Build', note: 'AI-assisted, every line reviewed by me.' },
  { n: '04', title: 'Handover & support', note: 'You own the code.' },
]

export const systemsIntro = {
  label: 'SAMPLE SYSTEMS',
  title: 'Open one and try it.',
  text: 'Built around real business workflows, loaded with sample data.',
}

export const systems: System[] = [
  {
    id: 'cleanpro', tag: 'SERVICE BUSINESS', name: 'CleanPro', short: 'Cleaning operations',
    blurb: 'Staff hours, tasks, checklists, analytics.',
    screenshot: 'TODO: CleanPro screenshot', demoUrl: 'TODO: CleanPro demo URL', isDemo: true,
  },
  {
    id: 'lumina', tag: 'HOSPITALITY', name: 'Lumina Resort POS', short: 'Bookings & sales',
    blurb: 'Bookings, sales and daily totals.',
    screenshot: '/images/projects/Lumina-dashboard.webp', demoUrl: 'TODO: Lumina demo URL', isDemo: true,
  },
  {
    id: 'budget', tag: 'FINANCE', name: 'Budget Tracker Pro', short: 'Finance dashboard',
    blurb: 'Accounts, charts, CSV import, multi-currency.',
    screenshot: '/images/projects/BudgetTrackerPro.webp', demoUrl: 'TODO: Budget Tracker demo URL', isDemo: true,
  },
  {
    id: 'clinic', tag: 'HEALTHCARE', name: 'Clinic Care', short: 'Appointments',
    blurb: 'Services and appointment flow.',
    screenshot: '/images/projects/clinic-care.webp', demoUrl: 'TODO: Clinic Care URL', isDemo: false,
  },
]

export const apps: App[] = [
  { name: 'Oma Suomi', note: 'Offline app for learning Finnish', url: 'https://omasuomikieli.vercel.app/' },
  { name: 'Command Center', note: 'Local-first task manager', url: '' },
]
