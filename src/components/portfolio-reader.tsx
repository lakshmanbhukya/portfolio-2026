import Link from 'next/link'
import { TextLink } from '@/components/text-link'
import { background } from '@/content/background'
import { posts } from '@/content/posts'
import { projects } from '@/content/projects'
import { site } from '@/content/site'

export function PortfolioReader({ idPrefix }: { idPrefix: string }) {
  return (
    <div className="portfolio-reader space-y-8">
      <header className="space-y-3">
        <h1 id={`${idPrefix}-title`} className="text-xl font-semibold">{site.name}</h1>
        <p>{site.role}</p>
        <p>{site.intro.lead} interfaces {site.intro.middle} APIs {site.intro.end}</p>
        <p>{site.intro.projects}</p>
      </header>
      <section aria-labelledby={`${idPrefix}-projects`}>
        <h2 id={`${idPrefix}-projects`} className="mb-3 font-semibold">Selected Projects</h2>
        <ul className="list-disc space-y-3 pl-5">
          {projects.map((project) => (
            <li key={project.slug}>
              <h3 className="font-medium">{project.name}</h3>
              <p>{project.summary}</p>
              <div className="flex flex-wrap gap-x-4">
                <TextLink href={project.repository}>Repository<span className="sr-only"> for {project.name}</span></TextLink>
                {project.demo && (
                  <TextLink href={project.demo.url}>{project.demo.label}<span className="sr-only"> for {project.name}</span></TextLink>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby={`${idPrefix}-background`}>
        <h2 id={`${idPrefix}-background`} className="mb-3 font-semibold">Background</h2>
        {background.map((item) => (
          <div key={item.slug} className="mb-3">
            <h3 className="font-medium">{item.title} · {item.subtitle}{item.period && ` (${item.period})`}</h3>
            <ul className="list-disc pl-5">
              {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              {item.links?.map((link) => <li key={link.href}><TextLink href={link.href}>{link.label}</TextLink></li>)}
            </ul>
          </div>
        ))}
      </section>
      <section aria-labelledby={`${idPrefix}-writing`}>
        <h2 id={`${idPrefix}-writing`} className="mb-3 font-semibold">Writing</h2>
        <ul className="list-disc pl-5">
          {posts.map((post) => (
            <li key={post.slug}><Link href={`/blog/${post.slug}`} className="underline">{post.title}</Link></li>
          ))}
        </ul>
      </section>
      <section aria-labelledby={`${idPrefix}-elsewhere`}>
        <h2 id={`${idPrefix}-elsewhere`} className="mb-3 font-semibold">Elsewhere</h2>
        <ul className="list-disc pl-5">
          {site.links.map((link) => <li key={link.href}><TextLink href={link.href}>{link.label}</TextLink></li>)}
        </ul>
      </section>
    </div>
  )
}
