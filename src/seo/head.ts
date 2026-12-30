// <head> tags, injected into index.html by the seo-head plugin (vite.config.ts). No DOM: runs in Node and Vitest.
import { content } from '../content/index.ts'
import { FERRULEOPS_URL } from '../content/site.ts'
import { brand } from '../styles/brand.ts'

export const SITE_URL = 'https://markdev.frlops.com'
const TITLE = 'Mark Fernandez — Systems Developer'
const OG_ALT = 'Mark Fernandez, systems developer: business systems, dashboards and websites.'

export function escapeAttr(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/** JSON-LD with `<` escaped so the data can never close its <script> tag. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\u003c')
}

/** Base URL override for builds (SITE_URL env). https only, no path. */
export function resolveSiteUrl(raw: string | undefined): string {
  const value = raw?.trim().replace(/\/+$/, '')
  if (!value) return SITE_URL
  if (!/^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(value)) {
    throw new Error(`SITE_URL must look like https://example.com (no path), got: ${value}`)
  }
  return value
}

export function personSchema(baseUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: content.profile.fullName,
    jobTitle: 'Systems Developer',
    url: `${baseUrl}/`,
    image: `${baseUrl}${content.profile.avatar}`,
    worksFor: { '@type': 'Organization', name: 'FerruleOps', url: FERRULEOPS_URL },
    sameAs: [FERRULEOPS_URL],
  }
}

export function renderHead(baseUrl: string = SITE_URL): string {
  const url = `${baseUrl}/`
  const image = `${baseUrl}/og.png`
  const desc = content.hero.lead
  const meta = (attr: 'name' | 'property', key: string, value: string): string =>
    `<meta ${attr}="${key}" content="${escapeAttr(value)}" />`
  return [
    `<title>${escapeAttr(TITLE)}</title>`,
    meta('name', 'description', desc),
    `<link rel="canonical" href="${url}" />`,
    meta('name', 'theme-color', brand.bg),
    meta('name', 'color-scheme', 'dark'),
    '<link rel="icon" type="image/png" sizes="96x96" href="/logo/icon-96.png" />',
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png" />',
    meta('property', 'og:type', 'website'),
    meta('property', 'og:title', TITLE),
    meta('property', 'og:description', desc),
    meta('property', 'og:url', url),
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', OG_ALT),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', TITLE),
    meta('name', 'twitter:description', desc),
    meta('name', 'twitter:image', image),
    `<script type="application/ld+json">${jsonLd(personSchema(baseUrl))}</script>`,
  ].join('\n    ')
}
