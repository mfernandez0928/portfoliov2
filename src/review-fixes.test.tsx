import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test, vi } from 'vitest'

const lenisOpts: { prevent?: (node: HTMLElement) => boolean }[] = []
vi.mock('lenis', () => ({
  default: class {
    constructor(o: { prevent?: (node: HTMLElement) => boolean }) {
      lenisOpts.push(o)
    }
    raf() {}
    destroy() {}
  },
}))

type Listener = () => void
function stubMedia(mobile: boolean) {
  const listeners: Listener[] = []
  const state = { mobile }
  vi.stubGlobal('matchMedia', (q: string) => ({
    get matches() {
      if (q.includes('max-width: 900px')) return state.mobile
      return false
    },
    addEventListener: (_: string, l: Listener) => listeners.push(l),
    removeEventListener: () => {},
  }))
  return {
    resize(toMobile: boolean) {
      state.mobile = toMobile
      listeners.forEach((l) => l())
    },
  }
}

afterEach(() => {
  vi.unstubAllGlobals()
  document.documentElement.classList.remove('nav', 'col', 'motion')
})

test('closed mobile drawer is inert; open drawer is not', async () => {
  stubMedia(true)
  const { default: App } = await import('./App.tsx')
  const { container } = render(<App />)
  const aside = container.querySelector('aside.sb')!
  expect(aside).toHaveAttribute('inert')
  await userEvent.click(screen.getByRole('button', { name: 'Open menu' }))
  expect(aside).not.toHaveAttribute('inert')
})

test('desktop sidebar is never inert', async () => {
  stubMedia(false)
  const { default: App } = await import('./App.tsx')
  const { container } = render(<App />)
  expect(container.querySelector('aside.sb')).not.toHaveAttribute('inert')
})

test('growing past 900px closes an open drawer', async () => {
  const media = stubMedia(true)
  const { default: App } = await import('./App.tsx')
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: 'Open menu' }))
  expect(document.documentElement).toHaveClass('nav')
  act(() => media.resize(false))
  expect(document.documentElement).not.toHaveClass('nav')
})

test('sidebar nav opts out of smooth-scroll hijack', async () => {
  stubMedia(false)
  const { default: App } = await import('./App.tsx')
  const { container } = render(<App />)
  expect(container.querySelector('nav.scroll')).toHaveAttribute('data-lenis-prevent')
})

test('lenis ignores wheel while the drawer is open', async () => {
  stubMedia(false)
  const { initMotion } = await import('./motion/motion.ts')
  const stop = initMotion()
  const prevent = lenisOpts.at(-1)?.prevent
  expect(prevent).toBeTypeOf('function')
  expect(prevent!(document.body)).toBe(false)
  document.documentElement.classList.add('nav')
  expect(prevent!(document.body)).toBe(true)
  stop()
})
