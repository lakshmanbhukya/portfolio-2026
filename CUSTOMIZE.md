# Edit the portfolio

| Content | Location |
| --- | --- |
| Name, role, intro, and social profiles | `src/content/site.ts` |
| Project cards and links | `src/content/projects.ts` |
| Project illustrations | `public/projects/` |
| Education, certifications, hackathons, and skills | `src/content/background.ts` |
| Engineering notes | `src/content/posts/` |
| Metadata keywords | `src/app/layout.tsx` |
| Browser and app icons | `src/app/favicon.ico` and `public/icons/` |

Add each new note as a slug-named TypeScript file, then register it in `src/content/posts/index.ts`. The first entry appears on the homepage.

For a custom canonical hostname, set `SITE_URL` as described in [README.md](./README.md). Check the homepage, the post, and their `/opengraph-image` endpoints after changing metadata.
