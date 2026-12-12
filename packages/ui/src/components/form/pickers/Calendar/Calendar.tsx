import { forwardRef, type HTMLAttributes, useRef, useState } from 'react'
import { cn } from '../../../../utils/cn'

export interface CalendarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  year?: number
  month?: number
  value?: string
  onChange?: (date: string) => void
}
const keyOf = (d: Date) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-')
export const Calendar = forwardRef<HTMLDivElement, CalendarProps>(function Calendar(
  { className, year, month, value, onChange, ...props },
  ref,
) {
  const now = new Date()
  const parsed = value ? new Date(value + 'T12:00:00') : now
  const initial = Number.isNaN(parsed.getTime()) ? now : parsed
  const anchor = (year ?? initial.getFullYear()) * 12 + (month ?? initial.getMonth())
  const [view, setView] = useState({ anchor, offset: 0 })
  const page = view.anchor === anchor ? view.offset : 0
  const setPage = (offset: number) => setView({ anchor, offset })
  const [selected, setSelected] = useState('')
  const [focus, setFocus] = useState(initial.getDate())
  const grid = useRef<HTMLDivElement>(null)
  const first = new Date(year ?? initial.getFullYear(), (month ?? initial.getMonth()) + page, 1)
  const y = first.getFullYear(),
    m = first.getMonth()
  const total = new Date(y, m + 1, 0).getDate()
  const offset = (first.getDay() + 6) % 7
  return (
    <div
      ref={ref}
      className={cn(
        'nv-calendar rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900',
        className,
      )}
      {...props}
    >
      <div className="nv-month mb-2 flex items-center gap-2 text-sm">
        <strong className="mr-auto" aria-live="polite">
          {y} 年 {m + 1} 月
        </strong>
        <button type="button" aria-label="上个月" onClick={() => setPage(page - 1)}>
          ‹
        </button>
        <button type="button" aria-label="下个月" onClick={() => setPage(page + 1)}>
          ›
        </button>
      </div>
      <div className="nv-days grid grid-cols-7 gap-1 text-center text-xs" ref={grid}>
        {Array.from('一二三四五六日', (day) => (
          <span key={day}>{day}</span>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <i key={i} />
        ))}
        {Array.from({ length: total }, (_, i) => {
          const day = i + 1,
            date = keyOf(new Date(y, m, day))
          return (
            <button
              type="button"
              key={date}
              className={cn(
                'rounded py-1.5',
                (value ?? selected) === date
                  ? 'bg-brand-500 text-white'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800',
              )}
              aria-label={date}
              aria-current={date === keyOf(now) ? 'date' : undefined}
              aria-pressed={(value ?? selected) === date}
              tabIndex={day === Math.min(focus, total) ? 0 : -1}
              onClick={() => {
                setFocus(day)
                setSelected(date)
                onChange?.(date)
              }}
              onKeyDown={(e) => {
                const delta: Record<string, number> = {
                  ArrowLeft: -1,
                  ArrowRight: 1,
                  ArrowUp: -7,
                  ArrowDown: 7,
                  Home: 1 - day,
                  End: total - day,
                }
                if (!(e.key in delta)) return
                e.preventDefault()
                const target = new Date(y, m, day + delta[e.key])
                if (target.getMonth() !== m) setPage(page + (delta[e.key] < 0 ? -1 : 1))
                setFocus(target.getDate())
                requestAnimationFrame(() =>
                  grid.current?.querySelectorAll('button')[target.getDate() - 1]?.focus(),
                )
              }}
            >
              {day}
            </button>
          )
        })}
      </div>
    </div>
  )
})
