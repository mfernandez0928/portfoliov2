# Portfolio v2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the static, prerendered MarkDev portfolio v2 that matches the approved mockup and converts visitors into "Book a free call".

**Architecture:** Fresh Vite + React 19 single page on a new `v2` branch of the existing repo. All copy and data live in typed `src/content/` modules; sections are dumb components that read content. Build = client bundle + SSR bundle + `scripts/prerender.ts` that injects HTML into `dist/index.html` (same pattern as `projects/ferruleops-website`). Output is plain static files for Hostinger.

**Tech Stack:** Vite 8, React 19, TypeScript 6, Tailwind v4 (`@tailwindcss/vite`), GSAP 3 + Lenis, `@fontsource/ibm-plex-sans` + `@fontsource/jetbrains-mono`, Vitest 5 + Testing Library, Playwright. npm (not pnpm). Pin the same versions as `projects/ferruleops-website/package.json` where the package is shared.

**Spec:** `docs/superpowers/specs/2026-11-29-portfolio-v2-design.md`
**Visual source of truth:** `.superpowers/brainstorm/2147-1795954846/content/home-v6-sidebar.html` (copy its markup/CSS values; do not re-invent layout).

## Global Constraints

- Static build only; deploy target Hostinger (`portfolio.ferruleops.com` proposed).
- `npm run local` starts everything in one terminal; Ctrl+C stops it. Documented in `CARD.md`.
- Never read, print or commit `.env`. Never copy code from brewed-ops/portfoliov2-template (PolyForm Noncommercial).
- Tokens: bg `#0b0e10`, card `#151a1d`, line `#242c31`, line-2 `#2f383e`, fg `#eef2f4`, muted `#9aa6ae`, accent `#3ddc84`, ink `#06170d`.
- Fonts: IBM Plex Sans (text), JetBrains Mono (labels/numbers). SVG icons only, no emoji.
- Sidebar 272px, collapsed 78px, inset 16px, radius 20px; cards radius 14px; mobile breakpoint ≤900px.
- A11y: focus-visible rings, keyboard nav, alt text, contrast ≥4.5:1, `prefers-reduced-motion` disables all motion and auto-cycling, no horizontal scroll at 375px.
- Copy rules: no filler, no fake proof, samples labelled as samples, AI only in Focus card + How I work step 03. Exact copy comes from the mockup.
- Never delete: old files move to `_archive/`.
- FerruleOps link `https://ferruleops.com` (`target="_blank" rel="noopener"`) appears exactly 3 times: About chip "Founder, FerruleOps" (Task 7), Services tab line "Company projects and quotes: ferruleops.com" (Task 6), footer "Business inquiries: ferruleops.com" (Task 8). Never in hero or sidebar.
- One chibi per section max; chibi sprites from `public/chibi/` (`face`, `wave`, `hold-laptop`, `celebrate`).

## Review Focus

1. **localStorage unavailable** (private mode, blocked storage) → sidebar renders expanded and the toggle still works for the session. Test in Task 4.
2. **No JS / before hydration** → prerendered HTML shows every section, the Projects tab panel, all links; nothing hidden by reveal classes. Test in Tasks 9 and 10.
3. **Missing demo URL, booking link or CleanPro screenshot** → production build fails listing the TODOs; draft build shows a visible "coming soon" state, never a dead `href="#"`. Test in Tasks 3 and 8.
4. **Widths 900–1100px and 320px** → no horizontal scroll; About card has no dead space above text (bio-to-chibi gap ≤ 48px). Test in Task 11.
5. **Keyboard-only + reduced motion** → drawer traps focus, Esc closes and returns focus to the menu button; tabs move with arrow keys; Projects auto-cycle stops. Test in Tasks 5, 6, 9.

---

### Task 0: Repo prep (needs Mark's OK on each ⚠️ step)

**Files:**
- Modify: `.gitignore`
- Move: old app files → `_archive/v1/` (on `v2` branch only)

