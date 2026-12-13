import { ImageResponse } from 'next/og'
import { site } from '@/content/site'
import { OG_SIZE, loadOgFont } from '@/lib/og'

export const alt = `${site.name} | ${site.role}`
export const size = OG_SIZE
export const contentType = 'image/png'

export default async function Image() {
  const fontData = loadOgFont()

  return new ImageResponse(
    (
      <div
        style={{
          background: '#172554',
          color: '#eff6ff',
          fontFamily: 'Geist',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '80px',
        }}
      >
        <div style={{ fontSize: 60, lineHeight: 1.25, textAlign: 'center' }}>{site.name}</div>
        <div style={{ fontSize: 36, lineHeight: 1.5, color: '#bfdbfe', marginTop: 16 }}>{site.role}</div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: 'Geist', data: fontData, weight: 400, style: 'normal' }],
    },
  )
}
