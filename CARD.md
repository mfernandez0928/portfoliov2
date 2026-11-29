---
type: project
status: active
updated: 2026-11-29
---

# MarkDev Portfolio — CARD

**Ano ito:** Professional portfolio ko bilang programmer (MarkDev).

## Status
- **v2 built** — local branch `portfolio-v2` (push: `git push`), dating `v2` branch (Vite + React 19). Spec: `docs/superpowers/specs/2026-11-29-portfolio-v2-design.md` · Plan: `docs/superpowers/plans/2026-11-29-portfolio-v2.md`
- v1 (Next.js) naka-tag na `v1`, code nasa `_archive/v1/`
- `.env` hindi na tracked (dati naka-commit sa public repo)

## Next step
- [ ] Ibigay: booking link, demo URLs (4), CleanPro screenshot, dagdag na stack chips → `src/content/`
- [ ] Final review ng v2 branch, tapos merge sa `main`
- [ ] Deploy sa Hostinger (`docs/DEPLOY.md`)
- [ ] I-rotate ang laman ng lumang `.env` kung may tunay na key (naka-public dati)

## Test
`npm test` (unit) · `npm run e2e` (Playwright, gamit ang installed Chrome) · `npm run lint`

## Stack
Vite + React 19 + TypeScript + Tailwind v4 + GSAP/Lenis · npm · static → Hostinger

## Run
`npm install` → `npm run local` (http://localhost:5173, Ctrl+C para huminto)

## Links
| Ano | Saan |
|---|---|
| Vault notes | `vault/Vision/Sessions/markdev-portfolio/` (wala pa) |
| Repo (v2, current) | github.com/mfernandez0928/portfoliov2 — local branch `portfolio-v2` → remote `v2` main |
| Repo (v1, old) | github.com/mfernandez0928/markdev-portfolio (tag `v1`; may lumang `.env` sa history) |
| Lumang kopya | `_archive/old-copies/markdev-portfolio-main/` |
