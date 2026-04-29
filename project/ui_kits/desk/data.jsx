// Shared mock data for the desk UI kit. Lifted from _research/shared.jsx
// and d6-anthropic.jsx. NOT real prices — for visual fidelity only.

const TAPE = [
  { k: "Regime",    v: "Risk-on",     s: "late-cycle · F&G 62" },
  { k: "BTC.D",     v: "53.4%",       s: "−0.8 / 24h" },
  { k: "ETH/BTC",   v: "0.0541",      s: "+1.2 / 24h" },
  { k: "Total3",    v: "$684B",       s: "+2.8 / 24h" },
  { k: "SOL DEX",   v: "+18% w/w",    s: "lead chain" },
  { k: "Kimchi",    v: "+0.09%",      s: "Upbit early" },
  { k: "Funding μ", v: "0.041%",      s: "neutral, stale" },
  { k: "Dark",      v: "L19 · L21q",  s: "BSC · BirdEye", dark: true },
];

// Slate — ranked dossier entries shown on Front Page
const SLATE = [
  { sym:"PNDLE", lane:"L6 · Protected Liq Spring", chain:"BASE", price:0.0341,
    why:"Aerodrome v3 protected-LP holders +6.4% w/w. DeFiLlama confirms.",
    posture:"HARD ATTACK", score:0.78,
    trend:[0.0322,0.0319,0.0327,0.0331,0.0328,0.0334,0.0339,0.0341],
    reads: {
      plain: "Protected liquidity is being paid for again. Holders are staying. Crowd hasn't priced it.",
      math:  "Protected-LP TVL +6.4% w/w · holders/day +5.1% w/w · price/TVL ratio at 30d low.",
      proof: "DefiLlama witness live (0.91). GoPlus pass. Honeypot.is pass. Aerodrome contract verified.",
      risk:  "Stop honest at 0.0298 (−12.6%). Lane cap 1.5R; one entry at 0.85R already deployed.",
      missing:"BirdEye holder distribution quota-blocked since 05:18 UTC. Cannot confirm whales.",
    },
    witnesses: [
      { n:"DefiLlama", state:"live", conf:0.91, role:"chain volumes" },
      { n:"GoPlus", state:"live", conf:0.98, role:"EVM hard gate" },
      { n:"Honeypot.is", state:"live", conf:0.96, role:"sell-test" },
      { n:"BirdEye", state:"quota", conf:0.0, role:"holder dist" },
    ]
  },
  { sym:"MNDR", lane:"L8 · Tier-1 Pre-Alpha", chain:"ETH", price:2.41,
    why:"Tier-1 ladder climb intact, no Korean lead yet. Coverage asleep.",
    posture:"ATTACK", score:0.71,
    trend:[2.27,2.31,2.34,2.30,2.36,2.39,2.42,2.41],
    reads: {
      plain: "Tier-1 ladder is climbing without coverage catching up.",
      math:  "Binance Alpha rank 4→2 over 14d · Upbit not paired yet · funding neutral.",
      proof: "Upbit live · DefiLlama live · GoPlus pass.",
      risk:  "Stop at 2.18. Trim 0.25R into 2.62, ride remainder.",
      missing:"Korean window confirmation pending — wait for 09:00 UTC tape.",
    },
    witnesses: [
      { n:"Upbit", state:"live", conf:0.87, role:"Korea premium" },
      { n:"DefiLlama", state:"live", conf:0.91, role:"chain volumes" },
      { n:"Binance Alpha", state:"live", conf:0.89, role:"tier-1 ladder" },
    ]
  },
  { sym:"HLN", lane:"L4 · Attention Lag", chain:"SOL", price:0.0440,
    why:"CT lag persists, Korean window opens 09:00 UTC.",
    posture:"STARTER", score:0.58,
    trend:[0.0412,0.0418,0.0424,0.0431,0.0429,0.0436,0.0442,0.0440],
    reads: {
      plain: "Volume picking up before social attention does. Korean window in 2h.",
      math:  "DEX vol +110% / 24h · CT mentions +14% / 24h (lag) · holders +8% / 24h.",
      proof: "DexScreener live · Helius live · MexcKR live.",
      risk:  "Stop at 0.0382. Scale to 0.5R if HLN/USDC depth >$400k holds.",
      missing:"Tier-1 listing not confirmed; lane is starter only.",
    },
    witnesses: [
      { n:"DexScreener", state:"live", conf:0.88, role:"DEX activity" },
      { n:"Helius", state:"live", conf:0.92, role:"mint authority" },
      { n:"Coinalyze", state:"auth-failed", conf:0.0, role:"liq history" },
    ]
  },
  { sym:"AVRO", lane:"L11 · Crowded Fade", chain:"ETH", price:14.20,
    why:"Coinalyze auth-failed on liq history. Combo capped at 64.",
    posture:"WATCH", score:0.42,
    trend:[13.4,13.7,14.0,14.2,14.4,14.3,14.2,14.2],
    reads: {
      plain: "Looks crowded. Funding flat. We can't confirm liq cluster.",
      math:  "OI/Mcap at 92nd percentile · funding 0.04% (neutral) · short interest unknown.",
      proof: "Coinalyze auth-failed since 22:11 UTC. Witness dark.",
      risk:  "No entry while witness dark.",
      missing:"Liquidation history. Re-evaluate when Coinalyze restored.",
    },
    witnesses: [
      { n:"Coinalyze", state:"auth-failed", conf:0.0, role:"liq history" },
      { n:"DefiLlama", state:"live", conf:0.91, role:"chain volumes" },
    ]
  },
];

