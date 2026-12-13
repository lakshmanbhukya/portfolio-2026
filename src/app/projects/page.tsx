import type { Metadata } from 'next'
import { allProjects } from '@/content/projects'
import { buildMetadata } from '@/lib/metadata'
import { ProjectGrid } from '@/components/home/project-grid'

export const metadata: Metadata = buildMetadata({
  title: 'Projects',
  description: 'Selected full-stack projects, APIs, developer tools, and hackathon builds by Lakshman Singh Naik Bhukya.',
  path: '/projects',
})

export default function ProjectsPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <ProjectGrid items={allProjects} archive />
    </main>
  )
}
