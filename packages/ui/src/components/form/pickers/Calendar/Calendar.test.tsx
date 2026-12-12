import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Calendar } from './Calendar'

describe('Calendar', () => {
  it('aligns leap-year dates with Monday as the first weekday', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Calendar year={2028} month={1} onChange={onChange} />)
    const first = screen.getByRole('button', { name: '2028-02-01' })
    expect(first.parentElement?.children[8]).toBe(first)
    const last = screen.getByRole('button', { name: '2028-02-29' })
    await user.click(last)
    expect(last).toHaveAttribute('aria-pressed', 'true')
    expect(onChange).toHaveBeenCalledWith('2028-02-29')
  })

  it('keeps controlled selection and follows external month updates', async () => {
    const user = userEvent.setup()
    const { rerender } = render(<Calendar value="2026-12-18" />)
    await user.click(screen.getByRole('button', { name: '2026-12-19' }))
    expect(screen.getByRole('button', { name: '2026-12-18' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await user.click(screen.getByRole('button', { name: '下个月' }))
    expect(screen.getByRole('button', { name: '2027-01-01' })).toBeInTheDocument()
    rerender(<Calendar value="2027-03-02" />)
    expect(screen.getByRole('button', { name: '2027-03-02' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('moves focus across a year boundary without committing until Enter', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Calendar value="2026-12-31" onChange={onChange} />)
    screen.getByRole('button', { name: '2026-12-31' }).focus()
    await user.keyboard('{ArrowRight}')
    await waitFor(() => expect(screen.getByRole('button', { name: '2027-01-01' })).toHaveFocus())
    expect(onChange).not.toHaveBeenCalled()
    await user.keyboard('{Enter}')
    expect(onChange).toHaveBeenCalledWith('2027-01-01')
  })
})
