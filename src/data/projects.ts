// Every project on the site, in LIST order (line 10, 20, …). Source: the quz.ma content brief (29 Nov 2026).
// Private projects carry no links: never add their addresses here.

export const STATUS = {
  use: 'In daily use',
  use3: '3 of 4 in daily use',
  live: 'Live site',
  repo: 'Public repo',
  priv: 'Private',
  privwip: 'Private · In progress',
  soon: 'Coming soon',
  mkt: 'On Marketplace',
} as const;
export type Status = keyof typeof STATUS;

export interface Project {
  slug: string;
  name: string;
  tier: 'featured' | 'more' | 'older';
  status: Status;
  stack: string;
  pitch: string;
  note?: string;
  does?: string;
  links: { label: string; url: string; load?: string }[];
  line: number;
}

const gh = (repo: string) => `https://github.com/DarkoKuzmanovic/${repo}`;

const list: Omit<Project, 'line'>[] = [
  { slug: 'kuota', name: 'Kuota', tier: 'featured', status: 'use', stack: 'TypeScript · KDE Plasma 6 widget',
    pitch: "A KDE panel widget that tells me how much of my AI plans I've burned before the week is over.",
    note: 'On my desktop panel every day. My most active repo.',
    does: "Sits on my KDE Plasma 6 panel and shows how much of my AI plans I've burned before the week is over.",
    links: [{ label: 'Open on GitHub', url: gh('kuota') }] },
  { slug: 'herdr-mods', name: 'herdr-mods', tier: 'featured', status: 'use', stack: 'JavaScript · Herdr mods',
    pitch: 'Small mods for Herdr: resume any agent session from the list, and see git, ports and PRs at a glance.',
    links: [{ label: 'Open on GitHub', url: gh('herdr-mods') }] },
  { slug: 'tern-herd', name: 'tern-herd', tier: 'featured', status: 'use', stack: 'Luau · Tern plugin (unofficial)',
    pitch: 'A Tern plugin for watching and steering my Herdr terminals and agents without switching windows.',
    links: [{ label: 'Open on GitHub', url: gh('tern-herd') }] },
  { slug: 'pi-extensions', name: 'Pi extensions', tier: 'featured', status: 'use3', stack: 'TypeScript · Pi extensions',
    pitch: 'Extensions for the Pi coding agent: a status HUD, a task list that keeps agents on goal, per-model prompts, and a box of small toys.',
    note: 'pi-todo, pi-model-prompts and pi-powertoys are in my daily setup; pi-hud is public.',
    links: [
      { label: 'pi-todo', url: gh('pi-todo'), load: 'PI-TODO' },
      { label: 'pi-model-prompts', url: gh('pi-model-prompts'), load: 'PI-MODEL-PROMPTS' },
      { label: 'pi-powertoys', url: gh('pi-powertoys'), load: 'PI-POWERTOYS' },
      { label: 'pi-hud', url: gh('pi-hud'), load: 'PI-HUD' },
    ] },
  { slug: 'jelementi', name: 'Jelementi', tier: 'featured', status: 'live', stack: 'TypeScript · Cloudflare Workers',
    pitch: 'A digital magazine I built for Jelena: Serbian history, places and the odd fact.',
    links: [{ label: 'Visit jelementi.quz.ma', url: 'https://jelementi.quz.ma' }, { label: 'Source', url: gh('jelementi') }] },

  { slug: 'caps-tui', name: 'caps-tui', tier: 'more', status: 'repo', stack: 'Rust',
    pitch: 'A terminal editor for my Caps Lock layer, because editing keyd config by hand got old.',
    links: [{ label: 'Open on GitHub', url: gh('caps-tui') }] },
  { slug: 'omp-better', name: 'omp-better', tier: 'more', status: 'use', stack: 'TypeScript',
    pitch: '/better for omp: it reads your code and rewrites your prompt before the agent sees it. It changes nothing.',
    links: [{ label: 'Open on GitHub', url: gh('omp-better') }] },
  { slug: 'muninn', name: 'Muninn', tier: 'more', status: 'priv', stack: 'Self-hosted web app',
    pitch: 'My self-hosted inbox: every bot I run reports there, and it pings my phone.', links: [] },
  { slug: 'bramble-hollow', name: 'Bramble Hollow', tier: 'more', status: 'privwip', stack: 'Godot 4 · GDScript',
    pitch: 'A cosy Godot game about making a home in the woods. In progress.', links: [] },
  { slug: 'wavecollapse-isles', name: 'WaveCollapse Isles', tier: 'more', status: 'soon', stack: 'Godot 4 addon',
    pitch: 'A Godot 4 addon that grows finished islands: terrain, water and all.', links: [] },

  { slug: 'capsulate', name: 'Capsulate', tier: 'older', status: 'repo', stack: 'AutoHotkey',
    pitch: 'The AutoHotkey script that made Caps Lock useful on Windows. Still my most-starred repo (5 stars).',
    links: [{ label: 'Open on GitHub', url: gh('Capsulate') }] },
  { slug: 'kolorpiker', name: 'KolorPiker', tier: 'older', status: 'repo', stack: 'C++',
    pitch: 'A tray colour picker for KDE, like the PowerToys one.', links: [{ label: 'Open on GitHub', url: gh('KolorPiker') }] },
  { slug: 'zmijice', name: 'zmijice', tier: 'older', status: 'repo', stack: 'Lua · LÖVE',
    pitch: 'Snake, in LÖVE, in retro colours.', links: [{ label: 'Open on GitHub', url: gh('zmijice') }] },
  { slug: 'vscode-themes', name: 'VS Code themes', tier: 'older', status: 'mkt', stack: 'VS Code',
    pitch: 'OrangeFox, Kroma and other themes from my VS Code days.',
    links: [{ label: 'Open on Marketplace', url: 'https://marketplace.visualstudio.com/publishers/quzma' }] },
];

