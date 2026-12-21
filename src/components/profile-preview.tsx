import { HugeiconsIcon } from '@hugeicons/react'
import { Linkedin01Icon, NewTwitterIcon } from '@hugeicons/core-free-icons'
import { TextLink } from '@/components/text-link'
import { InlineReveal } from '@/components/inline-reveal'
import { ControlIcon } from '@/components/control-icon'

type ProfilePreviewProps = {
  label: string
  name: string
  detail: string
  href: string
  suffix?: string
}

export function ProfilePreview({ label, name, detail, href, suffix }: ProfilePreviewProps) {
  return (
    <InlineReveal
      label={label}
      href={href}
      icon={<HugeiconsIcon icon={label === 'LinkedIn' ? Linkedin01Icon : NewTwitterIcon} size={17} />}
      suffix={suffix}
    >
      <div className="rounded-xl border border-line bg-page p-3 shadow-sm">
        <p className="text-sm font-medium text-fg">{name}</p>
        <p className="mt-1 text-sm text-muted">{detail}</p>
        <TextLink href={href} className="mt-3 inline-flex items-center gap-1 rounded-sm text-sm">
          View {label} profile
          <ControlIcon name="arrow" />
        </TextLink>
      </div>
    </InlineReveal>
  )
}