- [ ] **Step 1 ⚠️ `.env` is tracked and the repo is public on GitHub.** Mark rotates every key in `.env` at its provider (do not open the file). Then `git rm --cached .env` and add `.env`, `.env.*`, `!.env.example` to `.gitignore`. History rewrite (filter-repo + force push) is optional and only with Mark's explicit yes; rotation is the real fix.
- [ ] **Step 2 ⚠️** Git refuses the repo ("dubious ownership"). With Mark's OK: `git config --global --add safe.directory D:/Vision/projects/markdev-portfolio`. Without it, prefix git calls with `-c safe.directory=D:/Vision/projects/markdev-portfolio`.
- [ ] **Step 3:** Add `.superpowers/`, `dist/`, `dist-ssr/`, `test-results/`, `playwright-report/` to `.gitignore`. Keep `_archive/` and `public/chibi/` tracked.
- [ ] **Step 4:** Commit the Next.js migration on `main`: `git add -A && git commit -m "chore: save Next.js migration (v1)"`. Verify `git status` is clean and `git ls-files .env` prints nothing.
- [ ] **Step 5:** `git tag v1 && git switch -c v2`.
- [ ] **Step 6:** On `v2`, `git mv` everything except `.git*`, `public/`, `docs/`, `_archive/`, `CARD.md`, `README.md` into `_archive/v1/`. Commit `chore: archive v1 app before v2 rebuild`.
- [ ] **Step 7:** Push branch and tag only with Mark's OK (`git push -u origin v2 && git push origin v1`).

### Task 1: Scaffold + one-command local run

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/index.css`, `eslint.config.js`, `vitest.setup.ts`
- Test: `src/App.test.tsx`

**Interfaces:**
- Produces: `App` default export from `src/App.tsx`; scripts `local`, `build`, `build:draft`, `ssr`, `prerender`, `preview`, `typecheck`, `lint`, `test`, `e2e` (copy definitions from ferruleops-website `package.json`).
- `index.html` contains `<!--app-head-->` in `<head>` and `<div id="root"><!--app-html--></div>`.

- [ ] **Step 1:** Write `src/App.test.tsx`: renders `<App />`, asserts `getByRole('main')` exists.
- [ ] **Step 2:** `npm test` → FAIL (no App).
- [ ] **Step 3:** Scaffold files; `main.tsx` uses `hydrateRoot` when `#root` has children, else `createRoot`. Vitest env `jsdom`, setup imports `@testing-library/jest-dom/vitest`.
- [ ] **Step 4:** `npm test` → PASS; `npm run local` serves on http://localhost:5173 and Ctrl+C stops it.
- [ ] **Step 5:** Update `CARD.md`: stack line, Run = `npm install` → `npm run local`, branch `v2`. Commit `feat: scaffold portfolio v2 (Vite + React 19)`.

### Task 2: Design tokens, fonts, icons

**Files:**
- Modify: `src/index.css`
- Create: `src/components/Icon.tsx`, `src/components/IconSprite.tsx`
- Test: `src/components/Icon.test.tsx`

**Interfaces:**
- Produces: Tailwind v4 `@theme` tokens `--color-bg`, `--color-card`, `--color-line`, `--color-line-2`, `--color-fg`, `--color-muted`, `--color-accent`, `--color-ink`, `--font-sans`, `--font-mono`.
- `type IconName = 'home'|'user'|'box'|'grid'|'layers'|'route'|'mail'|'cal'|'arrow'|'chevL'|'chevD'|'menu'|'close'|'badge'` (symbols copied from the mockup sprite; the `home` symbol id is `i-home` to avoid clashing with section `#home`).
- `<IconSprite />` renders the hidden `<svg>` with all `<symbol>`s once. `<Icon name={IconName} className? label? />` renders `<svg><use href="#..."/></svg>`; `aria-hidden` when no `label`, `role="img" aria-label` when `label`.

