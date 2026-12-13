export type Project = {
  slug: string
  name: string
  summary: string
  repository: string
  demo?: { label: string; url: string }
  image: string
}

export const projects: Project[] = [
  {
    slug: 'atlasmind',
    name: 'AtlasMind',
    summary: 'Explore MongoDB with text or voice queries.',
    repository: 'https://github.com/lakshmanbhukya/AtlasMind',
    demo: { label: 'Live demo', url: 'https://atlasmind19.netlify.app/' },
    image: '/projects/atlasmind-mark.svg',
  },
  {
    slug: 'quicklink',
    name: 'QuickLink',
    summary: 'Short links, custom aliases and QR codes with Spring Boot.',
    repository: 'https://github.com/lakshmanbhukya/QuickLink',
    demo: { label: 'Architecture', url: 'https://lakshmanbhukya.github.io/QuickLink/' },
    image: '/projects/quicklink-mark.svg',
  },
  {
    slug: 'openbot-avatars-api',
    name: 'OpenBot Avatars API',
    summary: 'Generate unique bot avatars from a seed.',
    repository: 'https://github.com/lakshmanbhukya/open-bot-avatars-api',
    demo: { label: 'Live demo', url: 'https://open-bot-avatars-api.vercel.app/' },
    image: '/projects/openbot-avatars-api-mark.svg',
  },
  {
    slug: 'daytrace',
    name: 'Daytrace',
    summary: 'A private journal with rich text, search and autosave.',
    repository: 'https://github.com/lakshmanbhukya/your-dairy',
    image: '/projects/daytrace-mark.svg',
  },
]

export const hackathonProjects: Project[] = [
  {
    slug: 'rewear',
    name: 'ReWear',
    summary: 'Community clothing swap platform built for Odoo Hackathon 2025.',
    repository: 'https://github.com/lakshmanbhukya/ReWear-A-Hackthon-Project',
    image: '/projects/rewear-mark.svg',
  },
  {
    slug: 'threadly',
    name: 'Threadly',
    summary: 'Threaded discussion platform finalist at 2-Fast-2-Hack 2025.',
    repository: 'https://github.com/lakshmanbhukya/Threadly---A-Hackthon-Project',
    image: '/projects/threadly-mark.svg',
  },
]

export const allProjects: Project[] = [...projects, ...hackathonProjects]

