# Integrity Architecture

The app follows a source-to-cache-to-strategy contract.

1. Source registry declares endpoint identity, auth posture, rate posture, cache key, and current implementation state.
2. Collectors normalize raw responses into a cache snapshot. A failed collector records an error and does not fabricate source evidence.
   Last-good payloads can be carried forward only as explicitly marked stale payloads, so a transient timeout does not erase a signal family or pretend the evidence is decision-current.
3. Strategy engine reads only the cache object. It has no fetch/import path to collectors.
   A strategy is a named, falsifiable decision framework: it defines the setup, eligible universe, required cache evidence legs, combination logic, thesis horizon, payoff shape, kill conditions, output posture, and disproof path. A source, indicator, model score, risk gate, or UI row is not a strategy by itself.
4. Fraud gates run before strategies:
   - honeypot or scam flags
   - mintable or freezable contracts
   - extreme holder concentration
   - no real liquidity
   - FDV/market-cap inflation
   - unlock overhang
   - pump language and plagiarism
   - stale or missing critical sources
5. Strategy outputs include:
   - score
   - confidence
   - mode (`BLOCKED`, `UNSCORED`, `FIRING`, `WATCH`, `QUIET`)
   - evidence
   - blockers
   - missing inputs
   - kill conditions

The motto is encoded as a product rule: aggressive setups are allowed only after dumb-loss gates pass. A candidate can score high and still be blocked.

Keyed collectors are opt-in. Missing keys, monthly quota exhaustion, auth/key failure, rate limit, retired endpoint, timeout, schema drift, and empty source are retained as separate source states. Secret values may be read at runtime to call an API, but they must never be written to cache, API responses, logs, or UI output.
