/**
 * Content Security Policy. The same string is in public/_headers (Cloudflare) and vercel.json (samples);
 * headers.test.ts checks all three. The hash is the inline sidebar script in index.html: change one, change both.
 * Styles allow inline because React renders style attributes into the prerendered HTML.
 */
export const CSP =
  "default-src 'self'; script-src 'self' 'sha256-Xe5OFpPyMMY7wxzt7oVIlEABzI/j7kSPynlxtkH2B/o='; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests"

/** For `vite preview`: without upgrade-insecure-requests, which breaks plain-http localhost. */
export const PREVIEW_CSP = CSP.replace(/;\s*upgrade-insecure-requests$/, '')
