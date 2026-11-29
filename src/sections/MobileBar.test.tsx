import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test } from 'vitest'
import App from '../App.tsx'

afterEach(() => document.documentElement.classList.remove('nav', 'col'))

const menu = () => screen.getByRole('button', { name: 'Open menu' })

test('menu button opens the drawer and moves focus into it', async () => {
  render(<App />)
  await userEvent.click(menu())
  expect(menu()).toHaveAttribute('aria-expanded', 'true')
  expect(document.documentElement).toHaveClass('nav')
  expect(screen.getByRole('button', { name: 'Close menu' })).toHaveFocus()
})

test('Escape closes the drawer and returns focus to the menu button', async () => {
  render(<App />)
  await userEvent.click(menu())
  await userEvent.keyboard('{Escape}')
  expect(document.documentElement).not.toHaveClass('nav')
  expect(menu()).toHaveFocus()
})

test('clicking the scrim closes the drawer', async () => {
  const { container } = render(<App />)
  await userEvent.click(menu())
  await userEvent.click(container.querySelector('.scrim')!)
  expect(menu()).toHaveAttribute('aria-expanded', 'false')
})

test('clicking a nav link closes the drawer', async () => {
  render(<App />)
  await userEvent.click(menu())
  await userEvent.click(screen.getByRole('link', { name: 'About' }))
  expect(menu()).toHaveAttribute('aria-expanded', 'false')
})

test('Tab from the last drawer item wraps to the first', async () => {
  render(<App />)
  await userEvent.click(menu())
  const book = screen.getAllByRole('link', { name: /Book a free call/ })[0]!
  book.focus()
  await userEvent.tab()
  expect(screen.getByRole('button', { name: 'Close menu' })).toHaveFocus()
})
