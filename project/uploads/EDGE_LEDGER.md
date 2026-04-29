# Edge Ledger

This product should only claim edge when the evidence is stronger than commodity market noise.

## Implemented Live Public Sources

- Market and coverage: CoinGecko markets.
- CEX and derivatives: Binance spot, Binance funding, Binance Futures crowding history, Bybit linear tickers, Bybit derivatives crowding history, Hyperliquid meta.
- Listing path: Bybit announcements, Binance Alpha token list, Binance Alpha exchange info, KuCoin announcements, MEXC spot symbols, Gate spot pairs.
- Regional lead flow: Upbit markets, Bithumb KRW tickers.
- DEX discovery and chain heat: DexScreener token profiles/boosts/pairs/paid orders, GeckoTerminal new and trending pools, DeFiLlama DEX chain volumes.
- Fundamentals: DeFiLlama protocols.
- Regime: Alternative.me Fear and Greed.
- Fraud defense: Honeypot.is and GoPlus token security.

## Implemented Explicit-Keyed Sources

- Market/context support: CoinMarketCap, CryptoCompare, NewsData, FRED.
- EVM proof: Etherscan V2 contract/source/proxy proof plus contract creator, creation transaction hash, and bounded deployer first-funding context for DEX candidates.
- Solana proof: Helius DAS `getAsset`, BirdEye Solana overview/security, Bitquery Solana DEX flow.
- BSC launchpad flow: Bitquery BSC Launchpad origin and Pancake migration proof, explicit keyed and bounded.
- Derivatives history: Coinalyze OI history, funding history, liquidation history, and long/short ratio; bounded to a tiny candidate set and explicit keyed only.
- Supply reflexivity: Tokenomist token list and unlock events.

Latest bounded keyed probe status:

- Active: CoinMarketCap, CryptoCompare, NewsData, FRED, Etherscan V2, Helius.
- Reachable but quota/monthly blocked: BirdEye, Bitquery Solana DEX flow, and Bitquery BSC Launchpad. The BSC launchpad query uses the same Bitquery key/quota family and the latest no-write probe classified it as HTTP 402 quota/monthly blocked.
- Key/auth required: Coinalyze currently returns HTTP 401 with the discovered key; Tokenomist has no discovered key.
- Registered candidates only, not scoring: LunarCrush, Santiment, Dune, GitHub, Moralis.

## Current Hard Rules

1. Strategies read cache only.
2. Source failures are classified and retained.
3. Keyed/quota-bearing sources require explicit runs.
4. A noisy source may support a combination, but it cannot create a solo alpha thesis.
5. Hard-gate sources can block or downsize; they cannot create a buy thesis.
6. A candidate can rank highly and still be labelled `too_generic_or_underproven`.

## What Is Actually Unique Here

The edge is not access to any single API. The edge is the enforced combination:

- DEX-native early discovery from two independent DEX surfaces.
- Paid-attention follow-through that treats boosts/orders as useful only after liquidity, volume authenticity, and token safety confirm.
- Protected liquidity spring that attacks small-cap liquidity/volume compression only when FDV/liquidity, churn, late-crowd attention, and security proof pass first-principles checks.
- Opportunity-cost aggression: a fast, high-convexity small-cap with clean hard gates can enter starter attack even while risk proof is incomplete, but it is risk-unit capped and cannot become hard/max assault until protection proof arrives.
- Tier-2 to Alpha listing-path reconstruction across Binance Alpha, MEXC, Gate, KuCoin/Bybit announcements, and tier-1 absence.
- Regional demand as a supporting family through Upbit/Bithumb, not a latency-arbitrage claim.
- Fraud and contract-defense probes attached before small-cap enthusiasm is trusted.
- Deployer-origin context attached to EVM candidates so a launch can be judged by provenance, not only by price, volume, and marketing.
- Chain offence routing separates where to hunt (`ATTACK`/`HUNT`/`WATCH`/`RESEARCH_ONLY`) from whether any token is safe to attack.
- BSC/Base/Solana launchpad-migration lanes combine origin surface, DEX migration, liquidity durability, and contract/authority/holder proof. BSC launchpad origin and Pancake migration can now be direct Bitquery evidence when quota permits, not only inferred text.
- Hyperliquid/perp reflexivity can attack structural crowding when funding, true OI change or snapshot OI pressure, public long-short/taker pressure, liquidation skew if available, and source trust agree. Current Hyperliquid public proof is snapshot-only; Binance Futures and Bybit now add public derivatives history, while Coinalyze remains the keyed path for liquidation history once its key is valid.
- Solana-specific metadata/authority proof attached to bounded small-cap candidates through Helius, with BirdEye/Bitquery preserved for quota recovery.
- Listing/announcement path separated from generic exchange promotions.
- Historical-event tests covering SOL-style asymmetric fundamentals, LUNA-style yield collapse, honeypot pumps, listing sequence, pressure squeeze, microcap discovery, protected liquidity spring, post-alpha surge, BSC launchpad graduation, BSC honeypot/tax failure, Base social-token run/rug, Solana graduation/bundled failure, Hyperliquid crowding, and unlock supply traps.
- A proof verdict that can say the idea is not unique enough yet.
- A proof-gap attack state that says the opposite failure also matters: missing a 100% move can be worse than accepting a small, capped false positive.
- An asymmetry coverage map that scores the user's signal families as active, partial, blocked, or gap so the product cannot quietly confuse research ambition with implemented edge.

## Current Limitations

- Solana small caps now have bounded Helius proof, but BirdEye holder/security and Bitquery DEX-flow proof are currently quota blocked; maximum aggression should still require those or equivalent proof before sizing beyond scout/starter modes.
- GoPlus/Honeypot hard gates are currently strongest on EVM candidates.
- Announcement/listing sources are useful but not sufficient for tier-1 prediction by themselves.
- GeckoTerminal and DexScreener can surface offensive/noisy speculative assets; fraud and proof gates must keep them from becoming fake conviction.
- Binance Alpha public web endpoints are valuable but schema-drift prone; they are not treated as Binance Spot listings.
- Tokenomist unlock offence/defence is wired but missing a key; no unlock source should be inferred until it produces cache evidence.
- LunarCrush, Santiment, Dune, GitHub, and Moralis are registered as future enrichers, but they are not scoring until retrievable collectors write typed cache evidence.
- This is not a guarantee of profit. It is an integrity architecture for calculated guesses under uncertainty.
