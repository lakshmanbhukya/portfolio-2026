import { InlineReveal } from '@/components/inline-reveal'

export function Sketch({ label }: { label: string }) {
  return (
    <span className="butterfly">
      <InlineReveal label={label}>
        <span className="drawing" aria-hidden="true">
          <span className="sprite" />
        </span>
      </InlineReveal>
    </span>
  )
}
