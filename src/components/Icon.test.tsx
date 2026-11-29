import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Icon } from './Icon.tsx'
import { IconSprite, ICON_NAMES } from './IconSprite.tsx'

test('decorative icon is hidden from assistive tech', () => {
  const { container } = render(<Icon name="arrow" />)
  expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
})

test('labelled icon is an image with that name', () => {
  render(<Icon name="badge" label="Verified" />)
  expect(screen.getByRole('img', { name: 'Verified' })).toBeInTheDocument()
})

test('home icon points at i-home so it does not clash with section #home', () => {
  const { container } = render(<Icon name="home" />)
  expect(container.querySelector('use')).toHaveAttribute('href', '#i-home')
})

test('sprite defines a symbol for every icon name', () => {
  const { container } = render(<IconSprite />)
  for (const n of ICON_NAMES) {
    const id = n === 'home' ? 'i-home' : n
    expect(container.querySelector(`symbol#${id}`)).not.toBeNull()
  }
})