export const PROJECTS: Project[] = list.map((p, i) => ({ ...p, line: 10 + 10 * i }));
export const FEATURED = PROJECTS.filter((p) => p.tier === 'featured');
export const MORE = PROJECTS.filter((p) => p.tier === 'more');
export const OLDER = PROJECTS.filter((p) => p.tier === 'older');
export const LAST_LINE = PROJECTS.at(-1)!.line;

/** Type-in listing lines for a project: REM name, REM stack, LOAD each link. */
export function listing(p: Project): string[] {
  const lines = [`REM ${p.slug === 'pi-extensions' ? 'PI-EXT' : p.name.toUpperCase()}`, `REM ${p.stack.toUpperCase().replaceAll(' · ', ', ')}`];
  for (const l of p.links) lines.push(`LOAD "${l.load ?? l.url.replace(/^https:\/\//, '').toUpperCase()}"`);
  return lines.map((s, i) => `${10 + 10 * i} ${s}`);
}

export const WORK = {
  name: 'Pitwall',
  // shortcut: employer name left out because the build brief bars it site-wide; Darko may restore it from the content brief.
  pitch: "The support desk I build at work, for a Dutch maker of sim-racing cockpits and gear. It's replacing Gorgias: tickets, an AI copilot for the support team, and a knowledge base.",
  stack: 'Python · FastAPI · PostgreSQL · HTMX',
};

export const USES: [string, string][] = [
  ['OS', 'EndeavourOS (Arch), Linux 7.3'], ['DESKTOP', 'KDE Plasma 6.8, Wayland'], ['SHELL', 'zsh'],
  ['TERMINAL', 'kitty, Orca terminals, herdr'], ['EDITOR', 'Orca editor; vim, micro'],
  ['AGENTS', 'Hermes (main), Claude Code, Codex, Pi, omp, Antigravity, OpenCode'],
  ['CPU', 'Ryzen 5 3600'], ['GPU', 'Radeon RX 580'], ['RAM', '32 GB'], ['MACHINES', 'desktop, laptop, home server, VPS'],
];
