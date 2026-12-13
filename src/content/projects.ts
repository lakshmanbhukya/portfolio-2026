export type Project = {
  slug: string
  name: string
  summary: string
  repository: string
  demo?: { label: string; url: string }
  image: string
  previewScreens?: { light: string; dark?: string }[]
}

export const projects: Project[] = [
  {
    slug: 'atlasmind',
    name: 'AtlasMind',
    summary: 'Explore MongoDB with text or voice queries.',
    repository: 'https://github.com/lakshmanbhukya/AtlasMind',
    demo: { label: 'Live demo', url: 'https://atlasmind19.netlify.app/' },
    image: '/projects/atlasmind-mark.svg',
    previewScreens: [
      { light: '/projects/atlasmind-home.webp', dark: '/projects/atlasmind-home-dark.webp' },
      { light: '/projects/atlasmind-dashboard.webp', dark: '/projects/atlasmind-dashboard-dark.webp' },
      { light: '/projects/atlasmind-chat.webp', dark: '/projects/atlasmind-chat-dark.webp' },
      { light: '/projects/atlasmind-query.webp', dark: '/projects/atlasmind-query-dark.webp' },
    ],
  },
  {
    slug: 'quicklink',
    name: 'QuickLink',
    summary: 'Short links, custom aliases and QR codes with Spring Boot.',
    repository: 'https://github.com/lakshmanbhukya/QuickLink',
    demo: { label: 'Architecture', url: 'https://lakshmanbhukya.github.io/QuickLink/' },
    image: '/projects/quicklink-icon.svg',
    previewScreens: [
      { light: '/projects/quicklink-link.webp', dark: '/projects/quicklink-link-dark.png' },
      { light: '/projects/quicklink-qr.webp', dark: '/projects/quicklink-analytics-dark.png' },
    ],
  },
  {
    slug: 'openbot-avatars-api',
    name: 'OpenBot Avatars API',
    summary: 'Generate unique bot avatars from a seed.',
    repository: 'https://github.com/lakshmanbhukya/open-bot-avatars-api',
    demo: { label: 'Live demo', url: 'https://open-bot-avatars-api.vercel.app/' },
    image: '/projects/openbot-avatars-api-icon.svg',
    previewScreens: [
      { light: '/projects/openbot-home.webp', dark: '/projects/openbot-home-dark.webp' },
      { light: '/projects/openbot-editor.webp', dark: '/projects/openbot-editor-dark.webp' },
      { light: '/projects/openbot-gallery.webp', dark: '/projects/openbot-gallery-dark.webp' },
    ],
  },
  {
    slug: 'daytrace',
    name: 'Daytrace',
    summary: 'A private journal with rich text, search and autosave.',
    repository: 'https://github.com/lakshmanbhukya/your-dairy',
    image: '/projects/daytrace-icon.svg',
    previewScreens: [
      { light: '/projects/daytrace-home.webp' },
      { light: '/projects/daytrace-journal.webp' },
      { light: '/projects/daytrace-settings.webp' },
    ],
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