// Anti-slate — what we refused, with reasons. Co-equal to slate.
const ANTI_SLATE = [
  { sym:"BLOOP", why:"Honeypot.is FAIL · sell-side gate. Hard block. Capital not deployed: $1,250." },
  { sym:"SUI",   why:"Crowded; OI/Mcap > 0.95 percentile. Lane 11 capacity exhausted today." },
  { sym:"TIA",   why:"Token unlock 14d. Tokenomist no-key — cannot prove unlock cliff." },
  { sym:"AERO",  why:"Already in book; one lane, one entry. No re-add until conviction renewed." },
];

// The Book — open positions
const BOOK = [
  { sym:"PNDLE",  side:"LONG", size:1.10, entry:0.0322, last:0.0341, pnlR:+0.59, hold:"38h",   venue:"Aerodrome",    stop:0.0298, lane:"L6", trend:[0.0322,0.0319,0.0327,0.0331,0.0328,0.0334,0.0339,0.0341] },
  { sym:"MNDR",   side:"LONG", size:0.80, entry:2.27,   last:2.41,   pnlR:+0.31, hold:"3d 4h", venue:"Binance",      stop:2.18,   lane:"L8", trend:[2.27,2.31,2.34,2.30,2.36,2.39,2.42,2.41] },
  { sym:"HLN",    side:"LONG", size:0.25, entry:0.0412, last:0.0440, pnlR:+0.27, hold:"6h",    venue:"Raydium",      stop:0.0382, lane:"L4", trend:[0.0412,0.0418,0.0424,0.0431,0.0429,0.0436,0.0442,0.0440] },
  { sym:"AERO",   side:"LONG", size:0.50, entry:1.184,  last:1.122,  pnlR:-0.41, hold:"5d 11h",venue:"Coinbase",     stop:1.090,  lane:"L6", trend:[1.184,1.201,1.176,1.158,1.142,1.131,1.118,1.122] },
  { sym:"BNGT",   side:"LONG", size:0.30, entry:0.0084, last:0.0078, pnlR:-0.18, hold:"22h",   venue:"PancakeSwap",  stop:0.0071, lane:"L19",trend:[0.0084,0.0086,0.0083,0.0080,0.0079,0.0077,0.0078,0.0078] },
];

// The Record — closed reasonings, graded
const RECORD = [
  { sym:"VLR",   id:"T-2602", lane:"L11", reason:{lead:"Crowded-long fade.", body:"Coinalyze + funding aligned. T2 hit; coverage caught up exactly as expected."}, pnlR:+2.10, infoR:+2.10, doctrine:"held",     dumb:false },
  { sym:"WIRE",  id:"T-2606", lane:"L8",  reason:{lead:"Tier-1 ladder climb confirmed.", body:"Trimmed 100% on T1 — coverage caught up; stayed within doctrine cap."}, pnlR:+1.42, infoR:+1.42, doctrine:"held",     dumb:false },
  { sym:"DRIFT", id:"T-2604", lane:"L4",  reason:{lead:"Smart loss.", body:"CT pump faded before Korean session. Witnesses live, sized correct, stop honest. Bought information."}, pnlR:-0.85, infoR:+0.10, doctrine:"held",     dumb:false },
  { sym:"SUI",   id:"T-2598", lane:"L8",  reason:{lead:"Dumb loss.", body:"Sized past lane cap. Stop moved against us at +0.3R drawdown. Held past killswitch. Paid and got nothing."}, pnlR:-1.40, infoR:-1.40, doctrine:"violated", dumb:true },
];

// 7-day discipline summary for the Discipline Line
const DISCIPLINE_DAYS = [
  { d:"22", smart:5, dumb:1 },
  { d:"23", smart:6, dumb:0 },
  { d:"24", smart:4, dumb:1 },
  { d:"25", smart:7, dumb:0 },
  { d:"26", smart:3, dumb:0 },
  { d:"27", smart:7, dumb:0 },
  { d:"28", smart:6, dumb:1, today:true },
];

// Order ticket builder — same logic as d6-anthropic
function buildTicket(c) {
  const equity = 250000;
  const rDollar = equity * 0.005;
  const sizeMap = { "HARD ATTACK":1.5, "ATTACK":1.0, "STARTER":0.5, "PROOF CHASE":0.25, "WATCH":0, "BLOCKED":0, "QUIET":0 };
  const r = sizeMap[c.posture] ?? 0;
  const stopPct = c.posture === "HARD ATTACK" ? 0.88 : c.posture === "ATTACK" ? 0.91 : 0.93;
  const t1Pct  = c.posture === "HARD ATTACK" ? 1.20 : 1.15;
  const t2Pct  = c.posture === "HARD ATTACK" ? 1.55 : 1.35;
  const stop = +(c.price * stopPct).toFixed(c.price < 1 ? 4 : 2);
  const t1   = +(c.price * t1Pct).toFixed(c.price < 1 ? 4 : 2);
  const t2   = +(c.price * t2Pct).toFixed(c.price < 1 ? 4 : 2);
  const usd  = +(rDollar * r).toFixed(0);
  const qty  = +(usd / c.price).toFixed(c.price < 1 ? 0 : 2);
  const dist = +(((c.price - stop) / c.price) * 100).toFixed(1);
  const venue = c.chain === "SOL" ? "Raydium + Jupiter route"
              : c.chain === "BASE" ? "Aerodrome v3"
              : c.chain === "ETH" ? "Binance Spot + Uniswap V3"
              : "PancakeSwap v3";
  return { r, usd, qty, stop, t1, t2, dist, venue };
}

Object.assign(window, { TAPE, SLATE, ANTI_SLATE, BOOK, RECORD, DISCIPLINE_DAYS, buildTicket });
