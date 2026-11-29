import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test, vi } from 'vitest'
import { resetCollapsedMemory } from '../lib/collapsed.ts'
import { Sidebar } from './Sidebar.tsx'

const noop = () => {}

afterEach(() => {
  vi.restoreAllMocks()
  document.documentElement.classList.remove('col')
  localStorage.clear()
  resetCollapsedMemory()
})

test('collapse toggle flips state, html class and saved preference', async () => {
  render(<Sidebar open={false} onClose={noop} onOpenTab={noop} />)
  await userEvent.click(screen.getByRole('button', { name: 'Collapse sidebar' }))
  expect(document.documentElement).toHaveClass('col')
  expect(localStorage.getItem('sbcol')).toBe('1')
  expect(screen.getByRole('button', { name: 'Expand sidebar' })).toBeInTheDocument()
})

test('starts collapsed when the saved preference says so', () => {
  localStorage.setItem('sbcol', '1')
  render(<Sidebar open={false} onClose={noop} onOpenTab={noop} />)
  expect(screen.getByRole('button', { name: 'Expand sidebar' })).toBeInTheDocument()
})

test('toggle still works when storage is blocked', async () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked') })
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
  render(<Sidebar open={false} onClose={noop} onOpenTab={noop} />)
  await userEvent.click(screen.getByRole('button', { name: 'Collapse sidebar' }))
  expect(document.documentElement).toHaveClass('col')
})

test('sample systems submenu toggles via aria-expanded', async () => {
  render(<Sidebar open={false} onClose={noop} onOpenTab={noop} />)
  const btn = screen.getByRole('button', { name: /Sample systems/ })
  expect(btn).toHaveAttribute('aria-expanded', 'true')
  await userEvent.click(btn)
  expect(btn).toHaveAttribute('aria-expanded', 'false')
})

test('services and how-i-work links open hero tabs', async () => {
  const onOpenTab = vi.fn()
  render(<Sidebar open={false} onClose={noop} onOpenTab={onOpenTab} />)
  await userEvent.click(screen.getByRole('link', { name: 'How I work' }))
  expect(onOpenTab).toHaveBeenCalledWith('p3')
})

test('shows verified badge and both clocks', () => {
  render(<Sidebar open={false} onClose={noop} onOpenTab={noop} />)
  expect(screen.getByRole('img', { name: 'Verified' })).toBeInTheDocument()
  expect(screen.getByText(/^PH/)).toBeInTheDocument()
  expect(screen.getByText(/^FI/)).toBeInTheDocument()
})
