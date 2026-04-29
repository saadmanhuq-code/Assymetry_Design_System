# Data Terminal Spec

The Data Terminal is the most important redesign target.

It must feel like a finance terminal or Excel-style market grid, not a settings page.

## Required Columns

- Rank
- Symbol
- Name
- Chain
- Market / venue
- Price
- 24h move
- 7d move
- 30d move
- Market cap
- FDV
- Volume 24h
- Liquidity
- Score
- Attack posture
- Top strategy
- Strategy score
- Top combination
- Combination score
- Proof verdict
- Proof score
- Gate / blocker state
- Missing proof
- Source confidence
- Last evidence age

## Required Interactions

- Sort all numeric columns.
- Filter by chain, cap band, posture, strategy, proof status, and blocked state.
- Click row to open dossier.
- Hover column names for plain-English definitions.
- Hover strategy/combo/proof cells for short explanations.
- Keep row height dense but readable.
- Do not navigate away when inspecting a row.

## Mobile Requirements

Phone view cannot be a broken wide table.

Use:

- horizontal scroll only for the dense expert table, or
- compact row cards with expandable details.

Phone row must show:

- symbol
- posture
- score
- price
- 24h/7d move
- top strategy
- proof/risk state

## Settings Must Not Be The Data Layer

Runtime status, API coverage, source registry, env keys, collect buttons, cloud training, model distillation, and production proof belong in Settings/Diagnostics.

