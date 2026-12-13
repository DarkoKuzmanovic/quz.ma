---
title: "Kuota adds Antigravity usage, and quz.ma moves to Astro 7"
date: 2026-12-13
description: "Kuota 2.4.0 adds a default-on Antigravity provider backed by agy usage --json, and quz.ma upgrades from Astro 6 to 7 for security fixes."
ai: "Drafted by an AI agent from the week's public commits; edited and merged by Darko."
---

## What changed

**Kuota** ([v2.4.0](https://github.com/DarkoKuzmanovic/kuota/releases/tag/v2.4.0))

- Added an Antigravity provider, on by default, that reads my quota through the official `agy usage --json` CLI.
- Shows four windows with used percentages and reset times: Gemini 5h and weekly, and Claude/GPT 5h and weekly. Untouched limits report a 1970 reset, which Kuota now omits instead of displaying.
- Runs only the unmodified `agy` binary directly (checked on `PATH`, then `~/.local/bin/agy`) with an 8-second timeout and capped output. It never reads Antigravity's login, and if `agy` or its state is missing, it shows `auth-needed` without spawning it.
- Added widget settings for Antigravity visibility, active window, accent colour and custom icon.

**quz.ma** ([pull request #5](https://github.com/DarkoKuzmanovic/quz.ma/pull/5))

- Upgraded Astro from 6 to 7 and `@astrojs/rss` to 4.0.20 (with `@astrojs/sitemap` and `@astrojs/check` bumped to match) to clear security advisories and bring `npm audit` to zero vulnerabilities.
- No site source changes were needed. I raised `engines.node` to `>=22.23.4` and added a `.node-version` file pinned to Node 24 for Workers Builds.

## The commits

```
3af8f60  Add default-on Antigravity usage provider via agy usage --json  (kuota)
9cb730a  release: v2.4.0  (kuota)
ca9318b  Upgrade Astro 6 to 7 and @astrojs/rss to 4.0.20 for security fixes (#5)  (quz.ma)
```
