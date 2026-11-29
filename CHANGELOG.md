# Changelog

## 2026-11-29

- First version in the G4 "Galaksija" design: paper and screen modes, `>quz.ma_` logo, IBM Plex Sans + Departure Mono
- Projects index with a CSS `:target` split preview, one page per featured project
- Build log at `/log/` with an RSS feed; each post says how much AI was involved
- Two GitHub signals on home, read at build time; daily rebuild workflow ready behind a deploy-hook secret
- Removed the old blog, TIL and project collections, MDX and the typography plugin

## 2026-03-27

- Replaced hardcoded `$` prompt prefix with configurable `PROMPT_PREFIX` const in `src/consts.ts`
- Changed default prompt prefix from `$` to `>`
- Added `CLAUDE.md` (imports `AGENTS.md` for Claude Code compatibility)

## 2026-03-20

- Initial release: blog, TIL, projects, about, uses pages
- Catppuccin Mocha theme with JetBrains Mono
- RSS feed
- Deployed to Cloudflare Pages
