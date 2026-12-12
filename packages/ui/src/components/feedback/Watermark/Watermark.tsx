import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { cn } from '../../../utils/cn'

export interface WatermarkProps extends HTMLAttributes<HTMLDivElement> {
  content?: string
  children?: ReactNode
}

export const Watermark = forwardRef<HTMLDivElement, WatermarkProps>(function Watermark(
  { className, content = 'NOVA UI', children, style, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn('relative overflow-hidden', className)}
      style={{
        backgroundImage: `repeating-linear-gradient(45deg, color-mix(in srgb,var(--accent, #d63c14) 8%,transparent) 0, color-mix(in srgb,var(--accent, #d63c14) 8%,transparent) 1px, transparent 1px, transparent 24px)`,
        ...style,
      }}
      {...props}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          display: 'grid',
          placeItems: 'center',
          fontSize: '2rem',
          fontWeight: 700,
          color: 'color-mix(in srgb,var(--ink, #25211c) 13%,transparent)',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        {content}
      </div>
      <div className="relative">{children}</div>
    </div>
  )
})
