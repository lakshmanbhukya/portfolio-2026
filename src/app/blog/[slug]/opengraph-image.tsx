import { ImageResponse } from 'next/og'
import { site } from '@/content/site'
import { getPost, posts } from '@/content/posts'
import { OG_SIZE, loadOgFont } from '@/lib/og'

export const alt = `A note by ${site.name}`
export const size = OG_SIZE
export const contentType = 'image/png'

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  const fontData = loadOgFont()

  return new ImageResponse(
    (
      <div
        style={{
          background: '#ffffff',
          color: '#0a0a0a',
          fontFamily: 'Geist',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '80px 220px',
          position: 'relative',
        }}
      >
        <div
          style={{
            fontSize: 60,
            lineHeight: 1.25,
            letterSpacing: '-0.02em',
            textAlign: 'center',
            textWrap: 'balance',
          }}
        >
          {post?.title ?? site.name}
        </div>
        <div
          style={{
            position: 'absolute',
            left: 0,
            bottom: 56,
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            fontSize: 32,
            lineHeight: 1,
            color: '#737373',
          }}
        >
          {site.name}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: 'Geist', data: fontData, weight: 400, style: 'normal' }],
    },
  )
}
