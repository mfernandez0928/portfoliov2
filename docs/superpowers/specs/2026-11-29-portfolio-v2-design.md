---
title: Portfolio v2 — Design
type: spec
status: draft (awaiting Mark's approval)
created: 2026-11-29
---

# Portfolio v2 — Design

## Intent
Turn the portfolio from a display into something that gets Mark hired. Visitors are business owners (PH, Finland, abroad) and recruiters. They should leave knowing who Mark is, seeing that he can build the system they need, and with one obvious next step: book a free call.

Examples of what clients may need: ERP/dashboards (auto shop), POS + inventory checkable remotely (cafe/restaurant), websites. These are examples only — the work follows each client's needs. Never present them as a fixed product list.

## Goals
- Introduce Mark first, then show proof, then ask.
- Every sample system has a "Try demo" link with sample data.
- One clear CTA everywhere: "Book a free call".
- Own visual identity (dark graphite + signal green, floating sidebar, chibi mascot).
- Be honest: samples are labelled as samples; AI is mentioned as an assistant (Focus card, How I work), not a headline.

## Non-goals
- Not the FerruleOps company site (that is ferruleops.com; cross-link only).
- No blog, CMS or login in v2.
- The demo systems themselves (auto shop ERP, cafe POS) are separate projects.

## Anti-goals (fail even if it works)
- Looks like a copy of Kenneth Villar's / BrewedOps layout.
- Hard sell on the first screen.
- Fake proof: "trusted by", invented testimonials, calling CleanPro / Pohjola / Hoiva paid client work.
- Filler copy that doesn't inform or convince (see vault `Design Preferences`).
- AI as the selling headline.

## Constraints
- Static build, hosted on Hostinger (proposed `portfolio.ferruleops.com`).
- One-command local run: `npm run local`, documented in `CARD.md`.
- No secrets in repo; existing `.env` stays untouched and unread.
- Accessibility: focus-visible rings, keyboard nav, alt text, `prefers-reduced-motion`, contrast ≥ 4.5:1, no horizontal scroll at 375px.
- Reference template (brewed-ops/portfoliov2-template) is PolyForm Noncommercial: ideas only, no code copied.

## Approaches
1. **Fresh Vite + React 19 + TypeScript + Tailwind v4 + GSAP/Lenis, build-time prerender** — same stack as `ferruleops-website`, static output fits Hostinger, fast. **Chosen.**
2. Keep the current Next.js migration — heavier than needed for a static site; Hostinger static export adds friction. Rejected.
3. Fork the BrewedOps template — license forbids commercial use and conflicts with "own branding". Rejected.

(Laravel was considered; it fits the demo systems later, not the portfolio.)

## Repo plan
- Commit current Next.js work, tag `v1`.
- New branch `v2`, fresh Vite app in the same repo.
- Add `.superpowers/` to `.gitignore`.

## Design system
- Fonts: IBM Plex Sans (text), JetBrains Mono (labels, numbers).
- Tokens: bg `#0b0e10`, card `#151a1d`, line `#242c31` / `#2f383e`, fg `#eef2f4`, muted `#9aa6ae`, accent `#3ddc84`, ink-on-accent `#06170d`.
- SVG icons only (no emoji). Card radius 14px, sidebar radius 20px.
- Motion: purposeful only — stagger reveal on scroll, hover lift, chibi pop-in. All disabled under reduced motion.

## Layout (source of truth: mockup `home-v6-sidebar.html`)
**Floating sidebar** (272px, collapsible to 78px icons with tooltips, state in localStorage):
- Profile: chibi face avatar, "SYSTEMS DEVELOPER", "Mark Fernandez" + green verified badge.
- MAIN: Home, About, Sample systems (expands to the 4 systems), My apps.
- WORK WITH ME: Services, How I work (open hero tabs), Contact.
- Footer: live PH / FI clocks, "Book a free call".
- Scrollspy highlights the current section.
- Mobile (≤900px): floating top bar (avatar, name, badge, menu) → sidebar becomes a drawer with blurred scrim; closes on scrim, Esc, link.

**Page order:**
1. Hero — "Your business, in one system." + one-line lead + "See my work" / "Get in touch". Beside it, the overview window with tabs: Projects (auto-cycling screenshots), Services, How I work (step 03: "AI-assisted, every line reviewed by me").
2. About — bio, fact chips (PH · FI, languages, Founder FerruleOps), full-body chibi waving. Next to it the Focus card: current focus + stack rows (AI assistants, Languages, Frameworks, Data, Tools) + one honest AI line.
3. Sample systems — "Open one and try it." 4 cards (CleanPro, Lumina Resort POS, Budget Tracker Pro, Clinic Care), each "Try demo". Small chibi holding laptop by the header.
4. My apps — Oma Suomi, Command Center.
5. End CTA — "Have a process that needs a system?" + Book a free call, chibi celebrating.
6. Footer — © MarkDev, "Business inquiries: ferruleops.com".

**FerruleOps links (decided 2026-11-29), all `https://ferruleops.vercel.app/` (label `ferruleops.vercel.app`), new tab:**
- About: the "Founder, FerruleOps" chip is a green link chip.
- Services tab: line under the cards "Company projects and quotes: ferruleops.com".
- Footer: "Business inquiries: ferruleops.com".
- Not in hero or sidebar: "Book a free call" stays the only main action there.

## Chibi mascot
- Source art (Mark's own): `public/chibi/chibi-poses-v2.webp` (12 transparent poses) and `chibi-sheet-v2.webp` (poses, faces, mouth shapes, effects). Old v1 crops moved to `_archive/chibi-v1/`.
- Cut sprites (transparent WebP + PNG) in `public/chibi/`: idle, wave, present, thumbs-up, hold-laptop, hold-tablet, thinking, arms-crossed, celebrate, wink-point, surprised, serious, face.
- Use: avatar = face; About = wave; Systems = hold-laptop; CTA = celebrate. Max one chibi per section. Hidden on small screens where it crowds (Systems, CTA).
- Later (not v2 launch): short talking intro video built with the MIT-licensed `brewed-ops/talking-explainer` skill using Mark's voice and this sheet.

## Content still needed from Mark
- CleanPro screenshot.
- Demo URLs for each sample system.
- Booking link (Cal.com / Calendly) for "Book a free call".
- Confirm extra stack chips (Laravel? Node.js? Flutter? Tauri?).
- Optional: intro video.

## Left to the builder
- Component split, routing (single page + optional /projects page), prerender tool choice.
- Image optimization (WebP/AVIF, sizes, lazy load).
- Meta tags, Open Graph image, sitemap.
