import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowDown01Icon } from '@hugeicons/core-free-icons'
import { background } from '@/content/background'
import type { BackgroundItem } from '@/content/background'
import { Section, staggerStyle } from '@/components/section'
import { TextLink } from '@/components/text-link'

export function Background() {
  return (
    <Section title="Background" order={2}>
      <ul className="divide-y divide-line">
        {background.map((item) => (
          <BackgroundRow key={item.slug} item={item} />
        ))}
      </ul>
    </Section>
  )
}

function BackgroundRow({ item }: { item: BackgroundItem }) {
  return (
    <li>
      <details name="background" className="accordion">
        <summary className="background-summary -mx-2 flex w-[calc(100%+1rem)] items-center gap-3 rounded-lg px-2 py-3 text-left">
          <h3 className="min-w-0 flex-1 font-normal">
            <span className="block font-medium text-fg">{item.title}</span>
            <span className="block text-sm text-pretty text-muted">{item.subtitle}</span>
          </h3>
          {item.period && (
            <span className="whitespace-nowrap text-sm tabular-nums text-muted">{item.period}</span>
          )}
          <HugeiconsIcon
            icon={ArrowDown01Icon}
            size={16}
            aria-hidden
            className="accordion-chevron shrink-0 text-muted"
          />
        </summary>
        <div className="space-y-3 pt-1 pb-5">
          <ul className="space-y-2 text-sm text-pretty text-muted">
            {item.highlights.map((highlight, index) => (
              <li key={highlight} className="accordion-reveal" style={staggerStyle(index)}>
                {highlight}
              </li>
            ))}
          </ul>
          {item.links && (
            <ul
              className="accordion-reveal flex flex-wrap gap-x-4 gap-y-2 text-sm"
              style={staggerStyle(item.highlights.length)}
            >
              {item.links.map((link) => (
                <li key={link.href}><TextLink href={link.href}>{link.label}</TextLink></li>
              ))}
            </ul>
          )}
        </div>
      </details>
    </li>
  )
}
