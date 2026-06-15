# vorellana99.github.io

Personal portfolio of **Victor Orellana** — IA Engineer & Full Stack.
Minimalist, dark, bilingual (ES / EN). Built with React + Vite + Tailwind CSS.

🔗 Live: https://vorellana99.github.io/

## Tech stack

- [Vite](https://vitejs.dev/) + React 18 + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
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
| Projects | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| Social links & email | `socials` object in `src/data/skills.ts` |
| Profile photo | add to `public/`, then use it in `src/components/About.tsx` |
| CV / résumé | add `public/resume.pdf` (the "Download CV" button links to `/resume.pdf`) |

> The experience and project texts are realistic **placeholders** — replace them with your real data.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site
and publishes it to GitHub Pages.

**One-time setup:** in GitHub → **Settings → Pages → Build and deployment → Source**,
select **GitHub Actions**.

Workflow: develop on the `develop` branch, then merge into `main` to publish.
