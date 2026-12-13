import type { CSSProperties, ReactNode } from 'react'

const LINK_CLASS =
  'underline decoration-dotted decoration-zinc-400 underline-offset-4 transition-colors duration-150 hover:decoration-zinc-900 dark:decoration-zinc-600 dark:hover:decoration-zinc-100'

type TextLinkProps = {
  href: string
  children: ReactNode
  className?: string
  style?: CSSProperties
}

// External (http) links open in a new tab; mailto and internal links do not.
export function TextLink({ href, children, className, style }: TextLinkProps) {
  const isExternal = href.startsWith('http')

  return (
    <a
      href={href}
      className={className ? `${LINK_CLASS} ${className}` : LINK_CLASS}
      style={style}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
