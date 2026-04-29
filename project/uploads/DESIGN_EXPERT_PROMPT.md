# Prompt For Claude Design

You are designing `Assymetry`, a hyper-aggressive crypto information-asymmetry research and decision product.

The product is not a generic trading dashboard. It is a decision cockpit for a small retail team trying to find non-latency asymmetric crypto opportunities before the crowd, while avoiding dumb losses such as honeypots, rugs, fake liquidity, severe unlock traps, impossible sells, and mislabeled data.

Read the attached architecture and strategy context first. Do not invent strategy claims. Design the UI so the operator can understand:

- what the market context is
- what coins are worth attention
- why each coin could run
- why the crowd may be late
- what data supports the case
- what strategy lanes fired
- what did not fire
- what could kill the trade
- what proof is missing
- whether this is blocked, scout/proof-chase, starter attack, hard attack, or max assault

## Required Product Direction

Design a serious, information-dense finance terminal with layered explanations.

Avoid:

- generic SaaS cards everywhere
- housekeeping-first pages
- marketing landing pages
- decorative crypto neon noise
- hiding risk/proof gaps
- showing API health as a primary product surface

Use:

- dense sortable tables
- sticky columns
- right-side or bottom candidate dossier
- hover explanations for terms
- click-to-inspect layers
- plain-English summaries before internal labels
- mobile-friendly table alternatives
- settings/diagnostics hidden away from the main decision flow

## Core Screens To Prototype

1. Macro Brief
   - One-page daily/real-time brief.
   - Market context, fear/greed, BTC dominance, regime, strategy performance over the last 24h, what changed, top candidates, top risks.

2. Data Terminal
   - Excel/old-school finance terminal style.
   - Sortable rows for all coins across cap ranges.
   - Columns for symbol, chain, price, 24h/7d/30d move, market cap, volume, liquidity, score, posture, top strategy, combination signal, proof score, risk flag, source confidence.
   - Clicking a row opens a layered dossier.

3. Candidate Dossier
   - Plain-English thesis.
   - Strategy hits and misses.
   - Signal stack.
   - Price/market context.
   - Pros, cons, kill conditions, proof gaps.
   - "Why now" and "why this could be wrong".

4. Strategy Library
   - Definitions in plain English.
   - Inputs used.
   - What the strategy is hunting.
   - What kills it.
   - Current coins hitting the strategy.

5. Settings / Diagnostics
   - Runtime truth, source registry, keys, collect, cloud training, model distillation, production proof.
   - This must be hidden or secondary. It must not look like the main product.

## Deliverables

Create three initial directions:

- Direction A: Institutional terminal.
- Direction B: Research cockpit.
- Direction C: Mobile war room.

Then recommend one direction and produce a refined desktop and mobile prototype for that direction.

Export as standalone HTML and a Claude Code handoff if available.

