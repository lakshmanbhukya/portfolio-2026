import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft01Icon } from '@hugeicons/core-free-icons'
import { site } from '@/content/site'
import { getPost, posts } from '@/content/posts'
import { formatDate } from '@/lib/format-date'
import { buildMetadata } from '@/lib/metadata'
import { JsonLd } from '@/components/json-ld'
import { PostBody } from '@/components/post-body'

type Params = Promise<{ slug: string }>

export const instant = false

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Params
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.date,
    tags: post.tags,
  })
}

export default async function PostPage({ params }: { params: Params }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  return (
    <>
      <Link
        href="/"
        className="not-prose mb-6 inline-flex items-center gap-1 text-sm text-muted hover:text-fg"
      >
        <HugeiconsIcon icon={ArrowLeft01Icon} size={16} aria-hidden />
        Home
      </Link>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          url: `${site.url}/blog/${post.slug}`,
          image: `${site.url}/blog/${post.slug}/opengraph-image`,
          author: { '@type': 'Person', name: site.name, url: site.url },
        }}
      />
      <h1>{post.title}</h1>
      <time dateTime={post.date} className="not-prose block text-sm text-muted">
        {formatDate(post.date)}
      </time>
      {post.cover && (
        <figure className="not-prose my-8">
          <Image
            src={post.cover}
            alt=""
            width={1672}
            height={941}
            sizes="(min-width: 640px) 610px, calc(100vw - 32px)"
            loading="eager"
            fetchPriority="high"
            className="aspect-video w-full rounded-xl object-cover"
          />
        </figure>
      )}
      <PostBody content={post.content} />
    </>
  )
}
