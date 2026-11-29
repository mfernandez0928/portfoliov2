import { describe, expect, test } from 'vitest'
import { content } from './index.ts'
import { findTodos, isTodo } from './todo.ts'

describe('findTodos', () => {
  test('returns dotted paths of TODO strings', () => {
    expect(findTodos({ a: { b: 'TODO x' }, c: 'fine' })).toEqual(['a.b'])
  })
  test('walks arrays with index paths', () => {
    expect(findTodos({ list: [{ u: 'ok' }, { u: 'TODO' }] })).toEqual(['list.1.u'])
  })
})

describe('content', () => {
  test('has the four sample systems in order', () => {
    expect(content.systems.map((s) => s.id)).toEqual(['cleanpro', 'lumina', 'budget', 'clinic'])
  })

  test('every filled demo URL is https', () => {
    for (const s of content.systems) {
      if (!isTodo(s.demoUrl)) expect(s.demoUrl).toMatch(/^https:\/\//)
    }
  })

  test('focus stack rows match the approved mockup', () => {
    expect(content.focus.rows).toEqual([
      { label: 'AI assistants', chips: ['Claude Code', 'Hermes', 'Gemini', 'GPT'], ai: true },
      { label: 'Languages', chips: ['TypeScript', 'JavaScript', 'Python', 'PHP'] },
      { label: 'Frameworks', chips: ['React', 'Next.js', 'Node.js', 'Express', 'Vite', 'Tailwind'] },
      { label: 'Data', chips: ['Firebase', 'Supabase', 'MySQL', 'Google Sheets'] },
      { label: 'Tools', chips: ['Git', 'GitHub', 'Vercel', 'Figma'] },
    ])
  })

  test('no fake social proof in copy', () => {
    expect(JSON.stringify(content)).not.toMatch(/trusted by/i)
  })

  test('known TODOs are exactly the missing assets from Mark', () => {
    expect(findTodos(content).sort()).toEqual(
      [
        'systems.0.demoUrl',
        'systems.0.screenshot',
        'systems.1.demoUrl',
        'systems.2.demoUrl',
        'systems.3.demoUrl',
      ].sort(),
    )
  })
})

test('about copy does not repeat itself', () => {
  expect(content.profile.bio).not.toMatch(/Founder of FerruleOps/)
  expect(content.profile.background).not.toMatch(/aspiring/i)
  expect(content.profile.background).not.toMatch(/^I build/)
})

test('booking and app links are live https URLs', () => {
  expect(content.contact.bookingUrl).toBe('https://cal.com/mark-ronaldo-fernandez-ii-kbuv87')
  expect(content.apps.find((a) => a.name === 'Oma Suomi')?.url).toBe('https://omasuomikieli.vercel.app/')
})