- [ ] **Step 1:** Test: `<Icon name="arrow" />` has `aria-hidden="true"`; `<Icon name="badge" label="Verified" />` has role img with name "Verified".
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement; import fonts via `@fontsource/ibm-plex-sans/{400,500,600,700}.css` and `@fontsource/jetbrains-mono/{400,500}.css`; global `:focus-visible` ring 2px accent; `@media (prefers-reduced-motion: reduce)` sets animation/transition durations to 0.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: design tokens, fonts and icon sprite`.

### Task 3: Content modules + TODO gate

**Files:**
- Create: `src/content/types.ts`, `profile.ts`, `nav.ts`, `hero.ts`, `services.ts`, `process.ts`, `focus.ts`, `systems.ts`, `apps.ts`, `contact.ts`, `index.ts`, `todo.ts`
- Modify: `vite.config.ts` (add `contentCheck` plugin, pattern from ferruleops-website)
- Test: `src/content/content.test.ts`

**Interfaces:**
- Produces: `content` object from `src/content/index.ts` with keys `profile, nav, hero, services, process, focus, systems, apps, contact`.
- `findTodos(obj: unknown, path?: string): string[]` returns dotted paths of string values starting with `TODO`.
- `System = { id: 'cleanpro'|'lumina'|'budget'|'clinic'; tag: string; name: string; blurb: string; screenshot: string; demoUrl: string; isDemo: boolean }` (unfilled values are `'TODO'`).
- `contact.bookingUrl: string` (`'TODO'` until Mark supplies it).
- All copy verbatim from the mockup (hero h1 "Your business, in one system.", lead, About bio, Focus rows, system blurbs, CTA "Have a process that needs a system?" / "Tell me how your business works today. The first call is free.").
- Focus stack rows exactly: AI assistants (Claude Code, Hermes, Gemini, GPT), Languages (TypeScript, JavaScript, Python, PHP), Frameworks (React, Next.js, Vite, Tailwind), Data (Firebase, Supabase, MySQL, Google Sheets), Tools (Git, GitHub, Vercel, Figma).

- [ ] **Step 1:** Tests: `findTodos({a:{b:'TODO x'}})` → `['a.b']`; `content.systems` has 4 items with ids `cleanpro, lumina, budget, clinic`; every `demoUrl` that is not `'TODO'` starts with `https://`; no copy string contains "Trusted by".
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement. Known TODOs: CleanPro screenshot, all four `demoUrl`s, `contact.bookingUrl`.
- [ ] **Step 4:** Run → PASS; `npm run build` fails listing the TODO paths; `npm run build:draft` succeeds.
- [ ] **Step 5:** Commit `feat: typed content and TODO build gate`.

### Task 4: Desktop floating sidebar

**Files:**
- Create: `src/sections/Sidebar.tsx`, `src/lib/storage.ts`, `src/lib/clock.ts`, `src/lib/useScrollSpy.ts`
- Test: `src/lib/storage.test.ts`, `src/lib/clock.test.ts`, `src/sections/Sidebar.test.tsx`

**Interfaces:**
- Produces: `safeGet(key: string): string | null`, `safeSet(key: string, value: string): void` (both swallow storage errors).
- `formatClock(date: Date, timeZone: 'Asia/Manila' | 'Europe/Helsinki'): string` → `"HH:MM"` 24h.
- `useScrollSpy(ids: string[]): string` (IntersectionObserver, rootMargin `-45% 0px -50% 0px`).
- `<Sidebar open: boolean; onClose(): void; onOpenTab(tab: 'p2'|'p3'): void />`; collapsed state key `sbcol`, sets `html.col` class.

