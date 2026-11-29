# quz.ma

Personal website for Darko Kuzmanovic, built with Astro v6 and deployed to the Cloudflare Worker `quzma` via Workers Builds (push to `main` deploys; see `docs/cloudflare-workers-builds.md`).

## Commands

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run check` — Type and template check
- `npm test` — Unit tests (`src/lib/*.test.ts`, node's built-in runner)
- `npm run preview` — Preview production build locally

## Architecture

```
src/
├── components/    # Header, Footer, ProjectCard, Listing, Blocks (block letters), Mark (status marks), …
├── content/log/   # Build-log posts (Markdown)
├── data/          # projects.ts: every project, in LIST order
├── layouts/       # BaseLayout
├── lib/           # signals.ts: GitHub signals read at build time
├── pages/         # /, /projects/, /projects/<slug>/, /about/, /log/, /log/rss.xml, 404
└── styles/        # global.css: all styles, paper/screen tokens
```

- **G4 "Galaksija" design**: newsprint paper mode, plus screen mode that follows `prefers-color-scheme` and a toggle that stores the choice in `localStorage`. That toggle is the only site JavaScript.
- **Fonts**: IBM Plex Sans (headings, body) and Departure Mono (mono), self-hosted woff2 with Latin Extended.
- **Tailwind v4** via Vite plugin, used for its reset only; components use plain classes in `global.css`.
- **Projects index**: CSS `:target` split preview, no JavaScript.

## Conventions

- `PROMPT_PREFIX` const in `src/consts.ts` controls the prompt character in the `>quz.ma_` logo
- Colour tokens are CSS variables (`--paper`, `--ink`, `--blue`, …); screen mode swaps them in one place
- Every build-log post needs the `ai` frontmatter line saying how much AI was involved
- Never on the site: private repo links or addresses, hostnames, IPs, keys. The Pitwall "At work" box (text only: no link, screenshot or numbers) may name Sim-Lab; nothing else about Sim-Lab goes on the site
- Grey text at 4.5:1 or better; keep the visible focus ring

## Lessons Learned
