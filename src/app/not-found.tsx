import type { Metadata } from 'next'
import { TextLink } from '@/components/text-link'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <h1 className="font-medium text-fg">Page not found</h1>
      <p className="mt-2 text-pretty text-muted">The page you’re looking for doesn’t exist or has moved.</p>
      <p className="mt-6">
        <TextLink href="/">Go home</TextLink>
      </p>
    </main>
  )
}
