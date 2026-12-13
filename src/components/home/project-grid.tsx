'use client'

import Link from 'next/link'
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { GithubIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { projects, type Project } from '@/content/projects'
import { Section } from '@/components/section'
import { ControlIcon } from '@/components/control-icon'
import { RepositoryStars } from '@/components/home/repository-stars'
import { ProjectsTitle } from '@/components/home/projects-title'
import { savePreference, useHomeLayout, useLocalPreference } from '@/lib/local-preference'

type ProjectView = 'grid' | 'list'
const viewKey = 'portfolio-project-view'

function previewStyle(project: Project) {
  const cover = project.previewScreens?.[0]
  return {
    '--preview': `url(${cover?.light ?? `/projects/${project.slug}.svg`})`,
    '--dark-preview': cover?.dark ? `url(${cover.dark})` : undefined,
  } as CSSProperties
}

export function ProjectGrid({ items = projects, archive = false }: { items?: Project[]; archive?: boolean }) {
  const [layout] = useHomeLayout()
  const view = useLocalPreference<ProjectView>(viewKey, 'grid', 'list')
  const isSplitHome = !archive && layout === 'split'
  const effectiveView: ProjectView = isSplitHome ? 'grid' : view
  const list = useRef<HTMLUListElement>(null)
  const previousHeight = useRef<number | null>(null)
  const animations = useRef<Animation[]>([])
  const [stars, setStars] = useState<Record<string, number>>({})

  useEffect(() => {
    const controller = new AbortController()
    void fetch('/api/project-stars', { signal: controller.signal })
      .then(async (response) => {
        if (response.ok) setStars(await response.json() as Record<string, number>)
      })
      .catch(() => {})
    return () => controller.abort()
  }, [])

  useLayoutEffect(() => {
    const from = previousHeight.current
    previousHeight.current = null
    const collection = list.current
    if (!collection || from === null) return

    const easing = 'cubic-bezier(.22, 1, .36, 1)'
    const to = collection.getBoundingClientRect().height
    const resize = collection.animate([
      { height: from + 'px', overflow: 'clip' },
      { height: to + 'px', overflow: 'clip' },
    ], { duration: 420, easing })

    const cards = Array.from(collection.children, (card, index) =>
      card.animate([
        { opacity: 0, transform: 'translateY(10px) scale(.985)' },
        { opacity: 1, transform: 'none' },
      ], { duration: 340, delay: index * 32, easing, fill: 'backwards' })
    )
    animations.current = [resize, ...cards]
  }, [effectiveView])

  function chooseView(next: ProjectView) {
    if (effectiveView === next) return
    if (list.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      previousHeight.current = list.current.getBoundingClientRect().height
    }
    animations.current.forEach((animation) => animation.cancel())
    savePreference(viewKey, next)
  }

  const viewSwitcher = (
    <div role="group" aria-label="Project view" className="presentation-controls">
      <button type="button" className="icon-control" aria-label="List view" data-tooltip="List view" aria-pressed={effectiveView === 'list'} onClick={() => chooseView('list')}>
        <ControlIcon name="list" />
      </button>
      <button type="button" className="icon-control" aria-label="Grid view" data-tooltip="Grid view" aria-pressed={effectiveView === 'grid'} onClick={() => chooseView('grid')}>
        <ControlIcon name="grid" />
      </button>
    </div>
  )

  const cards = (
    <ul ref={list} className="project-collection" data-view={effectiveView}>
      {items.map((project) => (
        <li
          key={project.slug}
          className="project-card"
          style={previewStyle(project)}
        >
          <a
            className="project-shot"
            data-project={project.slug}
            href={project.demo?.url ?? project.repository}
            aria-label={`${project.demo?.label ?? 'Repository'} for ${project.name} (project artwork)`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.previewScreens ? (
              <span aria-hidden="true" className="project-deck">
                <span className="deck-logo" style={{ backgroundImage: `url(${project.image})` }} />
                {effectiveView === 'grid' && project.previewScreens.map((screen, index) => (
                  <span key={screen.light} className="deck-screen" style={{
                    '--light-screen': `url(${screen.light})`,
                    '--dark-screen': `url(${screen.dark ?? screen.light})`,
                    '--delay': `${index * 1.5}s`,
                  } as CSSProperties} />
                ))}
                {effectiveView === 'grid' && (
                  <span className="deck-dots">
                    {project.previewScreens.map((screen, index) => (
                      <span key={screen.light} style={{ '--delay': `${index * 1.5}s` } as CSSProperties} />
                    ))}
                  </span>
                )}
              </span>
            ) : (
              <span aria-hidden="true" className="project-mark" style={{ '--mark': `url(${project.image})` } as CSSProperties} />
            )}
            <span aria-hidden="true" className="project-outbound"><ControlIcon name="arrow" /></span>
          </a>
          <div className="min-w-0">
            <h3>
              <a className="project-title" href={project.demo?.url ?? project.repository} target="_blank" rel="noreferrer"><span>{project.name}</span></a>
              <a className="project-repository" href={project.repository} aria-label={project.name + ' on GitHub'} target="_blank" rel="noreferrer">
                <HugeiconsIcon icon={GithubIcon} size={14} />
                <RepositoryStars count={stars[project.slug]} />
              </a>
            </h3>
            <p className="text-sm text-muted">{project.summary}</p>
          </div>
        </li>
      ))}
    </ul>
  )

  if (archive) {
    return (
      <section className="home-projects projects-archive fade-up">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <Link href="/" className="projects-back" aria-label="Back to home">
              ←
            </Link>
            <h1><ProjectsTitle /></h1>
          </div>
          {viewSwitcher}
        </div>
        {cards}
      </section>
    )
  }

  return (
    <Section title={<ProjectsTitle />} order={1} className="home-projects" action={isSplitHome ? undefined : viewSwitcher}>
      {cards}
      <Link className="more-projects" href="/projects" aria-label="See more projects">
        See more <span aria-hidden="true">→</span>
      </Link>
    </Section>
  )
}
