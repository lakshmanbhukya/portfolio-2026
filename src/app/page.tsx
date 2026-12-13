import { site } from '@/content/site'
import { JsonLd } from '@/components/json-ld'
import { Intro } from '@/components/home/intro'
import { ProjectGrid } from '@/components/home/project-grid'
import { HomePresentation } from '@/components/home/home-presentation'
import { RoleSketch } from '@/components/home/role-sketch'
import { Sketch } from '@/components/home/sketch'

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: site.name,
          jobTitle: site.role,
          url: site.url,
          sameAs: site.links.map((link) => link.href),
        }}
      />
      <HomePresentation>
        <h1 className="sr-only">
          {site.name}, {site.role}
        </h1>
        <div className="home-sidebar">
          <div className="identity">
            <Sketch label={site.name} />
            <RoleSketch role={site.role} />
          </div>
          <Intro />
        </div>
        <ProjectGrid />
      </HomePresentation>
    </>
  )
}
