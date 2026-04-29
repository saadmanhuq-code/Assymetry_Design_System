# Assymetry Design System

> A trading desk that publishes its reasoning has to have a doctrine.
> So does the surface it publishes on.

**Assymetry** is a hyper-aggressive crypto information-asymmetry research and decision product — a *decision cockpit* for a small retail team finding non-latency asymmetric crypto opportunities before the crowd, while refusing dumb losses (honeypots, rugs, fake liquidity, unlock traps).

**Motto:** *"We are willing to lose money smart. We refuse to lose it dumb."*

**Creed:** *"We are Information. Any decision made without full context and information is the wrong decision regardless of outcome."*

---

## Sources used to build this system

- Codebase (Remix mount): `zxsss (Remix)/` — five design directions (`d1-refinement`, `d2-redesign`, `d3-cockpit`, `d4-newspaper`, `d5-map`) plus the chosen `d6-anthropic` decision desk and supporting `d6-state` / `d6-record` / `d6-discipline` files. Shared mock data in `shared.jsx`. Master CSS at `styles.css` (3,540 lines) and `uploads/styles.css` (2,814 lines, the older `kmmo-alpha` shell).
- Brief docs (`uploads/`): `00_START_HERE.md`, `ASSYMETRY_PRODUCT_BRIEF.md`, `DESIGN_EXPERT_PROMPT.md`, `SCREEN_AND_INFORMATION_ARCHITECTURE.md`, `DATA_TERMINAL_SPEC.md`, `CLAUDE_DESIGN_USAGE_RESEARCH.md`, `STRATEGY_DATA_DOCTRINE.md`, `ALPHA_LANES.md`, `EDGE_LEDGER.md`, `ARCHITECTURE.md`.
- Filed doctrine: `DESIGN-DOCTRINE.md` (28 April 2026) — the six principles + nine ranked changes.
- Reference renders (in `_research/`): `_v.png`, `_v2.png`, `doctrine.jpg`, `wr-fixed.jpg`, `wr-light.jpg`, `wr-map.jpg`, `dark-bottom.jpg`, `front-bottom.jpg`.

---

## Product context

**One product, one surface, three states.** Assymetry isn't a daily dashboard or a newspaper — it's a *desk*. It has three pressure-states the design carries:

- **HUNT** — most of the hours. The desk is scanning thousands of names, refusing them on purpose. The page breathes; type sets wider; refusal is the headline.
- **EDGE** — the minutes. A configuration crosses threshold. The hunt-grid recedes; the named conviction rises; pressure intensifies.
- **ATTACK** — the seconds. Positions are sized, stops are honest, killswitches armed. Multi-column collapses to a single working column; the italic display face yields to mono.

These aren't three different designs. **One unified system, three pressure levels** — like optical sizing.

### Top-level navigation

`Front Page · Dossier · Beats · The Book · Execution · Terminal · War Room · Corrections & Diagnostics`

### Audience

A stressed operator making asymmetric crypto decisions on a desk. Information density is admission, not virtue. Plain-English first; math/labels/code second. Hides housekeeping (API keys, runtime, source registries, cloud training) behind a Diagnostics tab.

---

## Index — what's in this folder

```
README.md                  ← you are here
SKILL.md                   ← agent skill manifest
colors_and_type.css        ← all design tokens (colors, type, spacing, semantic vars)
fonts/                     ← Source Serif 4, Geist Mono, Playfair Display, IBM Plex
assets/                    ← logos, marks, key reference renders
preview/                   ← cards rendered in the Design System tab
ui_kits/
  desk/                    ← THE primary surface — newspaper-state decision desk
    README.md
    index.html             ← interactive front page → dossier → war room demo
    Masthead.jsx
    Tape.jsx
    DisciplineLine.jsx
    Slate.jsx
    Dossier.jsx
    Terminal.jsx
    WarRoom.jsx
    OrderTicket.jsx
    Provenance.jsx
_research/                 ← original codebase files, kept for reference
```

---

## CONTENT FUNDAMENTALS

The voice is *editor-as-operator* — a published doctrine spoken by the person executing it. Authority through restraint, never through hype.

### Tone

- **First-principles serious.** This is not "10 best altcoins." It's a desk explaining why now, why the crowd may be late, what would prove us wrong.
- **Plural ("we") for doctrine, second-person never.** The product speaks as the desk to itself. *"We accept loss. We do not accept dumb."* Never *"You should consider…"*
- **Editorial italic for the soul, mono for the truth.** Posture statements set in italic display face. Numbers, witnesses, sources set in mono.
- **No exclamation marks. No emoji. No "🚀". No "moon".** This is a desk, not a Discord.
- **No filler hedges.** "Maybe" / "we think" / "could possibly" are deleted. If we can't say it cleanly, we don't say it.

### Voice samples (lifted from the codebase)

