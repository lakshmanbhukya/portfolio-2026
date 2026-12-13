import Image from 'next/image'
import { InlineReveal } from '@/components/inline-reveal'

export function Sketch({ label }: { label: string }) {
  return (
    <div className="name-portrait">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="portrait-ink" colorInterpolationFilters="sRGB">
          {/* Fade the white paper into the page while keeping the portrait's midtones. */}
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -1 -3 -1 4.85 0" />
        </filter>
      </svg>
      <InlineReveal label={label} variant="portrait">
        <Image src="/portrait.png" alt={`Portrait of ${label}`} width={160} height={160} loading="eager" />
      </InlineReveal>
    </div>
  )
}
