# Screen And Information Architecture

## Top-Level Navigation

Recommended visible navigation:

1. `Brief`
2. `Terminal`
3. `Candidates`
4. `Strategies`
5. `Proof`
6. `Settings`

Do not expose cloud training, production proof, source health, runtime logs, keys, or collect as primary nav items.

## Brief

Purpose: tell the operator what matters now in under three minutes.

Required sections:

- Market context
- Fear and greed
- BTC dominance / regime
- Last 24h strategy read
- What changed
- Top attack candidates
- Top proof-chase candidates
- Top blocked/dumb-loss warnings
- One short "operator decision" sentence

## Terminal

Purpose: broad sortable market/coin view.

Required behavior:

- Excel-like table.
- Sort by any important column.
- Filter by chain, cap band, posture, strategy, proof status, and move window.
- Row click opens candidate dossier.
- Hover explains terms.
- Sticky symbol column on desktop.
- Card/table hybrid on phone.

## Candidates

Purpose: deep candidate inspection.

Required layers:

- Plain-English thesis
- Why now
- Price and market context
- Strategy hits
- Strategy misses
- Combination signals
- Proof score
- Risk blockers
- Missing proof
- Kill conditions
- What would change the decision

## Strategies

Purpose: explain the engine, not just list names.

Each strategy needs:

- What it hunts
- Horizon
- Inputs used
- Combination logic
- Current top coins
- What blocks it
- What would make it bloat/noise

## Proof

Purpose: show what must be checked next.

Sections:

- Missing proof queue
- Hard blockers
- Source evidence
- Historical failure analogues
- Winner/loser separator traits

## Settings

Purpose: hide housekeeping without deleting it.

Contains:

- Runtime truth
- Source registry
- Env/key inventory
- Collect controls
- Cloud/model training
- Production proof
- API status

