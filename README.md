# vorellana99.github.io

Personal portfolio of **Victor Orellana** — IA Engineer & Full Stack.
Minimalist, dark, bilingual (ES / EN). Built with React + Vite + Tailwind CSS.

🔗 Live: https://vorellana99.github.io/

## Tech stack

- [Vite](https://vitejs.dev/) + React 18 + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) + `@tailwindcss/typography`
- [React Router](https://reactrouter.com/) — home + blog routes
- [MDX](https://mdxjs.com/) — blog posts written in Markdown
- [Framer Motion](https://www.framer.com/motion/) — scroll/reveal animations
- [react-i18next](https://react.i18next.com/) — ES / EN toggle
- [lucide-react](https://lucide.dev/) — icons

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to /dist
npm run preview  # serve the production build locally
```

## Editing your content

All content lives in a few places so you can update it without touching components:

| What | Where |
| --- | --- |
| Bio, section titles, UI text | `src/i18n/en.json` and `src/i18n/es.json` |
| Work experience (timeline) | `src/data/experience.ts` |
| Education | `src/data/education.ts` |
| Certifications | `src/data/certifications.ts` |
| Projects | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| Social links & email | `socials` object in `src/data/skills.ts` |
| Profile photo | add to `public/`, then use it in `src/components/About.tsx` |
| CV / résumé | add `public/resume.pdf` (the "Download CV" button links to `/resume.pdf`) |

> Experience, education, certification and project texts are realistic **placeholders** — replace them with your real data.

## Navigation

The top bar stays minimal: **About · Background · Projects · Blog** plus a
**Contact** button.

- **Background** (`src/components/Background.tsx`) groups Experience, Education
  and Certifications into one section with tabs, so the bar doesn't grow.
- **Blog** is its own route.

## Blog (MDX)

Posts live in `src/content/blog/*.mdx`. Add a file with frontmatter:

```mdx
---
title: "My post title"
date: "2026-06-10"        # ISO date, controls ordering
excerpt: "One-line summary shown in the cards."
tags: ["AI", "Web"]
lang: "en"                # "en" or "es" — filters by the active UI language
---

Your content here. Standard Markdown + JSX works.
```

The post is picked up automatically (via `import.meta.glob`), listed at `/blog`
and rendered at `/blog/<filename>`. No code changes needed.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site
and publishes it to GitHub Pages.

**One-time setup:** in GitHub → **Settings → Pages → Build and deployment → Source**,
select **GitHub Actions**.

Workflow: develop on the `develop` branch, then merge into `main` to publish.

> Deep blog links (e.g. `/blog/my-post`) are handled with the
> [spa-github-pages](https://github.com/rafgraph/spa-github-pages) redirect trick
> (`public/404.html` + a small script in `index.html`), since GitHub Pages has no
> server-side SPA fallback.
