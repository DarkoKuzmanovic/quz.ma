---
title: "quz.ma gets a new design, and Kuota guesses window lengths"
date: 2026-12-06
description: "The site moves to the Galaksija design with a paper and screen mode, a build log and two GitHub signals. Kuota 2.3.0 adds pace ticks for windows of a known length."
ai: "Drafted by an AI agent from the week's public commits and a live check of quz.ma; edited and merged by Darko."
---

## What changed

**quz.ma** ([pull request #3](https://github.com/DarkoKuzmanovic/quz.ma/pull/3))

- The whole site is rebuilt in the Galaksija design: a newsprint paper mode, and a screen mode that follows your system setting. A toggle remembers your choice. It is the only JavaScript on the site.
- The `>quz.ma_` logo, IBM Plex Sans and Departure Mono, self-hosted with Latin Extended letters.
- A projects index with a split preview done in CSS, plus a page for each featured project.
- An about page with the tools I use, and a 404 page that says `?SYNTAX ERROR`.
- This build log, at `/log/` with an RSS feed. Every post says how much AI was involved.
- Two signals on the home page, read from GitHub's public API at build time: the last deploy and my public commits over the last 7 days. If GitHub doesn't answer, the signal is hidden rather than guessed.

**Kuota** ([v2.3.0](https://github.com/DarkoKuzmanovic/kuota/releases/tag/v2.3.0))

- Pace ticks now show on windows whose length is known from the provider's own window name, such as Claude's session and weekly windows, even when the provider never sends a duration.
- These ticks are hollow, and their tooltip says "assumed duration". A duration the provider does send always wins.
- Monthly and other billing periods never get a tick, since their length varies.

## The commits

```
ec2f897  First version in the G4 Galaksija design, with build log and GitHub signals  (quz.ma)
7be61a3  Merge pull request #3  (quz.ma)
ebb96c4  feat(full-view): assumed-duration pace ticks for fixed-length windows (M22)  (kuota)
3fa3e1c  release: v2.3.0  (kuota)
```
