# Deploying with Cloudflare Workers Builds

The site is a static Astro build served by the Cloudflare **Worker** `quzma` as static assets (`wrangler.jsonc`, `assets.directory: ./dist`). It is not a Cloudflare Pages project.

## How a deploy happens

Workers Builds is connected to the GitHub repo `DarkoKuzmanovic/quz.ma` and has two triggers:

| Trigger | Branches | Build command | Deploy command |
|---|---|---|---|
| Deploy default branch | `main` | `npm run build` | `npx wrangler deploy` |
| Deploy non-production branches | every branch except `main` | `npm run build` | `npx wrangler versions upload` |

- A push to `main` deploys to production at `https://quz.ma`.
- A push to any other branch uploads a preview version only; production is untouched. The `Workers Builds: quzma` check on the pull request links to the build and its preview URL.

No manual deploy step is needed. Don't run `wrangler deploy` from a working tree.

## Domains

- `quz.ma`: Worker custom domain (DNS shows a proxied `AAAA 100::` placeholder record).
- `www.quz.ma`: proxied `AAAA 100::` record plus a zone Redirect Rule ("Redirect from WWW to root") that sends `https://www.quz.ma/*` to `https://quz.ma/${1}` with a 301, keeping the query string.

## Missing pages

`assets.not_found_handling` is `404-page`, so unknown URLs get `dist/404.html` with a 404 status.

## Troubleshooting

- **Build failed:** open the `Workers Builds: quzma` check on the commit, or Workers & Pages → `quzma` → Deployments → build log in the Cloudflare dashboard.
- **Old content after a merge:** check that the newest build for `main` finished and that the active deployment points at its version.
