# KMMO Strategy And Data Doctrine

This project is strategy first, data second, and UI much later.

## Priority Order

1. Strategy: the engine must explain why this can run, why now, why the crowd may be late, what kills it, and what makes the payoff asymmetric.
2. Data: evidence must be typed, sourceable, decision-time relevant, and mapped to the strategy leg it supports or refutes.
3. Everything else: UI, polish, reporting, execution, notifications, and management come after the engine is worth operating.

## Strategy Definition

A strategy is a falsifiable decision framework that converts typed cache evidence into a candidate posture for a defined thesis horizon.

A real strategy must define:

- The setup being hunted: what market mistake, crowd delay, listing path, liquidity migration, structural pressure, or fundamental underpricing it is trying to exploit.
- The eligible universe: which candidates can enter, and which assets are out of scope.
- Required evidence legs: the cache fields or source-backed facts that must be present, with each leg marked as edge, support context, risk cap, or rejected/noise.
- The combination logic: why the legs together mean more than each leg alone.
- The timing thesis: why now in days, weeks, months, or years, not a latency race in seconds.
- The payoff shape: why the upside/downside can be asymmetric if the thesis is right.
- Kill conditions: what blocks, caps, falsifies, or demotes the trade.
- Output posture: whether the candidate is blocked, research-only, scout/proof-chase, starter attack, hard attack, or max assault.
- Disproof path: what future evidence would prove the strategy was noise or bloat.

These are not strategies by themselves:

- An API source.
- A single indicator.
- A backtest label.
- A model score.
- A dashboard card.
- A risk gate alone.
- A copied source or signal name.

Past outcome samples can challenge or refine a strategy, but they do not become the strategy. The strategy is the decision logic that survives first-principles inspection and can be evaluated against future decision records.

## Data Principle

The important split is not live versus historical. Every data point becomes historical immediately.

The important split is:

- Decision-time evidence: data that was available at or before the decision and is relevant to the thesis horizon.
- Context evidence: useful background, sanity checks, broad failure analysis, or regime information.
- Invalid evidence: mislabeled, aliased, post-outcome, stale for the intended horizon, or not tied to a source/provenance.

A one-minute-old data point can be useless for a 30-second latency trade and perfectly valid for a 7-30 day listing-path thesis. A past outcome sample can be useful for spotting traps but cannot prove future alpha.

## Past Outcome Data Use

Past outcome labels and sanity checks are allowed to:

- Find common loser traits.
- Find traits shared by winners, losers, and non-movers so they are not mistaken for edge.
- Challenge strategy weights.
- Expose bloat.
- Suggest what proof to chase next.

Past outcome labels are not allowed to:

- Prove durable alpha.
- Authorize hard attack.
- Override current first-principles reasoning.
- Replace source-provenanced decision-time evidence.

## Strategy Promotion

A strategy can be promoted only when it has:

- A non-latency thesis: why in days, weeks, months, or years, not why in seconds.
- Decision-time typed evidence for the legs it claims.
- A clear asymmetric payoff path.
- A falsifier: what kills this trade.
- A data role for each input: edge, support context, risk cap, or rejected/noise.

## Aggression Rule

The system is hyper-aggressive, not reckless.

Missing risk proof must block hard/max attack, but it must not automatically bury a strong opportunity. If the decision-time surface is exact, the non-latency thesis is strong, and opportunity cost is high, the candidate may remain starter-sized while proof is chased.

Hard dumb-loss blockers still block:

- Honeypot or impossible sell.
- Severe mint/freeze/owner/proxy risk.
- Extreme holder concentration.
- Severe unlock or supply trap.
- Fake liquidity.
- Clear fraud/scam evidence.

## Lifecycle Lens

Coin lifecycle is a hypothesis lens, not a hard-coded truth.

Possible stages:

- Creation substance: builders, architecture, novelty, real purpose.
- Growth/adoption: liquidity, usage, holders, integrations, TVL/revenue where relevant.
- Listing path: venue ladder, alpha exposure, exchange pressure.
- Listing surge: repricing window around broader access.
- Architecture adoption: real external usage of the architecture.
- Mainstream maturity: broad exchange access, lower convexity, more stability.

The engine tests which lifecycle stage is edge, context, trap, or unproven for the current candidate. It must not assume every winner follows this path.
