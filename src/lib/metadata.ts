import type { Metadata } from 'next'
import { site } from '@/content/site'

type MetadataOptions = {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
  publishedTime?: string
  tags?: string[]
}

export function buildMetadata({
  title,
  description,
  path,
  type = 'website',
  publishedTime,
  tags,
}: MetadataOptions): Metadata {
  const isHome = path === '/'
  const fullTitle = isHome ? `${site.name} | ${site.role}` : `${title} | ${site.name}`

  const openGraph: NonNullable<Metadata['openGraph']> =
    type === 'article'
      ? {
          type: 'article',
          title: fullTitle,
          description,
          url: path,
          siteName: site.name,
          locale: 'en_US',
          publishedTime,
          authors: [site.url],
          tags,
        }
      : {
          type: 'website',
          title: fullTitle,
          description,
          url: path,
          siteName: site.name,
          locale: 'en_US',
        }

  return {
    title: isHome ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph,
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      site: site.twitterHandle,
      creator: site.twitterHandle,
    },
  }
}
