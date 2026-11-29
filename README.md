# quz.ma

Personal website of Darko Kuzmanović: projects, a build log, about and uses.

Built with [Astro](https://astro.build) in the G4 "Galaksija" look (newsprint paper mode plus a black screen mode), deployed to a [Cloudflare Worker](https://developers.cloudflare.com/workers/static-assets/) with Workers Builds.

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # astro check
npm test         # unit tests (src/lib/*.test.ts)
npm run build    # static output in dist/
```

## Where things live

- `src/data/projects.ts`: every project, in LIST order. Line numbers (10, 20, …) follow the order. Featured projects get a page at `/projects/<slug>/`.
- `src/content/log/*.md`: build-log posts. Frontmatter: `title`, `date`, `description`, `ai` (a plain line saying how much AI was involved; shown on the post), `draft`.
- `src/lib/signals.ts`: the two GitHub signals on home (last deploy, public commits in the last 7 days), read from GitHub's public API at build time. A failed fetch hides the signal; the build never fails on it.
- `src/styles/global.css`: all styles and the paper / screen colour tokens.
- `public/og.png`: the 1200×630 share card.

## Deployment

Push to `main` → Cloudflare Workers Builds runs `npm run build` and `npx wrangler deploy`. Other branches get a preview version only. Details: [docs/cloudflare-workers-builds.md](docs/cloudflare-workers-builds.md).

The signals refresh once a day through `.github/workflows/daily-rebuild.yml`, which calls a Workers Builds deploy hook. It does nothing until the repo secret `CF_DEPLOY_HOOK_URL` is set.

## License

- Code: [MIT](LICENSE-CODE)
- Content: [CC BY 4.0](LICENSE-CONTENT)
- Fonts: IBM Plex Sans and Departure Mono, both SIL Open Font License 1.1 (`public/fonts/`)
