'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { PresentationControls } from '@/components/presentation-controls'

export function SiteHeader({ name, role, reader }: { name: string; role: string; reader: ReactNode }) {
  const pathname = usePathname()
  if (pathname === '/text' || pathname === '/pond') return null

  if (pathname === '/' || pathname === '/projects') {
    return (
      <header className="portfolio-header">
        <PresentationControls home={pathname === '/'} reader={reader} />
      </header>
    )
  }

  return (
    <header className="site-header mb-6 flex items-start justify-between gap-2">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <Link href="/" className="font-medium text-fg">
            {name}
          </Link>

        </div>
        <p className="text-muted">{role}</p>
      </div>
      <PresentationControls home={false} reader={reader} />
    </header>
  )
}
