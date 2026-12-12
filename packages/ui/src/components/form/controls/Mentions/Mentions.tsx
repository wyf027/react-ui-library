import { forwardRef, type TextareaHTMLAttributes, useId, useMemo, useRef } from 'react'
import { cn } from '../../../../utils/cn'
import { useControllableState } from '../../../../utils/useControllableState'

export interface MentionsOption {
  value: string
  label?: string
}

export interface MentionsProps extends Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'value' | 'defaultValue' | 'onChange'
> {
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  options?: MentionsOption[]
}

export const Mentions = forwardRef<HTMLTextAreaElement, MentionsProps>(function Mentions(
  {
    className,
    value,
    defaultValue = '',
    onChange,
    options = [],
    placeholder = 'Type @ to mention...',
    'aria-describedby': ariaDescribedBy,
    ...props
  },
  ref,
) {
  const hintId = useId()
  const [innerValue, setInnerValue] = useControllableState<string>({
    value,
    defaultValue,
    onChange,
  })

  const root = useRef<HTMLDivElement>(null)
  const hint = useMemo(() => options.map((opt) => `@${opt.value}`).join('  '), [options])
  const describedBy =
    [ariaDescribedBy, hint ? hintId : undefined].filter(Boolean).join(' ') || undefined

  return (
    <div className="space-y-1" ref={root}>
      <textarea
        ref={ref}
        value={innerValue}
        onChange={(event) => setInnerValue(event.target.value)}
        placeholder={placeholder}
        aria-describedby={describedBy}
        className={cn(
          'nova-focus-ring min-h-24 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100',
          className,
        )}
        {...props}
      />
      {hint ? (
        <div className="text-xs text-slate-500 dark:text-slate-400">
          <span className="sr-only" id={hintId}>
            Suggestions: {hint}
          </span>
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              disabled={props.disabled || props.readOnly}
              className="nv-person"
              onClick={() => {
                const input = root.current?.querySelector('textarea')
                if (!input) return
                const start = innerValue
                  .slice(0, input.selectionStart)
                  .replace(/(^|\s)@[^\s@]*$/, '$1')
                const insertion =
                  start + (start && !/\s$/.test(start) ? ' ' : '') + '@' + opt.value + ' '
                setInnerValue(insertion + innerValue.slice(input.selectionEnd))
                requestAnimationFrame(() => {
                  input.focus()
                  input.setSelectionRange(insertion.length, insertion.length)
                })
              }}
            >
              @{opt.label ?? opt.value}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
})
