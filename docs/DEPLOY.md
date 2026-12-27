# Deploy

| | Sample | Live |
|---|---|---|
| Host | Vercel | Cloudflare Workers (static assets) |
| Builds from | any branch | `main` only |
| Address | `*.vercel.app` | `https://markdev.frlops.com` |
| Settings | `vercel.json` | `wrangler.jsonc`, `public/_headers` |
| Search engines | `noindex` | allowed (`noindex` on `*.workers.dev`) |

## Every change
1. Work on a branch. Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run e2e`.
2. Push the branch. Vercel builds a sample link. Check it.
3. Merge into `main`. Cloudflare builds and publishes `markdev.frlops.com`.

## Connect Cloudflare (once)
1. Cloudflare dashboard > Workers & Pages > Create > import a repository. Give the GitHub app access to `portfoliov2`.
2. Name `markdev-portfolio`, production branch `main`, build command `npm run build:draft`, deploy command `npx wrangler deploy`.
3. Settings > Build > Branch control: turn off builds for other branches.
4. Check the `*.workers.dev` address.
5. Settings > Domains & Routes > Add > Custom domain: `markdev.frlops.com`. Cloudflare makes the DNS record and the certificate.

`build:draft` allows unfinished content ("Demo coming soon"). When every `TODO` in `src/content/` is filled, change the build command here and in `vercel.json` to `npm run build`, which stops on any `TODO`.

## Undo a bad release
Cloudflare > Workers & Pages > `markdev-portfolio` > Deployments > pick the last good one > Rollback. Then fix `main`.
