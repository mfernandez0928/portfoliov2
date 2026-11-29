import type { StackRow } from './types.ts'

export const focus = {
  now: 'Business systems for small businesses',
  sub: 'POS, inventory, dashboards and websites, shaped around how each business works.',
  rows: [
    { label: 'AI assistants', chips: ['Claude Code', 'Hermes', 'Gemini', 'GPT'], ai: true },
    { label: 'Languages', chips: ['TypeScript', 'JavaScript', 'Python', 'PHP'] },
    { label: 'Frameworks', chips: ['React', 'Next.js', 'Node.js', 'Express', 'Vite', 'Tailwind'] },
    { label: 'Data', chips: ['Firebase', 'Supabase', 'MySQL', 'Google Sheets'] },
    { label: 'Tools', chips: ['Git', 'GitHub', 'Vercel', 'Figma'] },
  ] satisfies StackRow[],
  note: 'AI tools help me write and test faster. I design, review and ship every system myself.',
}
