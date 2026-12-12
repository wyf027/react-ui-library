import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Button } from './Button'

describe('Button', () => {
  it('applies outline neutral surface classes', () => {
    render(
      <Button variant="outline" color="neutral">
        Label
      </Button>,
    )
    const el = screen.getByRole('button', { name: 'Label' })
    expect(el.className).toContain('border-slate-300')
  })
})

it('keeps loading buttons disabled and merges custom styles without forwarding private props', () => {
  render(
    <Button loading disabled={false} className="save" shape="round" iconPosition="end" block>
      Save
    </Button>,
  )
  const button = screen.getByRole('button')
  expect(button).toBeDisabled()
  expect(button).toHaveClass('save', 'nova-focus-ring', 'w-full', 'rounded-full')
  expect(button).toHaveAttribute('aria-busy', 'true')
  expect(button).not.toHaveAttribute('iconPosition')
  expect(button).not.toHaveAttribute('shape')
  expect(button).not.toHaveAttribute('loading')
})

it('disables loading links even when a tab index is provided', () => {
  render(
    <Button href="/trips" tabIndex={0} loading>
      Trips
    </Button>,
  )
  const link = screen.getByText('Trips')
  expect(link).not.toHaveAttribute('href')
  expect(link).toHaveAttribute('tabindex', '-1')
  expect(link).toHaveAttribute('aria-disabled', 'true')
})
