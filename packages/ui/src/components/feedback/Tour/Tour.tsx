import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { Button } from '../../basic/Button'
import { Modal } from '../overlays/Modal'
import { useControllableState } from '../../../utils/useControllableState'

export interface TourStep {
  key: string
  title: ReactNode
  description?: ReactNode
}

export interface TourProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  steps: TourStep[]
  open?: boolean
  defaultOpen?: boolean
  current?: number
  defaultCurrent?: number
  onClose?: () => void
  onChange?: (current: number) => void
}

export const Tour = forwardRef<HTMLDivElement, TourProps>(function Tour(
  {
    className,
    steps,
    open,
    defaultOpen = false,
    current,
    defaultCurrent = 0,
    onClose,
    onChange,
    ...props
  },
  ref,
) {
  const [isOpen, setIsOpen] = useControllableState<boolean>({
    value: open,
    defaultValue: defaultOpen,
  })
  const [index, setIndex] = useControllableState<number>({
    value: current,
    defaultValue: defaultCurrent,
    onChange,
  })

  if (steps.length === 0) return null

  const page = Math.max(0, Math.min(steps.length - 1, index))
  const step = steps[page]
  const close = () => {
    setIsOpen(false)
    onClose?.()
  }
  return (
    <Modal
      open={isOpen}
      title={props['aria-label'] ?? '使用导览'}
      onClose={close}
      className={className}
    >
      <div ref={ref} className="sun-stack" {...props}>
        <div
          className="sun-route"
          role="progressbar"
          aria-label="导览进度"
          aria-valuemin={1}
          aria-valuemax={steps.length}
          aria-valuenow={page + 1}
        >
          {steps.map((item, i) => (
            <span key={item.key} data-done={i <= page} />
          ))}
        </div>
        <div key={step.key} className="sun-step" aria-live="polite">
          <b>
            {page + 1} {step.title}
          </b>
          {step.description ? <div>{step.description}</div> : null}
        </div>
        <div className="flex items-center justify-between">
          <Button color="neutral" disabled={!page} onClick={() => setIndex(page - 1)}>
            上一步
          </Button>
          <Button onClick={() => (page === steps.length - 1 ? close() : setIndex(page + 1))}>
            {page === steps.length - 1 ? '完成' : '下一步 →'}
          </Button>
        </div>
      </div>
    </Modal>
  )
})
