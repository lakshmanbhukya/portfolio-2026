'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { InlineReveal } from '@/components/inline-reveal'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUpRight01Icon, GithubIcon } from '@hugeicons/core-free-icons'
import { ACTIVITY_WEEKS, type GitHubActivity } from '@/lib/github-activity'

type GitHubPreviewProps = {
  username: string
  name: string
  suffix?: string
}

export function GitHubPreview({ username, name, suffix }: GitHubPreviewProps) {
  const pending = useRef(false)
  const [activity, setActivity] = useState<GitHubActivity | null>(null)
  const [failed, setFailed] = useState(false)

  function loadActivity() {
    if (activity || pending.current) return

    pending.current = true
    setFailed(false)
    void fetch('/api/github-activity')
      .then(async (response) => {
        if (!response.ok) throw new Error('GitHub activity unavailable')
        setActivity(await response.json() as GitHubActivity)
      })
      .catch(() => setFailed(true))
      .finally(() => { pending.current = false })
  }

  return (
    <InlineReveal
      label="GitHub"
      href={`https://github.com/${username}`}
      icon={<HugeiconsIcon icon={GithubIcon} size={17} />}
      suffix={suffix}
      onReveal={loadActivity}
    >
      <div className="rounded-2xl border border-line bg-page p-3 shadow-sm shadow-zinc-900/10 dark:shadow-black/40">
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2 rounded-lg text-fg"
        >
          <Image
            src={`https://github.com/${username}.png?size=96`}
            alt=""
            width={36}
            height={36}
            unoptimized
            referrerPolicy="no-referrer"
            className="size-7 shrink-0 rounded-full bg-surface"
          />
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-medium">{name}</span>
            <span className="block text-xs text-muted">@{username}</span>
          </span>
          <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} aria-hidden className="text-muted group-hover:text-fg" />
        </a>
        <div className="mt-3 border-t border-line pt-3" aria-live="polite">
          {activity ? (
            <>
              <div className="github-heatmap" role="img" aria-label={`GitHub contributions over the last ${ACTIVITY_WEEKS} weeks`}>
                {activity.levels.map((level, index) => <span key={index} data-level={level ?? undefined} />)}
              </div>
              <p className="mt-2 text-xs text-muted">
                {activity.total === null
                  ? `Last ${ACTIVITY_WEEKS} weeks`
                  : `${activity.total.toLocaleString('en-US')} contributions in the last year`}
              </p>
            </>
          ) : (
            <p className="text-xs text-muted">
              {failed ? 'Activity unavailable. View the profile for the full calendar.' : 'Loading contribution activity…'}
            </p>
          )}
        </div>
      </div>
    </InlineReveal>
  )
}