- [ ] **Step 1:** Tests:
  - `formatClock(new Date('2026-07-01T12:00:00Z'),'Europe/Helsinki')` → `'15:00'`; `'2026-01-15T12:00:00Z'` → `'14:00'`; Manila `'2026-01-15T12:00:00Z'` → `'20:00'`.
  - `safeGet` returns `null` and `safeSet` does not throw when `localStorage.getItem/setItem` throw.
  - Sidebar: toggle button `aria-label="Collapse sidebar"` flips `aria-expanded` and writes `sbcol`; with throwing storage it still toggles (Review Focus 1); "Sample systems" button controls its submenu via `aria-expanded`; badge has accessible name "Verified".
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement from mockup markup: profile (`/chibi/face.webp`), MAIN + WORK WITH ME groups, collapsed tooltips from `data-tip`, clocks updating every 30s, "Book a free call" → `contact.bookingUrl`.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: floating sidebar with collapse, scrollspy and clocks`.

### Task 5: Mobile top bar + drawer

**Files:**
- Create: `src/sections/MobileBar.tsx`, `src/lib/useFocusTrap.ts`
- Modify: `src/App.tsx` (owns `navOpen` state, toggles `html.nav`)
- Test: `src/sections/MobileBar.test.tsx`

**Interfaces:**
- Consumes: `Sidebar` props `open`, `onClose`.
- Produces: `useFocusTrap(ref: RefObject<HTMLElement | null>, active: boolean, returnFocusTo: RefObject<HTMLElement | null>): void`.

- [ ] **Step 1:** Tests: menu button `aria-label="Open menu"` opens drawer (`aria-expanded=true`); Esc closes and focus returns to the menu button; clicking the scrim closes; clicking a nav link closes; Tab from the last drawer item wraps to the first.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement per mockup (drawer width `min(320px, 100vw - 24px)`, closed `translateX(calc(-100% - 24px))`, blurred scrim, shell padding-top 76px ≤900px). Lock body scroll while open.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: mobile bar and accessible drawer`.

### Task 6: Hero + overview window

**Files:**
- Create: `src/sections/Hero.tsx`, `src/sections/OverviewWindow.tsx`, `src/lib/useAutoCycle.ts`
- Test: `src/sections/OverviewWindow.test.tsx`, `src/lib/useAutoCycle.test.ts`

**Interfaces:**
- Produces: `useAutoCycle(count: number, ms: number, paused: boolean): [index: number, setIndex: (i: number) => void]`.
- `<OverviewWindow activeTab: 'p1'|'p2'|'p3'; onTab(t: 'p1'|'p2'|'p3'): void />` — tabs Projects / Services / How I work. App lifts `activeTab`, so sidebar "Services" / "How I work" switch it and scroll to `#work`.

- [ ] **Step 1:** Tests: tablist with 3 tabs; ArrowRight moves selection and focus; Projects advances every 3500ms (fake timers); does not advance when `matchMedia('(prefers-reduced-motion: reduce)')` matches or on hover/focus within; CleanPro shows "Screenshot coming soon" while its screenshot is TODO; How I work step 03 reads "AI-assisted, every line reviewed by me".
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement from mockup; hero buttons "See my work" → `#systems`, "Get in touch" → `#contact`.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: hero and overview window tabs`.

### Task 7: About + Focus

**Files:**
- Create: `src/sections/About.tsx`
- Test: `src/sections/About.test.tsx`

**Interfaces:**
- Consumes: `content.profile`, `content.focus`.

- [ ] **Step 1:** Tests: heading "Mark Ronaldo Fernandez"; fact chips "PH · FI", "English · Filipino", "Founder, FerruleOps"; img alt "Cartoon of Mark waving"; Focus renders 5 rows with the exact chips; AI note "AI tools help me write and test faster. I design, review and ship every system myself."
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement with the mockup's fill layout: card `flex-col`; bottom row `flex: 1 1 230px; min-height: 230px`; chibi `height:100%; max-height:380px; max-width:62%; object-fit:contain`; ≤560px bottom row basis/min-height 200px. Grid 1fr 1fr, single column ≤1000px.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: about and focus cards with chibi`.

### Task 8: Sample systems, My apps, end CTA, footer

**Files:**
- Create: `src/sections/Systems.tsx`, `src/sections/Apps.tsx`, `src/sections/EndCta.tsx`, `src/sections/Footer.tsx`
- Test: `src/sections/Systems.test.tsx`

