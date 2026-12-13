import { background } from '@/content/background'
import { posts } from '@/content/posts'
import { allProjects } from '@/content/projects'
import { site } from '@/content/site'

const hasConfiguredHost = Boolean(
  process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.SITE_URL ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.VERCEL_URL,
)

export function GET(request: Request) {
  const origin = hasConfiguredHost ? site.url : new URL(request.url).origin
  const lines: string[] = [
    `# ${site.name}`,
    '',
    `> ${site.role} — ${site.description}`,
    '',
    `${site.intro.lead} interfaces ${site.intro.middle} APIs ${site.intro.end}`,
    site.intro.projects,
    '',
    '## Portfolio pages',
    `- Home: ${origin}/`,
    `- Projects: ${origin}/projects`,
    `- Text view: ${origin}/text`,
    `- Plain-text summary: ${origin}/llms.txt`,
    ...posts.map((post) => `- ${post.title}: ${origin}/blog/${post.slug}`),
    '',
    '## Work',
    ...allProjects.flatMap((project) => {
      const parts = [`- **${project.name}**: ${project.summary}`, `  - Repository: ${project.repository}`]
      if (project.demo) parts.push(`  - ${project.demo.label}: ${project.demo.url}`)
      return parts
    }),
    '',
    '## Background',
    ...background.flatMap((item) => {
      const heading = `### ${item.title} · ${item.subtitle}${item.period ? ` (${item.period})` : ''}`
      const items = item.highlights.map((highlight) => `- ${highlight}`)
      const links = item.links?.map((link) => `- ${link.label}: ${link.href}`) ?? []
      return [heading, ...items, ...links, '']
    }),
    '## Writing',
    ...posts.map((post) => `- [${post.title}](${origin}/blog/${post.slug}) (${post.date}) — ${post.description}`),
    '',
    '## Elsewhere',
    ...site.links.map((link) => `- ${link.label}: ${link.href}`),
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
