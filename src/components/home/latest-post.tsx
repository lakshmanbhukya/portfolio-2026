import Link from 'next/link'
import type { Post } from '@/content/posts/types'
import { formatDate } from '@/lib/format-date'
import { Section } from '@/components/section'

export function LatestPost({ post }: { post: Post }) {
  return (
    <Section title="Engineering Notes" order={3}>
      <Link
        href={`/blog/${post.slug}`}
        className="group -mx-3 block rounded-xl px-3 py-3 transition-colors duration-150 hover:bg-surface"
      >
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <h3 className="min-w-0 font-medium text-pretty text-fg">{post.title}</h3>
          <time
            dateTime={post.date}
            className="shrink-0 whitespace-nowrap text-sm tabular-nums text-muted"
          >
            {formatDate(post.date)}
          </time>
        </div>
        <p className="mt-1 line-clamp-2 text-sm text-pretty text-muted">
          {post.description}
        </p>
      </Link>
    </Section>
  )
}