- [ ] **Step 1:** Tests: 4 cards; a system with `demoUrl` set renders link "Try demo" with `target="_blank"` and `rel="noopener"`; a system with `demoUrl` TODO renders plain text "Demo coming soon"; rendering `<App />` yields no `a[href="#"]` (Review Focus 3); demo systems show a "Sample" label.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement from mockup: header chibi `hold-laptop` (hidden ≤560px); CTA chibi `celebrate` absolutely positioned right 28px, height 178px, card padding-right 200px, hidden ≤760px. Footer "© 2026 Mark Ronaldo Fernandez · MarkDev" and link "ferruleops.com" → `https://ferruleops.com`.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: systems, apps, CTA and footer`.

### Task 9: Motion

**Files:**
- Create: `src/motion/gsap.ts`, `src/motion/lenis.ts`, `src/motion/reveal.ts`
- Test: `src/motion/reveal.test.ts`

**Interfaces:**
- Produces: `initMotion(): () => void` (returns cleanup), called once from an `App` `useEffect`.
- `shouldAnimate(): boolean` = `!matchMedia('(prefers-reduced-motion: reduce)').matches`.

- [ ] **Step 1:** Tests: with reduced motion, `initMotion()` creates no Lenis instance and changes no element styles; without JS no element is hidden (reveal uses `gsap.from`, never CSS that hides by default — Review Focus 2).
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement: Lenis smooth scroll; per-section stagger reveal (y 16, opacity 0, 0.5s, stagger 0.06); card hover lift in CSS; chibi pop (`translateY(16px) scale(.92)` → none, 0.7s, `cubic-bezier(.2,.9,.3,1.3)`).
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: purposeful motion with reduced-motion support`.

### Task 10: Prerender + SEO + images

**Files:**
- Create: `src/entry-server.tsx`, `scripts/prerender.ts`, `src/seo/head.ts`, `public/sitemap.xml`, `public/og.png`
- Modify: `vite.config.ts`, `public/robots.txt`
- Test: `src/seo/head.test.ts`, `e2e/prerender.e2e.ts`

**Interfaces:**
- Produces: `render(): string` (entry-server); `renderHead(siteUrl: string): string` returning title "Mark Fernandez — Systems Developer", meta description = hero lead, canonical, OG/Twitter tags with absolute `og.png`, JSON-LD `Person`.

- [ ] **Step 1:** Tests: `renderHead('https://portfolio.ferruleops.com')` contains canonical and an absolute `og:image`; after `npm run build:draft`, `dist/index.html` contains "Your business," plus section ids `home, about, systems, apps, contact` and the Projects tab panel content; page with JS disabled shows all sections.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement (copy the ferruleops-website pattern). Convert screenshots in `public/images/` to WebP with explicit `width`/`height`; `loading="lazy"` below the fold; first hero screenshot `fetchpriority="high"`.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: prerender, SEO head and optimized images`.

### Task 11: E2E + deploy docs

**Files:**
- Create: `playwright.config.ts`, `e2e/site.e2e.ts`, `docs/DEPLOY.md`
- Modify: `CARD.md`

- [ ] **Step 1:** E2E against `npm run preview` of `build:draft`, viewports 1440, 1100, 900, 375, 320:
  - `document.documentElement.scrollWidth <= innerWidth` at each width (Review Focus 4).
  - At 1100 and 1440: gap between the About bio bottom and chibi top ≤ 48px.
  - Collapse sidebar, reload, still collapsed.
  - 375: open drawer, Esc closes, focus is on the menu button.
  - Sidebar "How I work" switches the overview tab to How I work.
  - Reduced motion (`page.emulateMedia({ reducedMotion: 'reduce' })`): Projects tab index unchanged after 4s.
  - Zero console errors.
- [ ] **Step 2:** `npm run e2e` → PASS.
- [ ] **Step 3:** `docs/DEPLOY.md`: `npm run build` → upload `dist/` to the Hostinger subdomain's `public_html`.
- [ ] **Step 4:** Update `CARD.md` (status, next step: fill TODOs + deploy, date). Commit `test: e2e coverage and deploy guide`.

---

## Content still blocking `npm run build` (from Mark)
CleanPro screenshot · 4 demo URLs · booking link · extra stack chips (Laravel / Node.js / Flutter / Tauri?).
