import type { CSSProperties, ReactNode } from 'react'

// Staggers the fade-up of sibling sections (and accordion children) by `order` steps.
export function staggerStyle(order: number) {
  return { '--stagger': order } as CSSProperties
}

type SectionProps = {
  order: number
  title?: ReactNode
  action?: ReactNode
  className?: string
  children: ReactNode
}

export function Section({ order, title, action, className, children }: SectionProps) {
  return (
    <section className={className ? `fade-up ${className}` : 'fade-up'} style={staggerStyle(order)}>
      {title && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium text-fg">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}
