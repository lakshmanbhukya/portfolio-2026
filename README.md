# Lakshman Singh Naik Bhukya

A Next.js portfolio for my full-stack projects, technical background, and engineering notes.

## Local development

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000. Run `pnpm lint` and `pnpm build` to verify changes.

## Content

- `src/content/site.ts` contains the introduction and social profiles.
- `src/content/projects.ts` contains project descriptions, repositories, demos, and illustration paths.
- `src/content/background.ts` contains education, certifications, hackathons, and technical skills.
- `src/content/posts/` contains engineering notes and their index.

## Deploy on Vercel

Import the repository as a Next.js project. The portfolio uses Vercel's production hostname for canonical URLs, the sitemap, and link previews. Keep Vercel's system environment variables exposed. Set `SITE_URL` to a full URL such as `https://your-domain.com` if you want to override the hostname.

The template code is MIT licensed. See [LICENSE](./LICENSE).
