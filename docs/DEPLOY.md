# Deploy — portfolio v2 (Hostinger, static)

1. Fill every TODO in `src/content/` (booking link, demo URLs, CleanPro screenshot). `npm run build` refuses to build while any remain and lists them.
2. `npm run build` → output in `dist/` (prerendered HTML, assets, `og.png`, `sitemap.xml`, `robots.txt`).
3. Hostinger hPanel → create subdomain `portfolio.ferruleops.com` → File Manager → upload the **contents** of `dist/` into that subdomain's `public_html`.
4. Check: open https://portfolio.ferruleops.com, view source shows the page text (prerender worked), share the URL in a chat to see the OG card.

Different domain? Build with `SITE_URL=https://example.com npm run build` and update `public/robots.txt` + `public/sitemap.xml`.

Preview a build with TODOs still in place: `npm run build:draft && npm run preview`.
