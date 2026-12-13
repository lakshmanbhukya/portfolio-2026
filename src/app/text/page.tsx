import type { Metadata } from 'next'
import Link from 'next/link'
import { PortfolioReader } from '@/components/portfolio-reader'
import { site } from '@/content/site'
import { buildMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildMetadata({
  title: 'Text view',
  description: site.description,
  path: '/text',
})

export default function TextPage() {
  return (
    <main id="main" tabIndex={-1} className="space-y-5">
      <div className="flex items-center justify-between gap-4">
        <Link href="/" className="reader-back">← Back to visual portfolio</Link>
        <a href="/llms.txt" className="reader-back">llms.txt</a>
      </div>
      <PortfolioReader idPrefix="standalone-reader" />
    </main>
  )
}
