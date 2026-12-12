import { act, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Drawer } from './Drawer'
import { Modal } from './Modal'

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe.each([
  ['Modal', Modal],
  ['Drawer', Drawer],
] as const)('%s exit animation', (_, Overlay) => {
  it('makes closing content inert immediately and cancels stale timers on reopen', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: false }))
    vi.useFakeTimers()
    const { rerender } = render(<Overlay open title="Preview" />)
    const veil = screen.getByRole('dialog').parentElement
    rerender(<Overlay open={false} title="Preview" />)
    expect(veil).toHaveAttribute('inert')
    expect(veil).toHaveAttribute('data-out', 'true')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(document.body.style.overflow).not.toBe('hidden')

    rerender(<Overlay open title="Preview" />)
    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(veil).not.toHaveAttribute('inert')
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByRole('button')).toHaveFocus()

    rerender(<Overlay open={false} title="Preview" />)
    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(veil).not.toBeInTheDocument()
  })

  it('unmounts immediately when reduced motion is requested', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
    const { rerender } = render(<Overlay open title="Preview" />)
    const veil = screen.getByRole('dialog').parentElement
    rerender(<Overlay open={false} title="Preview" />)
    expect(veil).not.toBeInTheDocument()
  })
})
