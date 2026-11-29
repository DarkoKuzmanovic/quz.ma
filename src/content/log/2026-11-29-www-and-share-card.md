---
title: "quz.ma gets its www back and a share card"
date: 2026-11-29
description: "www.quz.ma redirects to quz.ma, links unfurl with a share card, and missing pages get the styled 404."
ai: "Drafted by an AI agent from the repo's commit history and a live check of www.quz.ma; reviewed and merged by Darko."
---

## What changed

- `https://www.quz.ma/` answers again: it sends a 301 redirect to `https://quz.ma/`. The repo's deploy notes record how: a Cloudflare redirect rule that keeps the rest of the address and the query string.
- Links to the site now unfurl with a share card (`og.png`) and X card tags for @quzma.
- Missing pages get the site's own 404 page with a real 404 status, instead of a bare error. The Worker's `not_found_handling` is now `404-page`.
- Grey text in the meta lines and the nav moved to a lighter shade, so it passes WCAG AA contrast.
- A 180×180 touch icon for phone home screens.
- The deploy notes now describe how the site really ships: Workers Builds builds every push to `main`, not Cloudflare Pages.

## The commits

```
05c99d7  Refresh content, add share card, fix 404, contrast and deploy docs
fa4d601  Merge pull request #2
```