- *"We are willing to lose money smart. We refuse to lose it dumb."* — Motto.
- *"We are Information. Any decision made without full context and information is the wrong decision regardless of outcome."* — Creed.
- *"The doctrine isn't 'don't lose'. The doctrine is **lose for a reason, and only ever for a reason**."*
- *"Solana is paying for activity again, and the crowd is still pricing it like it isn't. Press PNDLE and the SOL graduations at starter — quietly, with stops honest. BSC is dark today; we don't trade what we can't prove."*
- *"Reasoning over numbers. Score is a heuristic, not a decision."*
- *"Refusal is the day's product."* (used on Quiet Edition front pages)

### Casing

- **Tickers and lane codes** are uppercase mono: `PNDLE`, `L19`, `T-2611`.
- **Posture labels** are uppercase mono with a thin border-as-pill: `HARD ATTACK`, `STARTER`, `PROOF CHASE`, `BLOCKED`, `QUIET`.
- **Section names** in nav use *italic display serif* with title-case first letter only (`Front Page`, `War Room`).
- **Kicker labels** above metrics are `9.5px` mono `UPPERCASE` with `0.08–0.12em` letter-spacing — used relentlessly. *"REGIME · BTC.D · ETH/BTC · DARK · DISCIPLINE · WITNESSES."*

### Names with semantic load

- *"Witness"* — never "data source." A witness can be live, dark, quota-blocked, auth-failed, or stale.
- *"Doctrine grade"* — `held` or `violated`. Sits next to P&L with equal weight.
- *"Smart loss"* vs *"dumb loss"* — visual treatment differs (smart = neutral; dumb = diagnostic flag).
- *"The Reading"* — the editor's posture, written in italic prose, dated, signed.
- *"Proof Chase / Hard Attack / Max Assault"* — escalation grammar. Posture is a verb, not a label.
- *"Anti-Slate"* — what we refused today, with reasons. Co-equal to the Slate.
- *"Information acquired" / "information wasted"* — R-units, replacing P&L on the discipline line.

### Emoji & icons

**No emoji.** Never. Not even subtle ones. Visual semantics is carried by:
1. *Posture pills* (mono, color-coded border).
2. *Witness chips* (mono, status-colored text).
3. *Sparklines* (8-point, current price colored).
4. *A handful of lucide-style stroke icons* in the masthead/cog only — currently a single SVG search/cog/arrow set used sparingly.

---

## VISUAL FOUNDATIONS

### Color

The palette is **warm dark editorial** (the dominant mode) with a **light paper** mode for print/share contexts. Think: a financial broadsheet printed on cream paper, then darkened to read at 4 a.m. on a desk.

- **Backgrounds** — `oklch(0.18 0.006 80)` — warm dark, hue rotated to 80° (toward yellow), chroma 0.006 (almost neutral but never cold).
- **Surfaces** step in 3% L increments: `bg → surface → surface-2 → bg-3`.
- **Ink** is a four-step warm cream: `ink-0` (`oklch(0.94 0.012 85)`) headlines, `ink-1` body, `ink-2` secondary, `ink-3` muted, `ink-4` kicker labels.
- **Hairlines** at `oklch(0.32 0.01 80)` — barely there, never bold.

**Three semantic colors** (and only three — no fourth accent for variety):
- `--accent` `oklch(0.78 0.08 75)` — soft amber. Posture STARTER, hover focus, the editor's pen.
- `--for` `oklch(0.72 0.07 155)` — restrained green. Witness live, doctrine held, smart-loss neutral.
- `--against` `oklch(0.68 0.09 25)` — oxblood red, never bright. Hard block, dumb loss, kill condition.
- `--info` `oklch(0.72 0.06 215)` — cool blue, used only for proof-chase / wait states.

**Light mode** (broadsheet) inverts to `--paper oklch(0.95 0.012 90)` over `--ink-0 oklch(0.16 0.01 60)`, with the same accents shifted slightly darker (`oklch(0.42 0.18 30)` for accent).

### Type

Four families, each with a job:

- **Source Serif 4** (`--f-serif`) — body. Variable optical sizing 8–60. The voice of the desk.
- **Playfair Display** (`--f-display`) — wordmark, headlines, conviction names. 900 italic for the *Assymetry* mark; 700 roman for headlines; 400 italic for pull quotes.
- **Geist Mono** (`--f-mono`) — every number, every ticker, every kicker label. The truth layer.
- **IBM Plex Mono / IBM Plex Serif** — fallback editorial pair, used in the d2 broadsheet variant.
- **Inter** (`--f-sans`) — fallback only. Avoided in product.

Type ramp: see `colors_and_type.css`. Headlines hit `clamp(36px, 5vw, 66px)` at weight 300 italic — the Source-Serif mark style. Kicker labels lock at 9.5–10.5px mono with 0.08–0.12em tracking.

### Spacing

- **Hairline rhythm**: most surfaces are bordered by 1px lines, not shadows. Cards are *boxed*, not *floated*.
- **Padding scale**: 4 / 6 / 8 / 10 / 12 / 14 / 16 / 18 / 20 / 22 / 24 / 28 px. No half-values.
- **Page gutters**: `clamp(18px, 3.5vw, 58px)`.
- **Grid**: 12-col implicit; the front page uses `1.5fr 1fr 1fr` for narrative-heavy layouts.

