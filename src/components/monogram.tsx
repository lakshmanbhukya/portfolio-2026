import { InlineReveal } from '@/components/inline-reveal'

export function Monogram() {
  return (
    <InlineReveal label="LB" variant="monogram">
      <span className="monogram-circuit">
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            pathLength="1"
            d="M6 7v18h8m3 0V7h5a4 4 0 0 1 0 8h-5m5 0a5 5 0 0 1 0 10h-5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path pathLength="1" d="M6 7h4l3 3v5m10 10v3h5M26 15h3V8" stroke="currentColor" strokeWidth="1" />
          <g fill="currentColor">
            <circle cx="6" cy="7" r="2" />
            <circle cx="13" cy="15" r="1.5" />
            <circle cx="29" cy="8" r="1.5" />
            <circle cx="28" cy="28" r="1.5" />
          </g>
        </svg>
        <span className="sr-only">LB drawn as a circuit</span>
      </span>
    </InlineReveal>
  )
}
