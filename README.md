# MarkDev Portfolio v2

Portfolio of **Mark Ronaldo Fernandez**, a systems developer from the Philippines, currently based in Finland. I build web systems, dashboards and websites for small businesses: POS and inventory, business systems, dashboards and fast custom websites. Company work runs under [FerruleOps](https://ferruleops.vercel.app/).

The site introduces me first, shows sample systems you can open and try, and ends with one action: book a free call.

Built with React 19, TypeScript, Vite, Tailwind CSS v4 and Lenis. Prerendered to static HTML for fast loading and search engines.

## What it looks like

| Desktop | Phone |
|---|---|
| <img src="docs/screenshots/desktop.png" alt="Desktop view: sidebar, hero and about section" width="640"> | <img src="docs/screenshots/mobile.png" alt="Phone view" width="220"> |

## What's inside

- **Floating sidebar** with my profile, section links, live Philippines and Finland clocks, and "Book a free call". It collapses to icons and remembers your choice. On phones it becomes a drawer.
- **Hero window** with three tabs: Projects (rotating screenshots), Services and How I work.
- **About and Focus**: who I am, plus the tools I use, grouped by AI assistants, languages, frameworks, data and tools.
- **Sample systems**: CleanPro, Lumina Resort POS, Budget Tracker Pro and Clinic Care. Demo systems are labelled "Sample".
- **My apps**: tools I built and use daily (Oma Suomi, Command Center).
- **Chibi mascot**: my own cartoon character, one pose per section.
- **Accessible**: keyboard navigation, focus rings, alt text, and reduced-motion support (animations and auto-rotation turn off).
- **Works without JavaScript**: every section is in the prerendered HTML.

## Run it

```bash
npm install
npm run local        # dev server at http://localhost:5173 (Ctrl+C to stop)
npm test             # unit tests (Vitest)
npm run e2e          # end-to-end tests (Playwright, uses installed Chrome)
npm run lint         # ESLint
npm run build:draft  # build even with unfilled content, for previewing
npm run build        # production build to dist/ (fails while content has TODOs)
```

## Edit the content

All text and links live in `src/content/`. Components only read from there.

| What | Where |
|---|---|
| Name, bio, chibi, hero text, contact and booking link | `src/content/site.ts` |
| Focus card (stack chips) | `src/content/focus.ts` |
| Services, process steps, sample systems, apps | `src/content/work.ts` |
| FerruleOps link | `FERRULEOPS_URL` in `src/content/site.ts` |
| Styles (colors, layout) | `src/styles/site.css` and the theme tokens in `src/index.css` |
| Icons | `src/components/IconSprite.tsx` |
| SEO title, description, Open Graph | `src/seo/head.ts` |
| Chibi images | `public/chibi/` |
| Screenshots | `public/images/projects/` |

Any value that starts with `TODO` is unfinished content. `npm run build` stops and lists every one. Still needed: booking link, demo URLs and the CleanPro screenshot.

## Deploy

Static files, hosted on Hostinger. See [docs/DEPLOY.md](docs/DEPLOY.md).

## Project docs

- Design spec: [docs/superpowers/specs/2026-11-29-portfolio-v2-design.md](docs/superpowers/specs/2026-11-29-portfolio-v2-design.md)
- Build plan: [docs/superpowers/plans/2026-11-29-portfolio-v2.md](docs/superpowers/plans/2026-11-29-portfolio-v2.md)

## How it was built

AI-assisted (Claude Code). I designed it and reviewed every change, and it is covered by unit and end-to-end tests.

## Credits

- Layout ideas referenced from Kenneth Villar's [BrewedOps portfolio](https://github.com/brewed-ops/portfolio-template). No code was copied.
- Fonts: IBM Plex Sans and JetBrains Mono (SIL Open Font License), via Fontsource.
- Smooth scrolling: [Lenis](https://github.com/darkroomengineering/lenis) (MIT).

## License

© 2026 Mark Ronaldo Fernandez · MarkDev. All rights reserved. The chibi artwork and screenshots are not for reuse.