### Backgrounds

- **No images, no gradients (almost).** One linear gradient used in the shell to add a 4% darker top vignette so the masthead reads as paper-against-light.
- **No textures.** No paper grain. The doctrine flirts with intensifying a dot-pattern paper-grain in EDGE state, but the current implementation is gradient-free.
- **Surfaces are slightly lighter than the page** (`bg → surface +3%`), creating a subtle relief.
- **Color-mix accents** (`color-mix(in oklch, var(--surface), var(--accent) 8%)`) are how accents bleed onto surfaces. Never pure accent fills.

### Animation

- **Almost none.** A single `@keyframes spin` for loading states. Hover is opacity / border-color change, not transform.
- **No bounces, no springs, no overshoots.** Easing is implied linear; transitions sit at 120ms.
- **The most "animated" element** is a sparkline that draws on data update, no entry animation.

### Hover states

- **Rows** — background tint shift (`color-mix(surface-2 + accent 6%)`).
- **Buttons** — border color from `--line` to `--accent`.
- **Pills** — no hover. Pills are static.

### Press states

- **No shrink.** No transforms. The doctrine doesn't "delight."
- Active buttons get a slightly inset shadow (`box-shadow: inset 2px 0 0 var(--accent)`) — the same treatment as `.on` rows.

### Borders

- **1px hairlines everywhere.** Never 2px. Exceptions:
- **2px solid `--ink-0`** under the broadsheet masthead and table headers (the d2/d4 paper variant).
- **3–4px solid colored left-border** for severity stripes on Proof and Discipline rows: `sev-block` red, `sev-cap` amber, `sev-wait` blue. (Note: this is the *only* sanctioned use of "rounded card with colored left border" — load-bearing, not decorative.)

### Shadows

- **Almost none.** A single `box-shadow: -8px 0 24px rgba(0,0,0,0.08)` on the side drawer.
- Active rows use `box-shadow: inset 2px 0 0 var(--accent)` — that's an *accent rule*, not a drop shadow.

### Cards

- **Boxed, not floated.** 1px hairline border, surface fill. Border-radius 0 (yes, zero). Sharp corners are doctrine.
- The d2 broadsheet variant allows 3px radius on chips and 8px on the refresh button — those are the maximum. Most surfaces are sharp.
- Severity cards add a 4px solid left-border stripe + a 6–12% color-mix tint as background. *This is the project's only "callout" pattern.*

### Transparency & blur

- **No backdrop blur.** No `backdrop-filter`.
- **`color-mix` is the transparency tool** — surfaces tint each other rather than overlay alpha.

### Corner radii

- **0** — default (cards, tables, posture pills, surfaces).
- **3px** — chips and small buttons in d2 broadsheet variant only.
- **8px** — refresh-button in the older `kmmo-alpha` shell.
- **50%** — info-hint icon (the only round element on the page).

### Layout

- **Page columns** use CSS grid with named tracks; never flex for layout.
- **Tape strip** (the masthead under-row) is locked to `repeat(8, minmax(0, 1fr))` — no wrap. Density is admission.
- **The drawer** is absolutely positioned `right:0; bottom:0; top:0; width:60%; max-width:760px` — it never replaces a page, only layers over it.

### Imagery

- **Currently none.** No photography, no illustrations. The brand is text + numbers + hairlines.
- If imagery is ever introduced, it must be: *grayscale, grainy, editorial.* Cropped tightly. Never warm.

---

## ICONOGRAPHY

The product is text-first. Iconography is **deliberately scarce.** What exists:

- **Lucide-style stroke SVGs** in the older `kmmo-alpha` shell (`metric svg`, `freshness-banner svg`) — used for the refresh icon, info-hint, the cog. These are 1–1.5px stroke, never filled. Currently consumed via inline SVG, no icon font.
- **No emoji. No unicode dingbats.** A single `↗` arrow is used in `_research/wr-light.jpg` reference; otherwise text only.
- **Sparklines** — 8-point inline SVG, drawn from price trend arrays. Stroke matches the row's posture color.
- **Severity stripes** — colored left-borders, not glyphs.
- **Posture indicators** — uppercase mono text in a 1px bordered pill. No icon precedes them.

Substitution: where icons are needed for the UI kit (search, close, chevron-down, info, external-link), we use **Lucide** — closest match to the stroke weight already in the codebase. CDN: `https://unpkg.com/lucide@0.469.0/dist/lucide.js`. **Flagged**: there is no committed icon set in the source — Lucide is our substitution. If the team prefers a different family, swap at the `<i data-lucide>` layer.

---

## A note on font availability

All four families are **Google Fonts** and load via CSS `@import`. No local TTFs are bundled — the design system relies on the Google Fonts CDN. **Flagged**: if you need offline / packaged fonts, please provide TTF/WOFF2 files for Source Serif 4, Playfair Display, Geist Mono, and IBM Plex Mono+Serif and we'll move them into `fonts/`.
