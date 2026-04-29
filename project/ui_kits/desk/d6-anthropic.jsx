// D6 — Anthropic-grade Decision Desk.
// Reasoning is the product. Witnesses are named. Missing proof is permanent.
// Execution layer wired in: every dossier carries an order ticket, every front
// page line carries the live posture of capital. Information is the currency.

// ── TAPE — compressed to 8 cells, two tiers, no wrap.
// Doctrine II: density is admission. Tape = orientation, must breathe.
const D6_TAPE = [
  { k: "REGIME",    v: "Risk-on",       sub: "late-cycle · F&G 62" },
  { k: "BTC.D",     v: "53.4%",         sub: "−0.8 / 24h" },
  { k: "ETH/BTC",   v: "0.0541",        sub: "+1.2 / 24h" },
  { k: "TOTAL3",    v: "$684B",         sub: "+2.8 / 24h" },
  { k: "SOL DEX",   v: "+18% w/w",      sub: "lead chain" },
  { k: "KIMCHI",    v: "+0.09%",        sub: "Upbit early" },
  { k: "FUNDING μ", v: "0.041%",        sub: "neutral, stale" },
  { k: "DARK",      v: "L19 · L21q",    sub: "BSC · BirdEye" },
];

const D6_LANES = [
  { id:"pls",  lane:6,  name:"Protected Liq Spring",   budget:1.5, used:0.85, names:2, pnl:+0.42, status:"FIRING" },
  { id:"tpa",  lane:8,  name:"Tier-1 Pre-Alpha",        budget:1.0, used:0.50, names:1, pnl:+0.18, status:"FIRING" },
  { id:"sg",   lane:21, name:"Solana Graduation",       budget:1.0, used:0.25, names:1, pnl:-0.04, status:"STARTER" },
  { id:"fcd",  lane:13, name:"Funding Dislocation",     budget:0.8, used:0.20, names:1, pnl:+0.06, status:"HALF" },
  { id:"alb",  lane:4,  name:"Attention Lag Breakout",  budget:1.0, used:0.30, names:2, pnl:+0.11, status:"FIRING" },
  { id:"bsg",  lane:19, name:"BSC Graduation",          budget:0.8, used:0.00, names:0, pnl: 0.00, status:"DARK" },
];

const D6_BOOK = [
  { sym:"PNDLE",  side:"LONG",  size:1.10, entry:0.0322, last:0.0341, pnlR:+0.59, hold:"38h",   venue:"Aerodrome",     stop:0.0298, t1:0.0408, t2:0.0540,
    qty:1146790, usdSize:36925, slipBps:34, feesUsd:118, lane:"L6", laneName:"Protected Liq Spring",
    trend:[0.0322,0.0319,0.0327,0.0331,0.0328,0.0334,0.0339,0.0341],
    laneVerdict:"Press. Aerodrome v3 protected-LP holders +6.4% w/w. Thesis confirms.",
    laneAction:"PRESS · add 0.5R on retest of 0.0331 with witness intact",
    laneTone:"for" },
  { sym:"MNDR",   side:"LONG",  size:0.80, entry:2.27,   last:2.41,   pnlR:+0.31, hold:"3d 4h", venue:"Binance Spot",  stop:2.18,   t1:2.62,    t2:2.95,
    qty:14185, usdSize:32200, slipBps:8, feesUsd:84, lane:"L8", laneName:"Tier-1 Pre-Alpha",
    trend:[2.27,2.31,2.34,2.30,2.36,2.39,2.42,2.41],
    laneVerdict:"Hold. Tier-1 ladder climb intact, no Korean lead yet. Coverage still asleep.",
    laneAction:"HOLD · trim 0.25R into 2.62, ride remainder to T2",
    laneTone:"for" },
  { sym:"HLN",    side:"LONG",  size:0.25, entry:0.0412, last:0.0440, pnlR:+0.27, hold:"6h",    venue:"Raydium",       stop:0.0382, t1:0.0510, t2:0.0620,
    qty:227272, usdSize:9362, slipBps:62, feesUsd:48, lane:"L4", laneName:"Attention Lag Breakout",
    trend:[0.0412,0.0418,0.0424,0.0431,0.0429,0.0436,0.0442,0.0440],
    laneVerdict:"Press into volume. CT lag persists, Korean window opens 09:00 UTC.",
    laneAction:"PRESS · scale to 0.5R if HLN/USDC depth > $400k holds",
    laneTone:"for" },
  { sym:"AERO",   side:"LONG",  size:0.50, entry:1.184,  last:1.122,  pnlR:-0.41, hold:"5d 11h",venue:"Coinbase",      stop:1.090,  t1:1.350,   t2:1.480,
    qty:16892, usdSize:20000, slipBps:4, feesUsd:62, lane:"L6", laneName:"Protected Liq Spring",
    trend:[1.184,1.201,1.176,1.158,1.142,1.131,1.118,1.122],
    laneVerdict:"Underwater but witness intact. DeFiLlama says protected-LP TVL +4.2% w/w.",
    laneAction:"HOLD · stop honest at 1.090. Do not average down — that's a different trade.",
    laneTone:"hold" },
  { sym:"BNGT",   side:"LONG",  size:0.30, entry:0.0084, last:0.0078, pnlR:-0.18, hold:"22h",   venue:"PancakeSwap",   stop:0.0071, t1:0.0102,  t2:0.0124,
    qty:1428571, usdSize:11142, slipBps:118, feesUsd:64, lane:"L19",laneName:"BSC Graduation",
    trend:[0.0084,0.0086,0.0083,0.0080,0.0079,0.0077,0.0078,0.0078],
    laneVerdict:"Lane went DARK — Bitquery quota since 04:52. Cannot prove origin. Exit on lift.",
    laneAction:"REDUCE · sell 50% on next bounce to 0.0082, full exit if quota not back by 18:00 UTC",
    laneTone:"against" },
  { sym:"AVRO",   side:"WATCH", size:0.00, entry:null,   last:14.20,  pnlR: 0.00, hold:"—",     venue:"—",             stop:null,   t1:null,    t2:null,
    qty:0, usdSize:0, slipBps:0, feesUsd:0, lane:"L11",laneName:"Crowded-Long Fade (Lane 11)",
    trend:[13.4,13.7,14.0,14.2,14.4,14.3,14.2,14.2],
    laneVerdict:"Combo capped at 64 — Coinalyze auth-failed on liq history. WATCH only.",
    laneAction:"NO ENTRY · re-evaluate when Coinalyze witness restored",
    laneTone:"hold" },
];

// Trade ledger — every fill, with provenance and R-multiple realization.
const D6_TRADES = [
  { id:"T-2611", ts:"28 Apr · 06:42", sym:"HLN",   side:"BUY",  qty:227272, px:0.0412,  fees:48,  slip:62, lane:"L4",  wit:"DexScreener · MexcKR",  rIn:0.25, rOut:null, status:"OPEN",   note:"Starter on volume + Korean window approach" },
  { id:"T-2610", ts:"28 Apr · 04:18", sym:"BNGT",  side:"BUY",  qty:1428571,px:0.0084,  fees:64,  slip:118,lane:"L19", wit:"Bitquery (later quota)",rIn:0.30, rOut:null, status:"OPEN",   note:"Pre-graduation entry; lane went dark 30m later" },
  { id:"T-2609", ts:"27 Apr · 22:55", sym:"PNDLE", side:"BUY",  qty:1146790,px:0.0322,  fees:118, slip:34, lane:"L6",  wit:"DeFiLlama · GoPlus",    rIn:1.10, rOut:null, status:"OPEN",   note:"Thesis trade. Aerodrome protected-LP signature" },
  { id:"T-2608", ts:"27 Apr · 19:10", sym:"MNDR",  side:"BUY",  qty:14185,  px:2.27,    fees:84,  slip:8,  lane:"L8",  wit:"Upbit · DefiLlama",     rIn:0.80, rOut:null, status:"OPEN",   note:"Tier-1 ladder climb confirmed; coverage asleep" },
  { id:"T-2607", ts:"27 Apr · 14:33", sym:"AERO",  side:"BUY",  qty:16892,  px:1.184,   fees:62,  slip:4,  lane:"L6",  wit:"DeFiLlama",             rIn:0.50, rOut:null, status:"OPEN",   note:"Underwater. Stop honest. Not averaged down." },
  { id:"T-2606", ts:"27 Apr · 11:08", sym:"WIRE",  side:"SELL", qty:8400,   px:0.412,   fees:38,  slip:18, lane:"L8",  wit:"Upbit (Korean lead)",   rIn:null, rOut:+1.42,status:"CLOSED", note:"T1 hit. Trimmed 100% — coverage caught up" },
  { id:"T-2605", ts:"26 Apr · 23:51", sym:"WIRE",  side:"BUY",  qty:8400,   px:0.336,   fees:32,  slip:14, lane:"L8",  wit:"Upbit",                  rIn:0.60, rOut:null, status:"REPL.",  note:"Replaced by T-2606 closure" },
  { id:"T-2604", ts:"26 Apr · 18:22", sym:"DRIFT", side:"SELL", qty:42000,  px:0.788,   fees:46,  slip:24, lane:"L4",  wit:"DexScreener",           rIn:null, rOut:-0.85,status:"CLOSED", note:"Stopped. CT pump faded before Korean session" },
  { id:"T-2603", ts:"26 Apr · 13:04", sym:"DRIFT", side:"BUY",  qty:42000,  px:0.821,   fees:48,  slip:22, lane:"L4",  wit:"DexScreener",           rIn:0.40, rOut:null, status:"REPL.",  note:"Replaced by T-2604" },
  { id:"T-2602", ts:"26 Apr · 09:47", sym:"VLR",   side:"SELL", qty:1850,   px:11.84,   fees:62,  slip:11, lane:"L11", wit:"Coinalyze",             rIn:null, rOut:+2.10,status:"CLOSED", note:"Crowded-long fade T2. Best win this week." },
  { id:"T-2601", ts:"25 Apr · 21:18", sym:"VLR",   side:"SHORT",qty:1850,   px:13.20,   fees:74,  slip:14, lane:"L11", wit:"Coinalyze · Funding",   rIn:1.20, rOut:null, status:"REPL.",  note:"Replaced by T-2602" },
  { id:"T-2600", ts:"25 Apr · 16:32", sym:"BLOOP", side:"SKIP", qty:0,      px:null,    fees:0,   slip:0,  lane:"L19", wit:"Honeypot.is FAIL",      rIn:null, rOut:0,    status:"REFUSED",note:"Hard block: contract sell-side gate. Capital not deployed: $1,250" },
];

// Ticket calc — every dossier produces a complete, executable order.
function buildTicket(c) {
  const equity = 250000; // doctrine portfolio size
  const rDollar = equity * 0.005; // 50 bps risk per R
  const sizeMap = { "HARD ATTACK":1.5, "ATTACK":1.0, "STARTER":0.5, "PROOF CHASE":0.25, "WATCH":0, "BLOCKED":0, "QUIET":0 };
  const r = sizeMap[c.posture] ?? 0;
  const stop = +(c.price * (c.posture==="HARD ATTACK"?0.88:c.posture==="ATTACK"?0.91:0.93)).toFixed(c.price<1?4:2);
  const t1   = +(c.price * (c.posture==="HARD ATTACK"?1.20:1.15)).toFixed(c.price<1?4:2);
  const t2   = +(c.price * (c.posture==="HARD ATTACK"?1.55:1.35)).toFixed(c.price<1?4:2);
  const usd  = +(rDollar * r).toFixed(0);
  const qty  = +(usd / c.price).toFixed(c.price<1?0:2);
  const dist = +((c.price - stop) / c.price * 100).toFixed(2);
  const venue = c.chain==="SOL"?"Raydium + Jupiter route":c.chain==="BASE"?"Aerodrome v3":c.chain==="ETH"?"Binance Spot + Uniswap V3":c.chain==="ARB"?"Camelot v3":"PancakeSwap v3";
  return { r, rDollar, usd, qty, stop, t1, t2, dist, venue };
}

const D6 = () => {
  const [view, setView] = React.useState("front"); // front | dossier | beats | book | terminal | map | exec | diag
  const [sub, setSub] = React.useState("state"); // sub-tab within current view

  // ── Tweaks · expressive controls that reshape the FEEL of the paper, not
  //    single-property pixel pushing. Every tweak is a doctrine choice:
  //    edition  → operator's mood / paper temperature / glyph rule
  //    typeVoice → the paper's editorial personality (broadsheet vs wire vs archive)
  //    density  → posture-as-spacing (calm = STARTER air · tight = EDGE focus · combat = ATTACK)
  const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
    "edition": "morning",
    "typeVoice": "broadsheet",
    "density": "calm"
  }/*EDITMODE-END*/;
  const [tweaks, setTweak] = (window.useTweaks || ((d)=>[d,()=>{}]))(TWEAK_DEFAULTS);
  const [sel, setSel] = React.useState(0);
  const [hoverWit, setHoverWit] = React.useState(null);

  // Sub-tab map per section. Each tuple: [key, label]. Default sub for each section is the first.
  const SUBTABS = {
    front:    [["state","The State"],["macro","Macro Brief"],["decision","The Decision"],["slate","Slate"],["antislate","Anti-Slate"]],
    book:     [["holdings","Holdings"],["live","Book"]],
    terminal: [["map","War Room"],["universe","Terminal"]],
    diag:     [["witpnl","Witness P&L"],["plumbing","Runtime"],["audit","Audit Log"]],
    dossier:  [],
  };

  // ─────────────────────────────────────────────────────────────────────────────
  // DEFINITIONS DRAWER — every key term on the surface opens a layered explainer.
  // Doctrine: "any decision made without full context is the wrong decision."
  // Rule of thumb: a stranger with three minutes should be able to drill from the
  // masthead into any state word and walk away knowing the criteria, the
  // alternatives, the math, and what the desk does next.
  // ─────────────────────────────────────────────────────────────────────────────
  const DEFS = {
    posture: {
      kicker: "POSTURE · the four lights · cell 1 of 4",
      title: "STARTER",
      lede: "Sized entries on conviction names. The press tier opens only after two tagged confirms close green.",
      what: "Posture is the desk's default size today. It answers: when a name fires, how big is the first clip? STARTER means we open at 0.5R per name — half a normal trade — and earn the right to add by closing two confirmation prints in the green.",
      criteria: [
        ["Source confidence", "≥ 0.75 (today: 0.81)"],
        ["Open lanes", "≥ 4 of 6 (today: 4 of 6)"],
        ["Doctrine pressure", "< 0.65 (today: 0.42)"],
        ["Hard refusals", "0 in the prior 24h (today: 3 logged, 0 violated)"]
      ],
      ladder: [
        ["HARD ATTACK", "1.5R — full conviction · two witnesses live · regime confirms"],
        ["ATTACK",      "1.0R — clean print · regime aligned"],
        ["STARTER",     "0.5R — TODAY · half-size, must earn the press"],
        ["PROOF CHASE", "0.25R — paying for information, not return"],
        ["WATCH",       "0.0R — covered, not traded"],
        ["BLOCKED",     "locked — refusal is the trade"],
      ],
      next: "Two green confirms on PNDLE or HLN by 14:00 ET → posture lifts to ATTACK and the press tier opens. A single PCE shock above 2.6% → posture cuts to PROOF CHASE within the hour.",
      doctrine: "We never escalate posture on a name with a missing witness. Size scales with source confidence, not score."
    },
    pressure: {
      kicker: "PRESSURE · the four lights · cell 2 of 4",
      title: "0.42 of 1.00",
      lede: "How much of the doctrine risk budget is currently deployed. 0 = empty book, 1 = capped — no new opens.",
      what: "Pressure is the live ratio of risk in the book to the doctrine cap. It is computed continuously from open positions, not from intentions. The bar moves up as we deploy and down as we close, partial, or stop.",
      criteria: [
        ["Numerator", "2.10R — sum of risk across open positions"],
        ["Denominator", "6.10R — doctrine cap (8 lanes × per-lane budget − concentration penalty)"],
        ["Concentration penalty", "+0.04 — Lane 8 carries > 35% of risk"],
        ["Headroom", "4.00R available before press lock"]
      ],
      ladder: [
        ["0.00 — 0.40", "GREEN — open freely, posture rules govern"],
        ["0.40 — 0.65", "AMBER — TODAY (0.42) · open with care, watch concentration"],
        ["0.65 — 0.80", "STOP-OPENING — no new entries, manage existing book"],
        ["0.80 — 1.00", "PRESS-LOCK — close or trim only · violations require override"],
        ["≥ 1.00",      "BREACH — kill switch · manual reconciliation"],
      ],
      next: "If PNDLE adds the press clip (+1.0R), pressure climbs to 0.58 — still inside AMBER. If we also fire HLN starter, pressure crosses 0.65 and the desk auto-flips to STOP-OPENING.",
      doctrine: "Pressure is the only number that can override posture. A green light at the lane level does not survive a red light at the book level."
    },
    regime: {
      kicker: "REGIME · the four lights · cell 3 of 4",
      title: "RISK-ON",
      lede: "Late-cycle risk-on. F&G 62 · BTC.D 53.4% drifting down · ETH/BTC 0.0541 reclaim · SOL DEX leading at +18% w/w.",
      what: "Regime is the macro tape compressed to one word. It is a vote across six witnesses — funding, OI, BTC.D, ETH/BTC, total3, and the DEX leadership tape — none of which alone can flip it.",
      criteria: [
        ["BTC.D", "53.4% · −0.8/24h · drifting down → alts permitted"],
        ["ETH/BTC", "0.0541 · +1.2/24h · reclaim above 0.053"],
        ["Total3", "$684B · +2.8/24h · alt cap expanding"],
        ["SOL DEX", "+18% w/w · L1 leadership confirmed"],
        ["Funding", "neutral · spot leading perp · no euphoria"],
        ["Counter-tell", "kimchi only +0.09% · the crowd is not yet here"],
      ],
      ladder: [
        ["RISK-OFF",  "BTC.D rising · funding negative · alts capped at WATCH"],
        ["NEUTRAL",   "no clear leader · everything sized at half"],
        ["RISK-ON",   "TODAY · L1 leader confirmed · alts permitted at full posture"],
        ["EUPHORIC",  "kimchi > 1% · funding > 0.05% · we trim, not add"],
      ],
      next: "PCE > 2.6% prints → expect immediate −2% beta drawdown across alts; regime cuts to NEUTRAL within 30m. BTC.D reclaims 54.5% → regime flips RISK-OFF and all alt positions cut to STARTER ceiling.",
      doctrine: "Regime can never lift a name above its own posture, but it can crush every name to WATCH in a single print."
    },
    discipline: {
      kicker: "DISCIPLINE · the four lights · cell 4 of 4",
      title: "NOMINAL",
      lede: "Plan adherence 94% · 3 refusals logged today · slippage 11bp vs 14bp budget. One late entry on AERO flagged.",
      what: "Discipline is the desk's grade against its own plan, not against the market. It measures refusals honored, stops respected, sizing math obeyed. P&L is downstream of this number.",
      criteria: [
        ["Adherence (7d)", "94% — 28 smart vs 2 dumb decisions"],
        ["Refusals today", "3 — BLOOP (honeypot), AVRO (stale auth), SUI/ENA/TIA (crowded)"],
        ["Slippage", "11 bp realized vs 14 bp budget"],
        ["Hard-gate overrides", "0 today · 0 this week"],
        ["Late entry flag", "1 — AERO at 06:18, +12 min past gate"],
      ],
      ladder: [
        ["NOMINAL",   "TODAY · adherence ≥ 88% · zero overrides · refusals honored"],
        ["WATCHED",   "adherence 80–88% · one override or two late entries · review at 17:00"],
        ["SLIPPING",  "adherence < 80% · any hard-gate override · day's posture cuts to STARTER ceiling"],
        ["HALTED",    "two overrides or kill-switch trip · book frozen until manual review"],
      ],
      next: "If adherence drops below 88% today, the desk auto-cuts posture ceiling to STARTER for tomorrow regardless of regime. A single hard-gate override flips discipline to SLIPPING immediately.",
      doctrine: "Discipline is the headline number, not P&L. Doctrine VI: a profitable but doctrine-violated trade is a warning, paid back at full cost eventually."
    },
  };
  const openDef = (k) => { setProv(null); setDefs(k); };

  // Switch view + reset sub-tab to that section's first
  const goView = (v) => {
    setView(v);
    const first = SUBTABS[v] && SUBTABS[v][0] ? SUBTABS[v][0][0] : null;
    if (first) setSub(first);
    // Scroll to top so the user lands on the new section flag, not mid-scroll on
    // the previous page's tail.
    try { window.scrollTo({ top: 0, behavior: "instant" }); } catch(e) { window.scrollTo(0,0); }
  };
  const [prov, setProv] = React.useState(null); // { id } — opens Provenance Drawer
  const [defs, setDefs] = React.useState(null); // string key — opens Definition Drawer (vocabulary, layered explanation)
  const [theme, setTheme] = React.useState(() => {
    try { return localStorage.getItem("d6-theme") || "light"; } catch(e) { return "light"; }
  });

  React.useEffect(() => {
    try { localStorage.setItem("d6-theme", theme); } catch(e) {}
  }, [theme]);

  React.useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") { setProv(null); setDefs(null); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Scroll-spy: when the user scrolls within front-page or diag, set the active sub-tab
  // based on which anchor section is most visible. The SectionFlag's sub-tab strip
  // re-renders to reflect this.
  React.useEffect(() => {
    const ids = view === "front"
      ? ["sub-state","sub-macro","sub-decision","sub-slate","sub-antislate"]
      : view === "diag"
      ? ["sub-witpnl","sub-audit","sub-plumbing"]
      : null;
    if (!ids) return;
    const els = ids.map(id => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;
    const obs = new IntersectionObserver((entries) => {
      // Pick the entry closest to the top of the viewport that is intersecting.
      const visible = entries.filter(e => e.isIntersecting);
      if (!visible.length) return;
      visible.sort((a,b) => Math.abs(a.boundingClientRect.top - 120) - Math.abs(b.boundingClientRect.top - 120));
      const id = visible[0].target.id;
      const key = id.replace(/^sub-/,"");
      setSub(prev => prev === key ? prev : key);
    }, { rootMargin: "-100px 0px -40% 0px", threshold: [0, 0.25, 0.5, 0.75] });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [view]);

  const c = COINS[sel];
  const fmt = (n,d=2) => typeof n==="number"?(n>=1000?n.toFixed(0):n.toFixed(d)):n;
  const pct = n => (n>=0?"+":"") + n.toFixed(1) + "%";

  const witnesses = {
    "GoPlus": { state:"live", conf:0.98, last:"06:41 UTC", role:"EVM hard gate" },
    "Honeypot.is": { state:"live", conf:0.96, last:"06:41 UTC", role:"Sell-test" },
    "Etherscan": { state:"keyed-active", conf:0.94, last:"06:42 UTC", role:"Source/proxy/deployer" },
    "Helius": { state:"keyed-active", conf:0.92, last:"06:42 UTC", role:"Mint/freeze authority" },
    "DexScreener": { state:"live", conf:0.88, last:"06:42 UTC", role:"DEX activity" },
    "DeFiLlama": { state:"live", conf:0.91, last:"06:30 UTC", role:"Chain volumes" },
    "Binance Alpha": { state:"live", conf:0.89, last:"06:42 UTC", role:"Tier-1 ladder" },
    "Upbit": { state:"live", conf:0.87, last:"06:42 UTC", role:"Korea premium" },
    "BirdEye": { state:"quota-blocked", conf:0.00, last:"05:18 UTC", role:"Holder distribution" },
    "Bitquery (BSC)": { state:"quota-blocked", conf:0.00, last:"04:52 UTC", role:"Launchpad origin" },
    "Bitquery (SOL)": { state:"quota-blocked", conf:0.00, last:"05:01 UTC", role:"DEX flow" },
    "Coinalyze": { state:"auth-failed", conf:0.00, last:"22:11 UTC", role:"Liquidation history" },
    "Tokenomist": { state:"no-key", conf:0.00, last:"—", role:"Unlock schedule" },
  };

  const W = ({ name, children }) => (
    <span className="d6-w" onMouseEnter={()=>setHoverWit(name)} onMouseLeave={()=>setHoverWit(null)}>
      {children}<sup>{name}</sup>
    </span>
  );

  // PROVENANCE — every drillable value on the page
  // doctrine: no terminal values. each entry = source, freshness, raw series, the rule that classified it, priors.
  const totalUsed = D6_LANES.reduce((a,l)=>a+l.used,0);
  const totalBudget = D6_LANES.reduce((a,l)=>a+l.budget,0);
  const PROV = {
    "fg":         { label:"Fear & Greed", val:"62 · Greed", source:"Alternative.me", witness:"DeFiLlama", fetched:"06:32 UTC", series:[41,44,47,50,52,54,56,58,60,62], rule:"Composite of volatility, momentum, social, dominance, surveys; >55 = greed.", prior:"Last 30 days where F&G crossed 60 from below: 11 instances, alts +4.8% over next 5d (median).", delta:"+8 / 7d" },
    "btc":        { label:"BTC spot",      val:"$94,210",   source:"CoinGecko",      witness:"DeFiLlama", fetched:"06:48 UTC", series:[91200,91900,92500,92800,93100,93400,93600,93800,93950,94210], rule:"Last trade VWAP across CoinGecko-tracked venues, weighted by 24h volume.", prior:"Highest monthly close on record if held above $93k for 2d.", delta:"+1.2% / 24h" },
    "btcd":       { label:"BTC dominance", val:"53.4%",     source:"CoinGecko",      witness:"DeFiLlama", fetched:"06:48 UTC", series:[55.8,55.5,55.1,54.8,54.5,54.2,53.9,53.7,53.5,53.4], rule:"BTC market cap ÷ total crypto market cap.", prior:"Falling BTC.D + rising TOTAL3 = textbook alt-rotation. 7/9 prior crossings of 54 from above led to alt outperformance over 14d.", delta:"−0.8 / 24h" },
    "ethbtc":     { label:"ETH/BTC",       val:"0.0541",    source:"CoinGecko",      witness:"DeFiLlama", fetched:"06:48 UTC", series:[0.0521,0.0524,0.0526,0.0529,0.0531,0.0534,0.0536,0.0538,0.0540,0.0541], rule:"Direct ratio of ETH and BTC last trades.", prior:"ETH/BTC leading higher = ETH-cluster alt season.", delta:"+1.2 / 24h" },
    "total3":     { label:"TOTAL3 mcap",   val:"$684B",     source:"TradingView",    witness:"DeFiLlama", fetched:"06:30 UTC", series:[642,648,654,660,664,668,672,676,680,684], rule:"Total crypto market cap excluding BTC and ETH.", prior:"TOTAL3 above its 30d EMA + BTC.D rolling = the alt-rotation tape we want.", delta:"+2.8 / 24h" },
    "dxy":        { label:"DXY",           val:"104.1",     source:"FRED",           witness:"DeFiLlama", fetched:"06:30 UTC", series:[105.2,105.0,104.8,104.7,104.5,104.4,104.3,104.2,104.15,104.1], rule:"US Dollar Index — DXY currency basket.", prior:"DXY softening below 105 with stable real yields = risk-asset bid setup.", delta:"−0.3 / 24h" },
    "us10y":      { label:"US 10Y yield",  val:"4.18%",     source:"FRED",           witness:"DeFiLlama", fetched:"06:30 UTC", series:[4.10,4.11,4.13,4.13,4.14,4.15,4.16,4.17,4.17,4.18], rule:"On-the-run 10Y constant-maturity yield.", prior:"10Y stable in 4.10–4.20 = real yields contained, doesn't threaten risk.", delta:"+3bp / 24h" },
    "soldex":     { label:"SOL DEX vol",   val:"+18.0% w/w",source:"DeFiLlama",      witness:"DeFiLlama", fetched:"06:30 UTC", series:[100,102,104,106,108,111,114,116,117,118], rule:"Sum of all SOL-chain DEX 24h notional, w/w change vs. trailing 7d avg.", prior:"SOL DEX vol >+15% w/w in 9 of last 18 months = lead-chain regime, lasts 11d (median).", delta:"prev print +11%" },
    "basetvl":    { label:"BASE TVL",      val:"$4.1B",     source:"DeFiLlama",      witness:"DeFiLlama", fetched:"06:30 UTC", series:[3.78,3.83,3.88,3.92,3.96,3.99,4.02,4.05,4.08,4.10], rule:"Sum of TVL across BASE-chain protocols.", prior:"BASE TVL +>4% / 7d = chain earning on apps, not pumps.", delta:"+4.2% / 7d" },
    "ethgas":     { label:"ETH gas μ",     val:"14 gwei",   source:"Etherscan",      witness:"Etherscan", fetched:"06:48 UTC", series:[22,20,19,18,17,16,15,14,14,14], rule:"Median gas price over rolling 60min.", prior:"Gas <20 gwei = mainnet uncongested = late-cycle leverage hasn't returned.", delta:"−5 / 24h" },
    "bscdex":     { label:"BSC DEX vol",   val:"$420M",     source:"DeFiLlama",      witness:"DeFiLlama", fetched:"06:30 UTC", series:[455,452,450,445,440,435,432,428,424,420], rule:"24h DEX notional on BSC.", prior:"BSC DEX <$500M for >5d = launchpad season fading.", delta:"−6% / 24h" },
    "stablesΔ":   { label:"Stables Δ",     val:"+$1.4B",    source:"DeFiLlama",      witness:"DeFiLlama", fetched:"06:30 UTC", series:[0.2,0.3,0.5,0.7,0.9,1.0,1.1,1.2,1.3,1.4], rule:"Net change in USDT+USDC+DAI supply over 7d.", prior:"Stables +>$1B / 7d = real bid arriving, not crowd noise. 14 of 17 priors led to alt outperformance.", delta:"+$220M vs. yest." },
    "etfnet":     { label:"BTC ETF net",   val:"+$184M",    source:"Farside",        witness:"DeFiLlama", fetched:"06:30 UTC", series:[20,45,72,98,121,145,162,170,178,184], rule:"Sum of net flows across all spot BTC ETFs prior business day.", prior:"5/5 days green = institutional accumulation regime.", delta:"streak: 5 days" },
    "funding":    { label:"Funding μ (8h)",val:"0.041%",    source:"Coinalyze",      witness:"Coinalyze", fetched:"22:11 UTC (stale)", series:[0.038,0.040,0.041,0.042,0.041,0.040,0.041,0.041,0.041,0.041], rule:"Mean perp funding rate across top-10 alts, 8h normalized.", prior:"≈0.04% = neutral-positive, not stretched. >0.08% = squeeze setup. NOTE: source auth-failed since 22:11 UTC, value frozen.", delta:"frozen" },
    "oi":         { label:"OI 24h",        val:"$71B",      source:"Coinalyze",      witness:"Coinalyze", fetched:"22:11 UTC (stale)", series:[68,68.5,69,69.4,69.8,70.1,70.4,70.7,70.9,71], rule:"Sum of open interest in BTC/ETH perps, USD-denominated. NOTE: stale.", prior:"OI rising into rising price = supply absorption. OI rising into falling price = trapped longs.", delta:"+2.4% / 24h" },
    "liq24":      { label:"Liq 24h",       val:"$184M",     source:"Coinalyze",      witness:"Coinalyze", fetched:"22:11 UTC (stale)", series:[120,140,150,165,170,175,180,182,184,184], rule:"24h liquidation notional, long+short. NOTE: stale.", prior:"$150–250M = active tape, not panic. >$500M = washout.", delta:"long-skew 71%" },
    "ls":         { label:"Top-trader L/S",val:"1.9",       source:"Binance Hist.",  witness:"Binance Alpha", fetched:"06:42 UTC", series:[1.4,1.5,1.6,1.6,1.7,1.7,1.8,1.8,1.9,1.9], rule:"Position-weighted long/short ratio of top 20% Binance traders.", prior:">2.5 = squeeze setup. 1.9 = elevated, not extreme.", delta:"+0.2 / 7d" },
    "kimchi":     { label:"Kimchi premium",val:"+0.09%",    source:"Upbit + Binance",witness:"Upbit",     fetched:"06:42 UTC", series:[0.02,0.03,0.04,0.05,0.06,0.07,0.07,0.08,0.09,0.09], rule:"Median premium of Upbit BTC vs. Binance BTC (FX-adjusted).", prior:"Korea bid usually leads majors by 6–12h. +9bp historically marks the early-impulse window.", delta:"+6bp / 24h" },
    "social":     { label:"Social heat",   val:"62 / 100",  source:"LunarCrush",     witness:"DexScreener", fetched:"06:30 UTC", series:[48,50,53,55,57,58,60,61,62,62], rule:"Composite of mention-rate and engagement, normalized 0–100.", prior:"60–70 = narrative warm. >85 = euphoric (fade).", delta:"+8 / 7d" },
    "pce":        { label:"PCE print",     val:"14:30 UTC", source:"BLS calendar",   witness:"DeFiLlama", fetched:"posted T-7d", series:null, rule:"US Personal Consumption Expenditures Price Index (Fed's preferred inflation gauge).", prior:"PCE consensus 2.4% YoY. >2.6% historically prints −1.5% to −3% across alt-beta in first hour. ≤2.4% prints +1% to +2% relief.", delta:"consensus 2.4%" },
    "fomc":       { label:"FOMC speakers", val:"16:00 UTC", source:"Fed calendar",   witness:"DeFiLlama", fetched:"posted T-3d", series:null, rule:"Williams (NY Fed, voter), Bostic (Atlanta, non-voter). Williams = curve-relevant.", prior:"Williams remarks have moved 2Y >5bp on 7 of last 12 occasions." },
    "solunlock":  { label:"SOL unlock",    val:"22:00 UTC", source:"Token Unlocks",  witness:"Tokenomist", fetched:"witness no-key (manual entry)", series:null, rule:"3.2M SOL unlocking — staking rewards & ecosystem allocation. ~$640M notional.", prior:"Median unlock day: SOL prints −1.2% to flat in 24h around event. NOTE: Tokenomist witness has no API key — verify manually.", delta:"3.2M SOL" },
    "bquota":     { label:"Bitquery reset",val:"00:00 UTC", source:"internal counter",witness:"Bitquery (BSC)", fetched:"live", series:null, rule:"Daily quota window resets — Lane 19 (BSC) re-arms.", prior:"Last 5 quota cycles: average 3.2 BSC graduation candidates surfaced per cycle." },
    // hero / orientation
    "deployedR":  { label:"Capital deployed", val:`${totalUsed.toFixed(2)}R / ${totalBudget.toFixed(2)}R`, source:"Risk Ledger", witness:"DeFiLlama", fetched:"live", series:null, rule:"Sum of open-position R-size across the book ÷ doctrine cap of 6.1R.", prior:"≥80% deployed + new high-conf signal = consider rotation, not addition." },
    "compConf":   { label:"Composite source confidence", val:"0.81", source:"internal", witness:"DeFiLlama", fetched:"live", series:[0.92,0.91,0.90,0.88,0.86,0.84,0.83,0.82,0.81,0.81], rule:"Weighted mean of all witness confidences, weighted by role criticality. Sizes scale with √conf.", prior:"<0.65 → halt new entries (killswitch)." },
    "regimeTag":  { label:"Regime tag", val:"Risk-on · late-cycle", source:"internal classifier", witness:"DeFiLlama", fetched:"06:32 UTC", series:null, rule:"Classifier: F&G ∈ [55,75] AND BTC.D falling AND TOTAL3 above 30d EMA → 'risk-on, late-cycle'. F&G > 80 → 'euphoric'. F&G < 25 → 'capitulation'.", prior:"Last 4 'risk-on, late-cycle' regimes lasted median 17d, ended on either CPI/PCE shock or BTC.D reversal above 55." },
  };

  const P = ({ id, children, sub, dn }) => {
    const isOpen = prov === id;
    return (
      <button
        type="button"
        className={"d6-p " + (isOpen?"on ":"") + (dn?"dn":"")}
        onClick={(e)=>{ e.stopPropagation(); setProv(isOpen ? null : id); }}
        title="Inspect provenance"
      >
        {children}
        {sub && <i className="d6-p-sub">{sub}</i>}
      </button>
    );
  };

  const ticket = buildTicket(c);
  const dayPnl = D6_BOOK.reduce((a,p)=>a+p.pnlR,0);

  // Section flag — the colored band + sub-tab strip that appears under the masthead
  // for each section. This is what gives Front Page / Book / Appendix / War Room
  // their distinct identities. Each section has its own accent color (set in CSS).
  // scrollMode: when true, sub-tabs scroll to anchors (id="sub-XXX"); when false,
  // they switch the `sub` state and gate content.
  const SectionFlag = ({sectionKey, title, dateline, kicker, scrollMode}) => {
    const tabs = SUBTABS[sectionKey] || [];
    const onTab = (k) => {
      // Cross-section sub-tabs: Appendix → Beats hops to the Beats view
      if (sectionKey === "terminal" && k === "beats") {
        goView("beats");
        return;
      }
      if (scrollMode) {
        const el = document.getElementById("sub-"+k);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 96; // header offset
          window.scrollTo({top, behavior:"smooth"});
        }
      }
      setSub(k);
    };
    return (
      <div className={"d6-sflag sf-"+sectionKey}>
        <div className="d6-sflag-band">
          <div className="d6-sflag-l">
            <span className="d6-sflag-kicker">{kicker || "SECTION"}</span>
            <h2 className="d6-sflag-title">{title}</h2>
          </div>
          <div className="d6-sflag-r">
            <span className="d6-sflag-dateline">{dateline || "Wed · Apr 28 · 14:32 ET"}</span>
          </div>
        </div>
        {tabs.length > 0 && (
        <nav className="d6-subnav">
          {tabs.map(([k,l],i)=>(
            <React.Fragment key={k}>
              {i>0 && <span className="d6-subnav-sep">·</span>}
              <button className={"d6-subnav-i "+(sub===k?"on":"")} onClick={()=>onTab(k)}>{l}</button>
            </React.Fragment>
          ))}
        </nav>
        )}
      </div>
    );
  };

  return (
    <div className={"d6 sec-"+view+" ed-"+tweaks.edition+" vox-"+tweaks.typeVoice+" den-"+tweaks.density+" " + (theme === "dark" ? "dark" : "")}>
      {/* MASTHEAD — flag + four lights of state */}
      <header className="d6-mast">
        <div className="d6-mast-l">
          <span className="d6-vol">Vol. III · No. 118</span>
          <span className="d6-edition">Morning Edition · 7 a.m. UTC</span>
          <span className="d6-edition">Composite source conf · 0.81</span>
        </div>
        <div className="d6-mast-c">
          <h1 className="d6-flag">Assymetry</h1>
          <p className="d6-doctrine">“We are willing to lose money smart. We refuse to lose it dumb.”</p>
        </div>
        <div className="d6-mast-r">
          <span className="d6-date">Tuesday, 28 April 2026</span>
          <span className="d6-regime">Equity $250,000 · day {dayPnl>=0?"+":""}{dayPnl.toFixed(2)}R · QTD +18.4R</span>
          <span className="d6-regime">Composite source confidence · 0.81</span>
          <button className="d6-theme-tog" onClick={()=>setTheme(theme==="dark"?"light":"dark")} title={theme==="dark"?"Switch to morning edition":"Switch to late edition"}>
            <span className="d6-theme-glyph">{theme==="dark"?"☾":"☀"}</span>
            <span className="d6-theme-label">{theme==="dark"?"Late Edition":"Morning Edition"}</span>
          </button>
        </div>
      </header>
      <div className="d6-rule-thick" />

      {/* TABS — three primary surfaces. Book = live (execution) → historical (book).
          Appendix = War Room map → universe table. Bylines on Front Page link into
          Lanes & Methods. Dossier opens on symbol click. */}
      <nav className="d6-nav">
        {[["front","Front Page"],["book","The Book"],["terminal","Appendix"]].map(([k,l])=>(
          <button key={k} className={view===k||(k==="book"&&view==="exec")||(k==="terminal"&&view==="map")?"on":""} onClick={()=>goView(k)}>{l}</button>
        ))}
        <span className="d6-nav-sp" />
        <button className="d6-corr-aux" onClick={()=>goView("beats")}>Lanes &amp; Methods ›</button>
        <button className="d6-corr" onClick={()=>goView("diag")}>Diagnostics ›</button>
      </nav>
      <div className="d6-rule-thin" />

      {/* SECTION RIBBON — the page-change cue. Updates every time `view` flips so
          the masthead doesn't feel static. Uses key={view} to retrigger the
          slide-in animation on every change. */}
      <div className="d6-ribbon" key={view} aria-live="polite">
        <span className="d6-ribbon-now">Now reading</span>
        <b className="d6-ribbon-sec">{
          view === "front"    ? "Front Page · The State" :
          view === "book"     ? "The Book · " + (sub === "holdings" ? "Holdings" : "Live Tape") :
          view === "terminal" ? "Appendix · " + (sub === "map" ? "War Room" : "Terminal") :
          view === "beats"    ? "Lanes & Methods · The Beats" :
          view === "diag"     ? "Back Page · Diagnostics" :
          view === "dossier"  ? "Feature · The Dossier" :
          "The Paper"
        }</b>
        <span className="d6-ribbon-sep">·</span>
        <span className="d6-ribbon-meta">{
          view === "front"    ? "four lights · macro · decision · slate" :
          view === "book"     ? "live execution layer · positions · ledger" :
          view === "terminal" ? "where to hunt · 32 names tracked" :
          view === "beats"    ? "every lane, named author, named method" :
          view === "diag"     ? "plumbing · witnesses · audit log" :
          view === "dossier"  ? "one name, full file, every witness named" :
          ""
        }</span>
      </div>

      {/* THE STATE — four lights. Posture × Pressure × Regime × Discipline.
          Every other piece of the paper is downstream of these four numbers. */}
      <section className="d6-state" aria-label="Desk state">
        <div className="d6-state-hd">
          <span className="d6-kicker">The State · 07:00 UTC</span>
          <h3>The desk is <b>STARTER</b> · pressure <b>0.42</b> · regime <b>RISK-ON</b> · discipline <b>NOMINAL</b>.</h3>
          <p>Four numbers govern every page that follows. Read them once; everything else is consequence.</p>
        </div>
        <div className="d6-state-grid">
          <article className="d6-light s-go d6-clickable" tabIndex="0" role="button" onClick={()=>openDef("posture")} onKeyDown={(e)=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openDef("posture");}}} title="Click to open the Posture definition">
            <header><span>POSTURE</span><i className="d6-glyph">▲</i></header>
            <b>STARTER</b>
            <p>Sized entries on conviction names. Press tier opens after two tagged confirms close green.</p>
            <ul>
              <li><i>Allowed</i> — Lanes 4 / 6 / 8 / 11 at 1.0× clip</li>
              <li><i>Blocked</i> — late entries on crowded names · BSC graduations</li>
            </ul>
            <span className="d6-clickable-cue">Read the layer ›</span>
          </article>
          <article className="d6-light s-warn d6-clickable" tabIndex="0" role="button" onClick={()=>openDef("pressure")} onKeyDown={(e)=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openDef("pressure");}}} title="Click to open the Pressure definition">
            <header><span>PRESSURE</span><i className="d6-glyph">◐</i></header>
            <b>0.42 <small>of 1.00</small></b>
            <div className="d6-press-bar"><i style={{width:"42%"}}/></div>
            <p>{totalUsed.toFixed(2)}R deployed of {totalBudget.toFixed(1)}R doctrine cap. Concentration penalty +0.04 for L8 weight.</p>
            <ul>
              <li><i>Headroom</i> — {(totalBudget-totalUsed).toFixed(2)}R for the press tier</li>
              <li><i>Cool-down</i> — at 0.75 we stop opening, not stop trading</li>
            </ul>
            <span className="d6-clickable-cue">Read the layer ›</span>
          </article>
          <article className="d6-light s-go d6-clickable" tabIndex="0" role="button" onClick={()=>openDef("regime")} onKeyDown={(e)=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openDef("regime");}}} title="Click to open the Regime definition">
            <header><span>REGIME</span><i className="d6-glyph">↗</i></header>
            <b>RISK-ON</b>
            <p>Late-cycle · F&G 62 · BTC.D 53.4% drifting down · ETH/BTC 0.0541 reclaim. SOL DEX leading at +18% w/w.</p>
            <ul>
              <li><i>Tier-1</i> — funding neutral · OI rising · spot leads perp</li>
              <li><i>Counter-tell</i> — kimchi only +0.09% · not euphoric yet</li>
            </ul>
            <span className="d6-clickable-cue">Read the layer ›</span>
          </article>
          <article className="d6-light s-warn d6-clickable" tabIndex="0" role="button" onClick={()=>openDef("discipline")} onKeyDown={(e)=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openDef("discipline");}}} title="Click to open the Discipline definition">
            <header><span>DISCIPLINE</span><i className="d6-glyph">◆</i></header>
            <b>NOMINAL</b>
            <p>Plan adherence 94% · 3 refusals logged today · slippage 11bp vs 14bp budget. One late entry on AERO flagged.</p>
            <ul>
              <li><i>Refusals</i> — BLOOP (honeypot) · AVRO (stale auth) · SUI/ENA/TIA (crowded)</li>
              <li><i>Slipping if</i> — adherence &lt; 88% or any override of a hard gate</li>
            </ul>
            <span className="d6-clickable-cue">Read the layer ›</span>
          </article>
        </div>
      </section>

      {/* TAPE — six regime numbers. Orientation, not decoration. */}
      <div className="d6-tape">
        {D6_TAPE.slice(0, 6).map(t => (
          <div key={t.k} className="d6-tape-cell">
            <span>{t.k}</span>
            <b>{t.v}</b>
            <small>{t.sub}</small>
          </div>
        ))}
      </div>

      {/* DISCIPLINE LINE — the thin pulse beneath the tape.
          Smart: refusals · plan adherence · honest stops.  Dumb: overrides · late entries · forced trades. */}
      <div className="d6-disc">
        <span className="d6-disc-k">DISCIPLINE LINE · last 7 sessions</span>
        <div className="d6-disc-pulse">
          {[
            { d:"22", smart:4, dumb:0, net:+1.2 },
            { d:"23", smart:3, dumb:1, net:-0.4 },
            { d:"24", smart:5, dumb:0, net:+2.1 },
            { d:"25", smart:4, dumb:0, net:+1.8 },
            { d:"26", smart:3, dumb:1, net:+0.6 },
            { d:"27", smart:6, dumb:0, net:+2.4 },
            { d:"28", smart:3, dumb:0, net:+0.0, today:true },
          ].map(r=>{
            const max = 6;
            const sH = (r.smart/max)*100;
            const dH = (r.dumb/max)*100;
            return (
              <div key={r.d} className={"d6-disc-day"+(r.today?" today":"")} title={`${r.d} Apr · ${r.smart} smart · ${r.dumb} dumb · ${r.net>=0?"+":""}${r.net.toFixed(1)}R`}>
                <div className="d6-disc-bars">
                  <i className="smart" style={{height:sH+"%"}}/>
                  <i className="dumb"  style={{height:dH+"%"}}/>
                </div>
                <em>{r.d}</em>
              </div>
            );
          })}
        </div>
        <div className="d6-disc-legend">
          <span><i className="sw smart"/> SMART <small>refusal honored · plan held · stop honest</small></span>
          <span><i className="sw dumb"/> DUMB <small>override · late entry · forced trade</small></span>
          <span className="d6-disc-tot">7-day · 28 smart · 2 dumb · adherence <b>94%</b></span>
        </div>
      </div>

      <div className="d6-rule-thin" />

      {view === "front" && (
        <main className="d6-front">
          <SectionFlag sectionKey="front" title="The Front Page" kicker="SECTION A · NEWS" dateline="Wed · 28 April 2026 · 14:32 ET" scrollMode />
          {/* THE READING — operator's verbal posture for the day. One sentence. The leader column. */}
          <section id="sub-state" className="d6-reading">
            <div className="d6-reading-l">
              <span className="d6-kicker">The Reading · 07:00 UTC · Editor's posture</span>
              <p className="d6-reading-line">
                <i>“Solana is paying for activity again, and the crowd is still pricing it like it isn't.
                Press <b>PNDLE</b> and the SOL graduations at starter — quietly, with stops honest.
                BSC is dark today; we don't trade what we can't prove. The cheapest mistake this week
                is mistaking a quota outage for an opportunity.”</i>
              </p>
              <span className="d6-reading-by">— Operator · 28 April 2026</span>
            </div>
            <div className="d6-reading-r">
              <div><span>Today's posture</span><b>STARTER · alt-rotation</b></div>
              <div><span>Lanes live</span><b>4 of 6</b></div>
              <div><span>Lanes dark</span><b>L19 · L21-quota</b></div>
              <div><span>Risk used</span><b>{totalUsed.toFixed(2)} / {totalBudget.toFixed(1)}R</b></div>
            </div>
          </section>

          <div className="d6-rule-thin" />

          {/* MACRO BRIEF — context first. The doctrine: no decision without the weather. */}
          <section id="sub-macro" className="d6-macro">
            <header className="d6-slate-h">
              <div className="d6-macro-h-l">
                <h3>The Macro Brief</h3>
                <span>Filed 06:50 UTC · the weather we are required to know before we are allowed to act</span>
              </div>
              <div className="d6-macro-h-r">
                <P id="regimeTag"><b className="d6-macro-tag">Risk-on · late-cycle</b></P>
                <P id="compConf"><b className="d6-macro-tag soft">Source conf 0.81</b></P>
              </div>
            </header>
            <div className="d6-macro-grid">
              <article className="d6-macro-card hi">
                <span className="d6-kicker">Regime</span>
                <h5>Risk-on, late-cycle</h5>
                <div className="d6-fg">
                  <div className="d6-fg-dial"><div className="d6-fg-fill" style={{width:"62%"}}/></div>
                  <div className="d6-fg-meta"><P id="fg"><b>62</b></P><i>Greed</i><small>was 54 (7d) · 41 (30d)</small></div>
                </div>
                <ul className="d6-macro-list">
                  <li><span>BTC</span><P id="btc"><b>$94,210</b></P><i className="up">+1.2% / 24h</i></li>
                  <li><span>BTC.D</span><P id="btcd"><b>53.4%</b></P><i className="dn">−0.80 / 24h</i></li>
                  <li><span>ETH/BTC</span><P id="ethbtc"><b>0.0541</b></P><i className="up">+1.20 / 24h</i></li>
                  <li><span>TOTAL3</span><P id="total3"><b>$684B</b></P><i className="up">+2.80 / 24h</i></li>
                  <li><span>DXY</span><P id="dxy"><b>104.1</b></P><i className="dn">−0.30 / 24h</i></li>
                  <li><span>10Y</span><P id="us10y"><b>4.18%</b></P><i className="up">+3bp</i></li>
                </ul>
                <p className="d6-macro-take"><b>Read:</b> dollar softening, real yields stable, BTC.D rolling over while ETH/BTC and TOTAL3 lead — the textbook setup for alt-rotation. Late-cycle, not euphoric: F&G 62 is greed but not extreme.</p>
              </article>

              <article className="d6-macro-card">
                <span className="d6-kicker">Flows</span>
                <h5>SOL leads, BSC quiet, BASE earning</h5>
                <ul className="d6-macro-list">
                  <li><span>SOL DEX vol</span><P id="soldex"><b>+18.0% w/w</b></P><i className="up">Raydium 64% share</i></li>
                  <li><span>BASE TVL</span><P id="basetvl"><b>$4.1B</b></P><i className="up">+4.2% / 7d</i></li>
                  <li><span>ETH gas μ</span><P id="ethgas"><b>14 gwei</b></P><i className="dn">low · cheap to act</i></li>
                  <li><span>BSC DEX vol</span><P id="bscdex"><b>$420M</b></P><i className="dn">−6% / 24h</i></li>
                  <li><span>Stables Δ</span><P id="stablesΔ"><b>+$1.4B</b></P><i className="up">7d net inflow</i></li>
                  <li><span>BTC ETF net</span><P id="etfnet"><b>+$184M</b></P><i className="up">5/5 days green</i></li>
                </ul>
                <p className="d6-macro-take"><b>Read:</b> capital is choosing chains. Solana getting paid for activity, Base earning on apps not pumps, BSC fading into background. Stablecoin growth + ETF prints = real bid, not crowd noise.</p>
              </article>

              <article className="d6-macro-card">
                <span className="d6-kicker">Crowd & Derivatives</span>
                <h5>Long-skewed, not yet stretched</h5>
                <ul className="d6-macro-list">
                  <li><span>Funding μ (8h)</span><P id="funding" dn><b>0.041%</b></P><i className="warn">stale · auth-failed</i></li>
                  <li><span>OI 24h</span><P id="oi" dn><b>$71B</b></P><i className="warn">stale</i></li>
                  <li><span>Liq 24h</span><P id="liq24" dn><b>$184M</b></P><i className="warn">stale</i></li>
                  <li><span>Top-trader L/S</span><P id="ls"><b>1.9</b></P><i>elevated, not extreme</i></li>
                  <li><span>Kimchi premium</span><P id="kimchi"><b>+0.09%</b></P><i className="up">Korea leading</i></li>
                  <li><span>Social heat</span><P id="social"><b>62 / 100</b></P><i>narrative: SOL season</i></li>
                </ul>
                <p className="d6-macro-take"><b>Read:</b> longs are crowded but funding hasn't paid yet — squeezes still possible, not inevitable. Three values are stale (Coinalyze auth-failed since 22:11) — treat the read as orientation, not signal.</p>
              </article>

              <article className="d6-macro-card warn">
                <span className="d6-kicker">Calendar & Catalysts · 24h</span>
                <h5>Three dated events worth watching</h5>
                <ul className="d6-cal-list">
                  <li><P id="pce"><b>14:30 UTC</b></P><span>US PCE print · consensus 2.4% YoY · risk-asset gating</span></li>
                  <li><P id="fomc"><b>16:00 UTC</b></P><span>FOMC speakers (Williams, Bostic) · curve sensitivity</span></li>
                  <li><P id="solunlock"><b>22:00 UTC</b></P><span>SOL token unlock · 3.2M SOL · supply test on the lead chain</span></li>
                  <li><P id="bquota"><b>00:00 UTC</b></P><span>Bitquery quota window resets · Lane 19 (BSC) re-arms</span></li>
                  <li><b>+2d</b><span>BTC monthly close · 94k = highest monthly close on record if held</span></li>
                </ul>
                <p className="d6-macro-take"><b>Read:</b> PCE is the only print that can break tape today. SOL unlock matters because we're sized on the lead chain. Plan exits before 14:30, not after.</p>
              </article>
            </div>

            <div className="d6-macro-summary">
              <div><span>What changed since yesterday</span><p>Solana DEX volumes accelerated (<P id="soldex">+18% w/w from +11%</P>); Korea premium widened from +3bp to <P id="kimchi">+9bp</P>; BirdEye quota tripped at 05:18 (capping ZRO2/HLN); honeypot caught BLOOP at 06:18 (hard-blocked). Macro tape unchanged.</p></div>
              <div><span>What we expect today</span><p>Continued SOL outperformance until <P id="pce">PCE</P> print. If PCE &gt; 2.6%, expect immediate −2% beta drawdown across alts; flatten starters first. If PCE ≤ 2.4%, press SOL to 0.75R and consider BASE add on PNDLE.</p></div>
              <div><span>What would change our mind</span><p><P id="btcd">BTC.D</P> reverses above 54.5% (alt-rotation fails). <P id="stablesΔ">Stablecoin net flow</P> turns negative. <P id="kimchi">Korea premium</P> inverts and stays inverted 6h. <P id="ethgas">ETH gas</P> spikes above 60 gwei (chain congestion = late cycle).</p></div>
            </div>
          </section>

          <div className="d6-rule-thin" />

          {/* Five-question hero — the decision, made AFTER the weather */}
          <section id="sub-decision" className="d6-hero">
            <div className="d6-hero-l">
              <span className="d6-kicker">The Decision · 28 April 2026 · 07:00 UTC</span>
              <h2 className="d6-headline">
                Press <i>Solana graduation</i> at starter size.
                Hold <i>PNDLE</i> as the day's named conviction.
                Lane 19 (BSC) is dark — research only.
              </h2>
              <p className="d6-lede">
                Two surfaces agree on Solana this morning: real DEX volume on Raydium is up 18% week-over-week<sup>DeFiLlama</sup>,
                and the Korean premium on the majors is leading global by nine basis points<sup>Upbit</sup>. The crowd is still
                measuring Aerodrome on BASE as fake liquidity because the standard dashboards do not deduplicate sandwich flow.
                We do, and we think they are wrong.
              </p>
              <p className="d6-lede">
                We are not chasing BSC today. Bitquery's launchpad endpoint is quota-blocked<sup>Bitquery (BSC)</sup>,
                which means we cannot prove origin on graduation candidates. The doctrine is clear: no proof, no size.
                Lane 19 is research-only until the quota window resets at 00:00 UTC.
              </p>
              <p className="d6-lede">
                Capital deployed sits at <b>{totalUsed.toFixed(2)}R of {totalBudget.toFixed(2)}R</b> doctrine cap
                ({Math.round(totalUsed/totalBudget*100)}%). Three names live<sup>book</sup>: PNDLE +0.59R, MNDR +0.31R, HLN +0.27R.
                AVRO held at watch until Coinalyze<sup>Coinalyze</sup> recovers — funding alone is not a trade.
              </p>
            </div>
            <aside className="d6-hero-r">
              <div className="d6-decision-box">
                <span>POSTURE · 07:00 UTC</span>
                <h3>STARTER · Solana</h3>
                <p>Press at 0.25R per name. Cap at 1.5R lane exposure. Do not escalate ZRO2 past starter until BirdEye holders return.</p>
                <div className="d6-decision-meta">
                  <div><span>Edge</span><b>+0.82R</b></div>
                  <div><span>Hit rate</span><b>54%</b></div>
                  <div><span>Avg hold</span><b>9d</b></div>
                  <div><span>Source conf</span><b>0.81</b></div>
                </div>
              </div>

              {/* Risk Ledger — running execution state */}
              <div className="d6-ledger">
                <header><span>RISK LEDGER · live</span><i>{D6_BOOK.filter(p=>p.size>0).length} open</i></header>
                <table>
                  <thead><tr><th>Sym</th><th>Sz</th><th>Entry</th><th>Last</th><th>P&L</th></tr></thead>
                  <tbody>
                    {D6_BOOK.map(p=>(
                      <tr key={p.sym} className={p.size===0?"watch":p.pnlR>=0?"up":"dn"}>
                        <td><b>{p.sym}</b></td>
                        <td>{p.size>0?p.size.toFixed(2)+"R":"—"}</td>
                        <td>{p.entry?p.entry:"—"}</td>
                        <td>{p.last}</td>
                        <td>{p.size>0?(p.pnlR>=0?"+":"")+p.pnlR.toFixed(2)+"R":"watch"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <footer>
                  <span>Day {dayPnl>=0?"+":""}{dayPnl.toFixed(2)}R</span>
                  <span>Week +3.4R</span>
                  <span>MTD +11.2R</span>
                  <span>Drawdown −1.8R</span>
                </footer>
              </div>

              <div className="d6-five">
                <div><span>Why this</span><p>Solana DEX +18% w/w<sup>1</sup>; Korea leads +9bps<sup>2</sup>; PNDLE liq spring confirmed at 41% growth<sup>3</sup>.</p></div>
                <div><span>Why now</span><p>Aerodrome liquidity crossed $1.2M overnight; tier-2 ladder firing for MNDR (MEXC+Gate+KuCoin); honeypot caught BLOOP at 06:18.</p></div>
                <div><span>Why crowd is late</span><p>Major dashboards count sandwich churn as real volume and dismiss Aerodrome as fake. Coverage on MNDR lags price by 9 days.</p></div>
                <div><span>What kills</span><p>Aerodrome below $900k, Upbit lead inverts 6h, honeypot trips on the lane, or Solana DEX vol drops to flat.</p></div>
                <div className="warn"><span>Missing proof</span><p>BirdEye holders (since 05:18), Bitquery BSC origin (since 04:52), Tokenomist unlocks (no key), Coinalyze liquidations (since 22:11).</p></div>
              </div>
            </aside>
          </section>

          <div className="d6-rule-thin" />

          {/* Lane allocation strip — capital posture per beat */}
          <section className="d6-laneblock">
            <header className="d6-slate-h">
              <h3>Capital by Lane</h3>
              <span>Doctrine cap 6.1R · deployed {totalUsed.toFixed(2)}R · headroom {(totalBudget-totalUsed).toFixed(2)}R</span>
            </header>
            <div className="d6-lanes">
              {D6_LANES.map(l=>(
                <div key={l.id} className={"d6-lane st-"+l.status.toLowerCase()}>
                  <div className="d6-lane-h">
                    <span>L{l.lane}</span>
                    <b>{l.name}</b>
                    <i className={"st-"+l.status.toLowerCase()}>{l.status}</i>
                  </div>
                  <div className="d6-lane-bar">
                    <div className="fill" style={{width:`${(l.used/l.budget)*100}%`}} />
                  </div>
                  <div className="d6-lane-meta">
                    <span>{l.used.toFixed(2)} / {l.budget.toFixed(1)}R</span>
                    <span>{l.names} name{l.names===1?"":"s"}</span>
                    <span className={l.pnl>=0?"up":"dn"}>{l.pnl>=0?"+":""}{l.pnl.toFixed(2)}R</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="d6-rule-thin" />

          {/* Three-column slate — densified */}
          <section id="sub-slate" className="d6-slate">
            <header className="d6-slate-h">
              <h3>Today's Slate</h3>
              <span>Eight names · sorted by score × proof confidence · per doctrine</span>
            </header>
            <div className="d6-slate-head">
              <span>№</span><span>Symbol</span><span>Posture</span><span>Thesis</span>
              <span>24h</span><span>7d</span><span>Liq $M</span><span>FDV/Liq</span><span>Age</span>
              <span>Score</span><span>Proof</span><span>Size</span>
            </div>
            <ol className="d6-slate-list">
              {COINS.map((x,i)=>{
                const t = buildTicket(x);
                return (
                <li key={x.sym}><button className={"d6-slate-r "+(sel===i?"on":"")} onClick={()=>{setSel(i);setView("dossier");}}>
                  <span className="d6-rank">№{(i+1).toString().padStart(2,"0")}</span>
                  <span className="d6-sym">{x.sym}<i>{x.name}</i></span>
                  <span className={"d6-post p-"+x.posture.toLowerCase().replace(/\s/g,"-")}>{x.posture}</span>
                  <span className="d6-the">{x.thesis.split(".")[0]}.</span>
                  <span className={"d6-mv "+(x.m24>=0?"up":"dn")}>{pct(x.m24)}</span>
                  <span className={"d6-mv sm "+(x.m7d>=0?"up":"dn")}>{pct(x.m7d)}</span>
                  <span className="d6-num">{x.liq.toFixed(1)}</span>
                  <span className="d6-num">{(x.fdv/x.liq).toFixed(0)}x</span>
                  <span className="d6-num sm">{x.age}</span>
                  <span className={"d6-sc "+(x.score>=75?"hot":x.score>=60?"warm":"cool")}>{x.score}</span>
                  <span className={"d6-pr p-"+x.proof.toLowerCase()}>{x.proof}<i>{(x.srcConf*100).toFixed(0)}</i></span>
                  <span className="d6-rsize">{t.r>0?t.r.toFixed(2)+"R":"—"}</span>
                </button></li>
              );})}
            </ol>
          </section>

          <div className="d6-rule-thin" />

          {/* THE ANTI-SLATE — names the model wanted, the doctrine vetoed. Refusal as edge. */}
          <section id="sub-antislate" className="d6-antislate">
            <header className="d6-slate-h">
              <div>
                <h3>The Anti-Slate <i>· what we are <u>not</u> trading today</i></h3>
                <span>Refusal is product. Each row is a name our scoring would have rewarded but the doctrine forbids. Capital not lost is the cleanest return we book.</span>
              </div>
              <span className="d6-as-tag">7 names · ~$11.4k of capital not deployed</span>
            </header>
            <div className="d6-as-grid">
              <article className="d6-as-card hard">
                <header><span>HARD BLOCK · contract</span><b>BLOOP</b></header>
                <p className="d6-as-quote">“Honeypot.is FAIL on sell at 06:18 UTC. Pre-graduation BSC pump-fun. We don't override hard gates.”</p>
                <ul>
                  <li><span>Score it would've earned</span><b>71</b></li>
                  <li><span>Posture if traded</span><b>STARTER 0.5R</b></li>
                  <li><span>Capital not deployed</span><b>$1,250</b></li>
                  <li><span>Witness</span><b>Honeypot.is · 06:18</b></li>
                </ul>
              </article>

              <article className="d6-as-card quota">
                <header><span>MISSING PROOF · quota</span><b>L19 · BSC graduations (3)</b></header>
                <p className="d6-as-quote">“Bitquery launchpad endpoint quota-blocked since 04:52. Cannot prove origin on graduation candidates. Lane goes dark, not loose.”</p>
                <ul>
                  <li><span>Names model surfaced</span><b>BNGT, RVLT, MEMX</b></li>
                  <li><span>Combined would-be score</span><b>74 / 71 / 68</b></li>
                  <li><span>Capital not deployed</span><b>$3,800</b></li>
                  <li><span>Recovers</span><b>Quota window 00:00 UTC</b></li>
                </ul>
              </article>

              <article className="d6-as-card crowd">
                <header><span>CROWD AGREEMENT · vetoed</span><b>AVRO</b></header>
                <p className="d6-as-quote">“Three crowding signals concur — funding, OI, L/S — but Coinalyze auth-failed on liquidation history. Funding alone is not a trade.”</p>
                <ul>
                  <li><span>Combo score</span><b>72 → capped 64</b></li>
                  <li><span>Posture forced</span><b>WATCH</b></li>
                  <li><span>Capital not deployed</span><b>$2,100</b></li>
                  <li><span>Recovers</span><b>Coinalyze auth restored</b></li>
                </ul>
              </article>

              <article className="d6-as-card crowded">
                <header><span>CROWDED · late entry</span><b>SUI · ENA · TIA</b></header>
                <p className="d6-as-quote">“Each up &gt;30% in 7d, on every CT screen, every dashboard's daily mover list. The crowd is paying attention. We pass the room. Late entry is not edge.”</p>
                <ul>
                  <li><span>7d performance</span><b>+34% / +41% / +29%</b></li>
                  <li><span>Coverage lag</span><b>−2d / −1d / −3d (we're late)</b></li>
                  <li><span>Capital not deployed</span><b>$4,250</b></li>
                  <li><span>Doctrine</span><b>Don't buy what's been bought</b></li>
                </ul>
              </article>
            </div>
            <footer className="d6-as-foot">
              <div><span>YTD refusals</span><b>318 names</b></div>
              <div><span>Refusals that would've made money</span><b>91 (29%)</b></div>
              <div><span>Refusals that would've lost money</span><b>227 (71%)</b></div>
              <div><span>Net P&L not lost</span><b className="up">+14.6R</b></div>
              <div className="note"><i>Refusal P&L is reconstructed from per-name proof state at decision time. Audit log: <u>diagnostics</u>.</i></div>
            </footer>
          </section>

          <div className="d6-rule-thin" />

          {/* Beats — the columns */}
          <section className="d6-beats">
            {STRATEGIES.slice(0,4).map(s=>{
              const lane = D6_LANES.find(l=>l.id===s.id);
              return (
              <article key={s.id} className="d6-col">
                <header>
                  <span className="d6-byline">By {s.name} · Lane {s.lane} · {lane?lane.status:""}</span>
                  <h4>{s.name === "Solana Graduation" ? "Solana wakes up while the indexers sleep." :
                       s.name === "Protected Liquidity Spring" ? "Aerodrome is real. The dashboards are wrong." :
                       s.name === "Tier-1 Pre-Alpha Listing" ? "MNDR is climbing the ladder; coverage hasn't noticed." :
                       "Crowded longs, thin proof, careful size."}</h4>
                </header>
                <p className="d6-col-p">{s.hunts}</p>
                <p className="d6-col-p"><b>Today:</b> {s.top.length ? <>Firing on <i>{s.top.join(", ")}</i>. {s.combo}</> : <i>No clean fire. {s.blocks}.</i>}</p>
                {lane && (
                  <div className="d6-col-meta">
                    <div><span>Used</span><b>{lane.used.toFixed(2)}R</b></div>
                    <div><span>Cap</span><b>{lane.budget.toFixed(1)}R</b></div>
                    <div><span>P&L</span><b className={lane.pnl>=0?"up":"dn"}>{lane.pnl>=0?"+":""}{lane.pnl.toFixed(2)}R</b></div>
                    <div><span>Names</span><b>{lane.names}</b></div>
                  </div>
                )}
                <p className="d6-col-cite"><b>Witnesses ›</b> {
                  s.id==="pls"?"GoPlus, Honeypot.is, DexScreener, DeFiLlama":
                  s.id==="tpa"?"Etherscan, Binance Alpha, NewsData":
                  s.id==="sg"?"Helius, BirdEye (BLOCKED), Bitquery SOL (BLOCKED)":
                  "Binance Futures, Bybit, Coinalyze (BLOCKED)"
                }.</p>
              </article>
            );})}
          </section>

          <div className="d6-rule-thin" />

          {/* Corrections box — permanent fixture */}
          <section className="d6-corrections">
            <header>
              <h4>Corrections &amp; Missing Proof</h4>
              <span>What we could not verify this morning. Sized accordingly.</span>
            </header>
            <ul>
              <li><b>Bitquery (BSC) — quota blocked since 04:52 UTC.</b> Launchpad origin unverifiable. Lane 19 disabled. Quota resets 00:00 UTC. Affected: 0 names sized; ~12 candidates dark.</li>
              <li><b>BirdEye — quota blocked since 05:18 UTC.</b> Holder distribution missing on ZRO2 and HLN. Both capped at starter size (0.5R / 0.25R) per doctrine. ETA recovery 14:00 UTC.</li>
              <li><b>Coinalyze — auth failed since 22:11 UTC.</b> Liquidation history missing for AVRO. Funding-dislocation lane reduced to half-conviction (0.4R cap). Manual key rotation queued.</li>
              <li><b>Tokenomist — no key registered.</b> Unlock schedule blind across all candidates. Permanent caveat until key is set; sizing tax of −0.1R applied universally.</li>
            </ul>
          </section>

          {/* Doctrine footer — what we will NOT do */}
          <section className="d6-doctrine-bar">
            <div><span>Will not</span><p>Trade BSC graduation without origin proof. Escalate ZRO2 past starter without holder data. Trade AVRO funding alone. Add to PNDLE above 1.5R lane cap.</p></div>
            <div><span>Daily killswitch</span><p>Composite source confidence below 0.65 → halt new entries. Day P&L below −2.0R → liquidate all starters. Honeypot trip on any held name → exit at market.</p></div>
            <div><span>Reasoning over numbers</span><p>Score is a heuristic, not a decision. Sizing scales with source confidence, not score. Missing proof is a permanent fact, not a bug.</p></div>
          </section>
        </main>
      )}

      {view === "dossier" && (
        <main className="d6-dossier">
          <SectionFlag sectionKey="dossier" title={COINS[sel] ? `The Dossier · ${COINS[sel].sym}` : "The Dossier"} kicker="FEATURE · ONE NAME, FULL FILE" dateline="Names move; the file moves with them" />
          <aside className="d6-d-rail">
            <div className="d6-kicker">Today's slate</div>
            {COINS.map((x,i)=>(
              <button key={x.sym} className={"d6-d-r "+(sel===i?"on":"")} onClick={()=>setSel(i)}>
                <span>{x.sym}</span><i>{x.score}</i>
                <small className={"p-"+x.posture.toLowerCase().replace(/\s/g,"-")}>{x.posture}</small>
              </button>
            ))}
          </aside>
          <article className="d6-d-body">
            <header className="d6-d-head">
              <span className="d6-kicker">Dossier · Filed 07:00 UTC · {c.chain} · Lane {STRATEGIES.find(s=>s.name===c.strat)?.lane||"—"} · {c.strat}</span>
              <h2>{c.sym} <i>{c.name}</i></h2>
              <p className="d6-d-thesis">{c.thesis}</p>
              <div className="d6-d-px">
                <div><span>Price</span><b>${fmt(c.price,4)}</b></div>
                <div className={c.m24>=0?"up":"dn"}><span>24h</span><b>{pct(c.m24)}</b></div>
                <div className={c.m7d>=0?"up":"dn"}><span>7d</span><b>{pct(c.m7d)}</b></div>
                <div className={c.m30d>=0?"up":"dn"}><span>30d</span><b>{pct(c.m30d)}</b></div>
                <div><span>Mcap</span><b>${fmt(c.mcap,0)}M</b></div>
                <div><span>FDV</span><b>${fmt(c.fdv,0)}M</b></div>
                <div><span>Liq</span><b>${fmt(c.liq,1)}M</b></div>
                <div className="hi"><span>Score</span><b>{c.score}</b></div>
              </div>
            </header>

            {/* SCORE BREAKDOWN — every component named, scored, sourced */}
            <section className="d6-d-section">
              <h4>Score Breakdown</h4>
              <div className="d6-scoregrid">
                <div className="d6-sc-row">
                  <span className="lbl">Strategy fit</span>
                  <div className="d6-bar"><div style={{width:`${c.stratScore}%`}}/></div>
                  <span className="val">{c.stratScore}</span>
                  <small>{c.strat}</small>
                </div>
                <div className="d6-sc-row">
                  <span className="lbl">Combo agreement</span>
                  <div className="d6-bar"><div style={{width:`${c.comboScore}%`}}/></div>
                  <span className="val">{c.comboScore}</span>
                  <small>{c.combo}</small>
                </div>
                <div className="d6-sc-row">
                  <span className="lbl">Proof depth</span>
                  <div className="d6-bar"><div style={{width:`${c.proofScore}%`}}/></div>
                  <span className="val">{c.proofScore}</span>
                  <small>{c.gate==="OK"?"All hard gates passed":c.gate}</small>
                </div>
                <div className="d6-sc-row">
                  <span className="lbl">Source confidence</span>
                  <div className="d6-bar"><div style={{width:`${c.srcConf*100}%`}}/></div>
                  <span className="val">{(c.srcConf*100).toFixed(0)}</span>
                  <small>Composite of {Object.keys(witnesses).length} witnesses</small>
                </div>
                <div className="d6-sc-row final">
                  <span className="lbl">Final · score × √conf</span>
                  <div className="d6-bar"><div className="hi" style={{width:`${c.score*Math.sqrt(c.srcConf)}%`}}/></div>
                  <span className="val hi">{Math.round(c.score*Math.sqrt(c.srcConf))}</span>
                  <small>Sizing scales with this number, not raw score</small>
                </div>
              </div>
            </section>

            <section className="d6-d-section">
              <h4>Evidence FOR</h4>
              <ul className="d6-evi for">
                {c.hits.map((h,i)=>{
                  const wit = h.includes("goplus")?"GoPlus":h.includes("liq")||h.includes("aerodrome")||h.includes("buy_pressure")||h.includes("pair")?"DexScreener":
                    h.includes("upbit")?"Upbit":h.includes("tier1")||h.includes("alpha")?"Binance Alpha":h.includes("etherscan")||h.includes("deployer")||h.includes("proxy")?"Etherscan":
                    h.includes("helius")||h.includes("mint")||h.includes("authority")||h.includes("metadata")?"Helius":h.includes("funding")||h.includes("oi")||h.includes("ls")?"Binance Alpha":
                    h.includes("bridge")?"DeFiLlama":h.includes("clean_proof")?"Etherscan":"DexScreener";
                  return <li key={i}><W name={wit}>{h.replace(/_/g," ")}</W></li>;
                })}
              </ul>
            </section>

            <section className="d6-d-section">
              <h4>Evidence AGAINST</h4>
              <ul className="d6-evi against">
                {c.misses.map((m,i)=>{
                  const wit = m.includes("birdeye")?"BirdEye":m.includes("bitquery_quota")||m.includes("bundled")?"Bitquery (SOL)":m.includes("coinalyze")||m.includes("liquidation")?"Coinalyze":
                    m.includes("unlock")?"Tokenomist":m.includes("honeypot")?"Honeypot.is":m.includes("tax")||m.includes("holder")?"GoPlus":"DexScreener";
                  return <li key={i}><W name={wit}>{m.replace(/_/g," ")}</W></li>;
                })}
              </ul>
            </section>

            <section className="d6-d-twocol">
              <div>
                <h4>Pros</h4><p>{c.pros}</p>
              </div>
              <div>
                <h4>Cons</h4><p>{c.cons}</p>
              </div>
            </section>

            <section className="d6-d-crowd">
              <h4>The Crowd's View — and where it is wrong</h4>
              <p>
                {c.sym==="PNDLE"?"Major dashboards mark Aerodrome volume as artificial because they do not strip sandwich flow. Once you remove MEV churn, residual organic volume on PNDLE pairs is up 41% over 24h. The discount priced into the chart is a measurement error, not a fundamental.":
                 c.sym==="ZRO2"?"Solana indexers are running 4–8 hours behind on the post-graduation cohort. The price has moved; the holder snapshots have not. The crowd is reading yesterday's distribution.":
                 c.sym==="MNDR"?"Coverage is nine days behind price. Tier-1 listing path is forming on three tier-2 venues; the market has not connected MEXC + Gate + KuCoin into a sequence yet.":
                 c.sym==="BLOOP"?"Social timeline reads this as a winner. Honeypot test fails on sell. The crowd is trapped — that is not edge, that is the trap.":
                 c.sym==="AVRO"?"Funding rate alone reads as a long-squeeze setup. Without liquidation history, the trigger is unverifiable. The crowd will likely take the trade; we will not, until Coinalyze recovers.":
                 "Standard explanations apply. No strong asymmetric mispricing identified yet."}
              </p>
            </section>

            <section className="d6-d-twocol">
              <div className="d6-kill">
                <h4>Kill Conditions</h4>
                <p>{c.kill}</p>
              </div>
              <div className="d6-gap">
                <h4>Missing Proof</h4>
                <p>{c.proofGap}</p>
              </div>
            </section>

            {/* EXECUTION TICKET — the layer that turns reasoning into action */}
            <section className="d6-ticket">
              <header>
                <span className="d6-kicker">Order Ticket · live · execution layer</span>
                <h4>{ticket.r>0 ? <>Trade {c.sym} · {ticket.r.toFixed(2)}R · ${ticket.usd.toLocaleString()}</> : <>No trade · posture {c.posture}</>}</h4>
              </header>
              {ticket.r > 0 ? (
                <>
                  <div className="d6-ticket-grid">
                    <div className="g">
                      <span>Side</span><b>LONG · spot</b>
                      <span>Venue</span><b>{ticket.venue}</b>
                      <span>Slippage budget</span><b>{c.posture==="HARD ATTACK"?"35 bps":c.posture==="ATTACK"?"25 bps":"15 bps"}</b>
                      <span>Time-in-force</span><b>2h laddered · 4 clips</b>
                    </div>
                    <div className="g">
                      <span>Size</span><b>{ticket.r.toFixed(2)}R · ${ticket.usd.toLocaleString()}</b>
                      <span>Quantity</span><b>{ticket.qty.toLocaleString()} {c.sym}</b>
                      <span>Risk per R</span><b>${ticket.rDollar.toLocaleString()}</b>
                      <span>Distance to stop</span><b>{ticket.dist}%</b>
                    </div>
                    <div className="g">
                      <span>Entry ladder</span><b>${(c.price*0.995).toFixed(c.price<1?4:2)} → ${c.price.toFixed(c.price<1?4:2)} → ${(c.price*1.005).toFixed(c.price<1?4:2)}</b>
                      <span>Stop (kill)</span><b className="dn">${ticket.stop}</b>
                      <span>Target 1 · 50%</span><b className="up">${ticket.t1}</b>
                      <span>Target 2 · runner</span><b className="up">${ticket.t2}</b>
                    </div>
                    <div className="g">
                      <span>Expected R</span><b className="hi">+{((ticket.t1-c.price)/(c.price-ticket.stop)*0.5+(ticket.t2-c.price)/(c.price-ticket.stop)*0.5).toFixed(2)}R</b>
                      <span>Hit-rate (lane)</span><b>54%</b>
                      <span>Edge</span><b className="hi">+0.82R</b>
                      <span>Source-conf tax</span><b>{c.srcConf<0.8?"−"+((0.8-c.srcConf)*100).toFixed(0)+"%":"none"}</b>
                    </div>
                  </div>
                  <div className="d6-ticket-rules">
                    <div>
                      <span>Auto-kill triggers</span>
                      <ul>
                        <li>Stop hit at ${ticket.stop} → market exit, no overrides</li>
                        <li>{c.kill}</li>
                        <li>Composite source confidence drops below 0.65</li>
                        {c.proofGap !== "—" && <li>Missing proof returns positive: {c.proofGap}</li>}
                      </ul>
                    </div>
                    <div>
                      <span>Pre-trade checklist</span>
                      <ul>
                        <li className="ok">Hard gates passed: GoPlus, Honeypot.is</li>
                        <li className={c.gate==="OK"?"ok":"warn"}>Proof gate: {c.gate}</li>
                        <li className={c.srcConf>0.7?"ok":"warn"}>Source confidence {c.srcConf.toFixed(2)} {c.srcConf>0.7?"≥ 0.7":"< 0.7 (size cap)"}</li>
                        <li className="ok">Lane headroom: {(D6_LANES.find(l=>l.id===STRATEGIES.find(s=>s.name===c.strat)?.id)?.budget - D6_LANES.find(l=>l.id===STRATEGIES.find(s=>s.name===c.strat)?.id)?.used)?.toFixed(2) || "—"}R available</li>
                      </ul>
                    </div>
                  </div>
                  <div className="d6-ticket-actions">
                    <button className="primary">Stage Order · {ticket.r.toFixed(2)}R</button>
                    <button>Save Dry-Run</button>
                    <button>Send to Operator</button>
                    <button className="dim">Override Sizing ›</button>
                  </div>
                </>
              ) : (
                <div className="d6-ticket-noop">
                  <p>No trade today. Posture is <b>{c.posture}</b>. {c.proofGap !== "—" ? <>Missing proof: <i>{c.proofGap}</i>. Gate: <b>{c.gate}</b>.</> : <>No active strategy fire on this name.</>}</p>
                  <p>Re-eval on the next collect cycle ({c.proofGap.includes("BirdEye")?"BirdEye recovery 14:00 UTC":c.proofGap.includes("Bitquery")?"Bitquery quota reset 00:00 UTC":c.proofGap.includes("Coinalyze")?"Coinalyze key rotation queued":"next collect 07:30 UTC"}).</p>
                </div>
              )}
            </section>

            <section className="d6-d-witnesses">
              <h4>Witnesses cited</h4>
              <table>
                <thead><tr><th>Source</th><th>State</th><th>Confidence</th><th>Last spoke</th><th>Role</th></tr></thead>
                <tbody>
                  {Object.entries(witnesses).slice(0,9).map(([n,w])=>(
                    <tr key={n} className={"st-"+w.state}>
                      <td><b>{n}</b></td>
                      <td>{w.state}</td>
                      <td>{w.conf>0?w.conf.toFixed(2):"—"}</td>
                      <td>{w.last}</td>
                      <td>{w.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="d6-d-conf">Composite source confidence on this dossier: <b>{c.srcConf.toFixed(2)}</b>. Per doctrine, sizing scales with this number, not with score.</p>
            </section>
          </article>
        </main>
      )}

      {view === "beats" && (
        <main className="d6-beats-page">
          <SectionFlag sectionKey="beats" title="The Beats" kicker="FEATURE · LANES & METHODS" dateline="What each desk hunts for, and what it refuses" />
          <button className="d6-back" onClick={()=>goView("front")}>‹ Back to Front Page</button>
          <header className="d6-page-h">
            <p className="d6-deck">Each lane is a column with a named author, a method, and a list of witnesses it relies on. Bloat comes from confusing one signal with edge — the doctrine demands combination.</p>
          </header>
          {STRATEGIES.map(s=>{
            const lane = D6_LANES.find(l=>l.id===s.id);
            return (
            <article key={s.id} className="d6-beat">
              <header>
                <span className="d6-byline">Lane {s.lane} · Horizon {s.horizon}{lane?` · ${lane.status}`:""}</span>
                <h3>{s.name}</h3>
              </header>
              <p className="d6-beat-lede">{s.hunts}</p>
              <div className="d6-beat-grid">
                <div><span>Method</span><p>{s.combo}</p></div>
                <div><span>Inputs</span><p>{s.inputs}</p></div>
                <div><span>Blocks today</span><p>{s.blocks}</p></div>
                <div><span>Bloat we refuse</span><p>{s.bloat}</p></div>
                <div><span>Firing today</span><p>{s.top.length?s.top.join(", "):"— no fire —"}</p></div>
                <div><span>Status</span><p>{s.id==="bsg"?"Dark — Bitquery quota":s.id==="fcd"?"Half-conviction — Coinalyze blocked":"Active"}</p></div>
              </div>
              {lane && (
                <div className="d6-beat-exec">
                  <div><span>Capital used</span><b>{lane.used.toFixed(2)}R</b></div>
                  <div><span>Capital cap</span><b>{lane.budget.toFixed(1)}R</b></div>
                  <div><span>Headroom</span><b>{(lane.budget-lane.used).toFixed(2)}R</b></div>
                  <div><span>Names live</span><b>{lane.names}</b></div>
                  <div><span>Lane P&L</span><b className={lane.pnl>=0?"up":"dn"}>{lane.pnl>=0?"+":""}{lane.pnl.toFixed(2)}R</b></div>
                  <div><span>Hit rate (90d)</span><b>{s.id==="pls"?"58%":s.id==="tpa"?"61%":s.id==="sg"?"49%":s.id==="fcd"?"54%":s.id==="alb"?"52%":"—"}</b></div>
                  <div><span>Avg R won</span><b>{s.id==="pls"?"+1.40":s.id==="tpa"?"+1.20":s.id==="sg"?"+1.80":s.id==="fcd"?"+0.90":s.id==="alb"?"+1.10":"—"}</b></div>
                  <div><span>Avg R lost</span><b>{s.id==="pls"?"−0.60":s.id==="tpa"?"−0.55":s.id==="sg"?"−0.80":s.id==="fcd"?"−0.50":s.id==="alb"?"−0.55":"—"}</b></div>
                </div>
              )}
            </article>
          );})}
        </main>
      )}



      {view === "book" && sub === "live" && (
        <main className="d6-exec">
          <SectionFlag sectionKey="book" title="The Book" kicker="SECTION B · LEDGER" dateline="Live · Wed 28 Apr · 14:32 ET" />
          <header className="d6-page-h">
            <p className="d6-deck">What's actually happening right now: open positions, staged orders, lane budgets, killswitch state. Reasoning is upstream; this is what goes to the venue.</p>
          </header>

          <section className="d6-exec-summary">
            <div><span>Equity</span><b>$250,000</b></div>
            <div><span>Risk per R</span><b>$1,250 · 50bps</b></div>
            <div><span>Capital deployed</span><b>{totalUsed.toFixed(2)}R · ${(totalUsed*1250).toLocaleString()}</b></div>
            <div><span>Doctrine cap</span><b>{totalBudget.toFixed(1)}R</b></div>
            <div><span>Day</span><b className={dayPnl>=0?"up":"dn"}>{dayPnl>=0?"+":""}{dayPnl.toFixed(2)}R</b></div>
            <div><span>Week</span><b className="up">+3.4R</b></div>
            <div><span>MTD</span><b className="up">+11.2R</b></div>
            <div><span>Killswitch</span><b className="ok">ARMED · clear</b></div>
          </section>

          <section className="d6-exec-section">
            <h3>Open Book</h3>
            <table className="d6-exec-tbl">
              <thead><tr><th>Sym</th><th>Side</th><th>Lane</th><th>Size</th><th>Entry</th><th>Last</th><th>Stop</th><th>T1</th><th>T2</th><th>Hold</th><th>Venue</th><th>P&L</th><th>Action</th></tr></thead>
              <tbody>
                {D6_BOOK.filter(p=>p.size>0).map(p=>{
                  const coin = COINS.find(c=>c.sym===p.sym);
                  return (
                  <tr key={p.sym}>
                    <td data-label="Sym" className="sym">{p.sym}</td>
                    <td data-label="Side">{p.side}</td>
                    <td data-label="Lane">{coin?STRATEGIES.find(s=>s.name===coin.strat)?.lane:"—"}</td>
                    <td data-label="Size">{p.size.toFixed(2)}R</td>
                    <td data-label="Entry">${p.entry}</td>
                    <td data-label="Last">${p.last}</td>
                    <td data-label="Stop" className="dn">${p.stop}</td>
                    <td data-label="T1" className="up">${p.t1}</td>
                    <td data-label="T2" className="up">${p.t2}</td>
                    <td data-label="Hold">{p.hold}</td>
                    <td data-label="Venue">{p.venue}</td>
                    <td data-label="P&L" className={p.pnlR>=0?"up":"dn"}>{p.pnlR>=0?"+":""}{p.pnlR.toFixed(2)}R</td>
                    <td data-label="Action"><button className="d6-exec-act">Manage</button></td>
                  </tr>
                );})}
              </tbody>
            </table>
          </section>

          <section className="d6-exec-section">
            <h3>Staged Orders · awaiting trigger</h3>
            <table className="d6-exec-tbl">
              <thead><tr><th>Sym</th><th>Lane</th><th>Posture</th><th>Size</th><th>Trigger</th><th>Stop</th><th>T1</th><th>Venue</th><th>Source conf</th><th>Action</th></tr></thead>
              <tbody>
                {COINS.filter(x=>["STARTER","ATTACK","HARD ATTACK","PROOF CHASE"].includes(x.posture) && !D6_BOOK.find(p=>p.sym===x.sym && p.size>0)).map(x=>{
                  const t = buildTicket(x);
                  return (
                    <tr key={x.sym}>
                      <td data-label="Sym" className="sym">{x.sym}</td>
                      <td data-label="Lane">{STRATEGIES.find(s=>s.name===x.strat)?.lane}</td>
                      <td data-label="Posture" className={"post p-"+x.posture.toLowerCase().replace(/\s/g,"-")}>{x.posture}</td>
                      <td data-label="Size">{t.r.toFixed(2)}R</td>
                      <td data-label="Trigger">${(x.price*0.995).toFixed(x.price<1?4:2)}</td>
                      <td data-label="Stop" className="dn">${t.stop}</td>
                      <td data-label="T1" className="up">${t.t1}</td>
                      <td data-label="Venue" className="trunc">{t.venue}</td>
                      <td data-label="Source conf">{x.srcConf.toFixed(2)}</td>
                      <td data-label="Action"><button className="d6-exec-act primary">Stage</button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>

          <section className="d6-exec-section">
            <h3>Killswitch State</h3>
            <ul className="d6-killlist">
              <li className="ok"><b>Day P&L</b><span>+0.91R</span><i>floor −2.0R · clear</i></li>
              <li className="ok"><b>Composite source confidence</b><span>0.81</span><i>floor 0.65 · clear</i></li>
              <li className="ok"><b>Honeypot trips on book</b><span>0</span><i>any trip → market exit</i></li>
              <li className="warn"><b>Witness blocks</b><span>4</span><i>BirdEye, Bitquery×2, Coinalyze · sizing tax applied</i></li>
              <li className="ok"><b>Lane saturation</b><span>{Math.round(totalUsed/totalBudget*100)}%</span><i>cap 100% · clear</i></li>
              <li className="ok"><b>Drawdown (week)</b><span>−1.8R</span><i>halt at −5R · clear</i></li>
            </ul>
          </section>
        </main>
      )}

      {view === "book" && sub === "holdings" && (
        <main className="d6-book d6-book-second">
          <SectionFlag sectionKey="book" title="The Book · Holdings" kicker="SECTION B · LEDGER" dateline="As of 14:32 ET · reconciled to fills" />
          <header className="d6-page-h">
            <div>
              <p className="d6-deck">Holdings, ledger, lane verdict per position. The desk's accounts. Reconciled to fills, not screens.</p>
            </div>
            <div className="d6-book-summary">
              <div><span>Open positions</span><b>{D6_BOOK.filter(p=>p.size>0).length}</b></div>
              <div><span>Capital deployed</span><b>${(D6_BOOK.reduce((a,p)=>a+(p.usdSize||0),0)/1000).toFixed(1)}k</b></div>
              <div><span>Open P&L</span><b className={D6_BOOK.reduce((a,p)=>a+p.pnlR,0)>=0?"up":"dn"}>{D6_BOOK.reduce((a,p)=>a+p.pnlR,0)>=0?"+":""}{D6_BOOK.reduce((a,p)=>a+p.pnlR,0).toFixed(2)}R</b></div>
              <div><span>Closed today</span><b className="up">+2.67R</b></div>
              <div><span>Win rate · 30d</span><b>62.4%</b></div>
              <div><span>Avg slip · entry</span><b>34 bps</b></div>
            </div>
          </header>

          <section className="d6-bk-section">
            <div className="d6-bk-section-h">
              <h3>Holdings · live</h3>
              <span>Per-name: avg buy, current, slippage on entry, unrealized P&L, 8-tick trend, what the research lane says about the position right now</span>
            </div>
            <div className="d6-bk-cards">
              {D6_BOOK.map((p,i)=>{
                const isWatch = p.size === 0;
                const pctMove = p.entry ? ((p.last - p.entry) / p.entry * 100) : 0;
                const min = Math.min(...p.trend), max = Math.max(...p.trend), rng = max-min || 1;
                const pts = p.trend.map((v,j)=>`${(j/(p.trend.length-1))*100},${100-((v-min)/rng)*100}`).join(" ");
                const trendUp = p.trend[p.trend.length-1] > p.trend[0];
                return (
                <article key={p.sym} className={"d6-bk-card tone-"+p.laneTone+(isWatch?" watch":"")}>
                  <header className="d6-bk-h">
                    <div className="d6-bk-h-l">
                      <h4>{p.sym}</h4>
                      <span className={"d6-bk-side side-"+p.side.toLowerCase()}>{p.side}</span>
                      {!isWatch && <span className="d6-bk-size">{p.size.toFixed(2)}R</span>}
                    </div>
                    <div className="d6-bk-h-r">
                      <span className="d6-bk-lane">{p.lane} · {p.laneName}</span>
                    </div>
                  </header>

                  {!isWatch && (
                  <div className="d6-bk-grid">
                    <div className="d6-bk-cell">
                      <span>Avg buy</span>
                      <b>{p.entry < 1 ? p.entry.toFixed(4) : p.entry.toFixed(2)}</b>
                      <i>{p.qty.toLocaleString()} {p.sym}</i>
                    </div>
                    <div className="d6-bk-cell">
                      <span>Current</span>
                      <b className={pctMove>=0?"up":"dn"}>{p.last < 1 ? p.last.toFixed(4) : p.last.toFixed(2)}</b>
                      <i>{pctMove>=0?"+":""}{pctMove.toFixed(2)}%</i>
                    </div>
                    <div className="d6-bk-cell">
                      <span>Slippage</span>
                      <b>{p.slipBps} bps</b>
                      <i>fees ${p.feesUsd}</i>
                    </div>
                    <div className="d6-bk-cell">
                      <span>P&L</span>
                      <b className={p.pnlR>=0?"up":"dn"}>{p.pnlR>=0?"+":""}{p.pnlR.toFixed(2)}R</b>
                      <i>${(p.pnlR*1250).toFixed(0)}</i>
                    </div>
                    <div className="d6-bk-cell">
                      <span>Stop / T1 / T2</span>
                      <b className="sm">{p.stop < 1 ? p.stop.toFixed(4) : p.stop.toFixed(2)} <em>·</em> {p.t1 < 1 ? p.t1.toFixed(4) : p.t1.toFixed(2)} <em>·</em> {p.t2 < 1 ? p.t2.toFixed(4) : p.t2.toFixed(2)}</b>
                      <i>{p.venue} · held {p.hold}</i>
                    </div>
                    <div className="d6-bk-cell trend">
                      <span>Trend · 8 ticks</span>
                      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={"d6-bk-spark "+(trendUp?"up":"dn")}>
                        <polyline points={pts} fill="none" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
                        <line x1="0" y1={100-((p.entry-min)/rng)*100} x2="100" y2={100-((p.entry-min)/rng)*100} strokeDasharray="2,2" strokeWidth="1" vectorEffect="non-scaling-stroke" className="entry-line" />
                      </svg>
                      <i>dashed · entry</i>
                    </div>
                  </div>
                  )}

                  {isWatch && (
                  <div className="d6-bk-watch">
                    <span>WATCH</span>
                    <p>No size. Last seen {p.last.toFixed(2)}. Re-evaluate per lane verdict below.</p>
                  </div>
                  )}

                  <footer className="d6-bk-foot">
                    <div className="d6-bk-verdict">
                      <span className="d6-kicker">{p.lane} verdict</span>
                      <p>{p.laneVerdict}</p>
                    </div>
                    <div className="d6-bk-action">
                      <span className="d6-kicker">Action</span>
                      <p><b>{p.laneAction.split("·")[0].trim()}</b> · {p.laneAction.split("·").slice(1).join("·").trim()}</p>
                    </div>
                  </footer>
                </article>
              );})}
            </div>
          </section>

          <div className="d6-rule-thin" />
        </main>
      )}

      {view === "book" && sub === "ledger" && (
        <main className="d6-book d6-book-ledger">
          <SectionFlag sectionKey="book" title="The Book · Ledger" kicker="SECTION B · LEDGER" dateline="Last 30 sessions · audit trail" />
          <header className="d6-page-h">
            <div>
              <p className="d6-deck">Every fill, every refusal. Witness cited at decision time. R-multiple realized at close. The audit trail.</p>
            </div>
            <div className="d6-book-summary">
              <div><span>30d trades</span><b>184</b></div>
              <div><span>Wins</span><b className="up">115</b></div>
              <div><span>Losses</span><b className="dn">52</b></div>
              <div><span>Refusals</span><b>17</b></div>
              <div><span>Net 30d</span><b className="up">+24.6R</b></div>
              <div><span>Net 30d $</span><b className="up">+$30,750</b></div>
            </div>
          </header>

          <section className="d6-bk-section">
            <div className="d6-bk-section-h">
              <h3>Trade Ledger · 12 most recent</h3>
              <span>Every fill, every refusal. Witness cited at decision time. R-multiple realized at close. The audit trail.</span>
            </div>
            <table className="d6-bk-ledger">
              <thead>
                <tr>
                  <th>ID</th><th>Time</th><th>Sym</th><th>Side</th><th>Qty</th><th>Price</th>
                  <th>Fees $</th><th>Slip bps</th><th>Lane</th><th>Witness</th>
                  <th>R in</th><th>R out</th><th>Status</th><th className="note">Note</th>
                </tr>
              </thead>
              <tbody>
                {D6_TRADES.map(t=>(
                  <tr key={t.id} className={"st-"+t.status.toLowerCase().replace(/\./g,"")}>
                    <td data-label="ID" className="id">{t.id}</td>
                    <td data-label="Time" className="ts">{t.ts}</td>
                    <td data-label="Symbol" className="sym">{t.sym}</td>
                    <td data-label="Side" className={"side side-"+t.side.toLowerCase()}>{t.side}</td>
                    <td data-label="Qty">{t.qty ? t.qty.toLocaleString() : "—"}</td>
                    <td data-label="Price">{t.px === null ? "—" : t.px < 1 ? t.px.toFixed(4) : t.px.toFixed(2)}</td>
                    <td data-label="Fees $">{t.fees || "—"}</td>
                    <td data-label="Slip bps">{t.slip || "—"}</td>
                    <td data-label="Lane" className="lane">{t.lane}</td>
                    <td data-label="Witness" className="wit">{t.wit}</td>
                    <td data-label="R in">{t.rIn === null ? "—" : t.rIn.toFixed(2)}</td>
                    <td data-label="R out" className={t.rOut === null ? "" : (t.rOut > 0 ? "up" : t.rOut < 0 ? "dn" : "")}>
                      {t.rOut === null ? "—" : t.rOut === 0 ? "0" : (t.rOut > 0 ? "+" : "") + t.rOut.toFixed(2)}
                    </td>
                    <td data-label="Status" className={"status st-"+t.status.toLowerCase().replace(/\./g,"")}>{t.status}</td>
                    <td data-label="Note" className="note">{t.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <footer className="d6-bk-ledger-foot">
              <div><span>30d trades</span><b>184</b></div>
              <div><span>Wins</span><b className="up">115</b></div>
              <div><span>Losses</span><b className="dn">52</b></div>
              <div><span>Refusals</span><b>17</b></div>
              <div><span>Avg R per win</span><b>+1.34R</b></div>
              <div><span>Avg R per loss</span><b>−0.82R</b></div>
              <div><span>Net 30d</span><b className="up">+24.6R</b></div>
              <div><span>Net 30d $</span><b className="up">+$30,750</b></div>
            </footer>
          </section>
        </main>
      )}

      {view === "terminal" && sub === "universe" && (
        <main className="d6-terminal">
          <SectionFlag sectionKey="terminal" title="The Appendix · Terminal" kicker="SECTION C · REFERENCE" dateline="32 names tracked · sortable" />
          <button className="d6-back" onClick={()=>goView("front")}>‹ Back to Front Page</button>
          <header className="d6-page-h">
            <p className="d6-deck">The full universe with reasoning attached. Every score is decomposed; every name carries the strongest signal for it and the strongest signal against it. You come here to dig, not to decide.</p>
          </header>

          <div className="d6-term-legend">
            <div><span>Δ</span><i>24h price change shown · hover for 7d / 30d</i></div>
            <div><span>Score</span><i>strategy fit · combo agreement · proof depth · source-conf — hover any score for the breakdown</i></div>
            <div><span>Final</span><i>score × √(source confidence). Sizing scales with this, not raw score.</i></div>
            <div><span>Posture</span><i>HARD ATTACK 1.5R · ATTACK 1.0R · STARTER 0.5R · PROOF CHASE 0.25R · WATCH/QUIET 0R · BLOCKED locked</i></div>
          </div>

          <table className="d6-tbl wide">
            <thead><tr>{[
              "№","Sym","Chain","Px","Δ","Mcap $M","Liq $M","V/L","FDV/L",
              "Score","Final","Posture","R-size",
              "Strongest FOR","Strongest AGAINST","Why this score"
            ].map(x=><th key={x}>{x}</th>)}</tr></thead>
            <tbody>{COINS.map((x,i)=>{
              const t = buildTicket(x);
              const final = Math.round(x.score * Math.sqrt(x.srcConf));
              const reason =
                x.sym==="PNDLE" ? "Strategy 91 (real liq+listing path) × combo 78 (3 signals agree) × proof 88 (clean) — would be 84+ but Bitquery quota costs ~6pts in source-conf tax." :
                x.sym==="ZRO2"  ? "Strategy 84, but combo 72 because BirdEye holders are unverifiable — score capped, posture forced to STARTER. Recovers if BirdEye returns clean." :
                x.sym==="MNDR"  ? "Strategy 76 (3 tier-2 venues confirmed), combo 69 (path + coverage lag), proof 82 (clean Etherscan). No witness blocks — full conviction." :
                x.sym==="BLOOP" ? "Score irrelevant: Honeypot.is FAIL on sell. Hard-block override. The only thing this row earns is the entry in the corrections box." :
                x.sym==="AVRO"  ? "Three crowding signals agree (funding, OI, L/S) but Coinalyze auth-failed for liquidation history — combo capped at 64, posture forced to WATCH." :
                x.sym==="GRD"   ? "Bridge flow is real, but DEX-to-DEX spread suggests inefficiency, not migration. Need Etherscan source verify before any size." :
                x.sym==="HLN"   ? "Fast clean hard gates on a fresh Raydium pair, but BirdEye blocked = holders unverifiable. STARTER until proof returns." :
                                  "No active strategy fire. Clean proof but no edge surface — appears in universe, not in slate.";
              const bestFor = x.hits[0] ? x.hits[0].replace(/_/g," ") : "—";
              const bestAgainst = x.misses[0] ? x.misses[0].replace(/_/g," ") : "—";
              return (
              <tr key={x.sym} onClick={()=>{setSel(i);setView("dossier");}}>
                <td>{i+1}</td>
                <td className="sym">{x.sym}<small className="sub">{x.name}</small></td>
                <td>{x.chain}</td>
                <td>${fmt(x.price,4)}</td>
                <td className={"perf-cell "+(x.m24>=0?"up":"dn")}>
                  {pct(x.m24)}
                  <div className="d6-cell-pop">
                    <div><span>24h</span><b className={x.m24>=0?"up":"dn"}>{pct(x.m24)}</b></div>
                    <div><span>7d</span><b className={x.m7d>=0?"up":"dn"}>{pct(x.m7d)}</b></div>
                    <div><span>30d</span><b className={x.m30d>=0?"up":"dn"}>{pct(x.m30d)}</b></div>
                  </div>
                </td>
                <td>{fmt(x.mcap,0)}</td>
                <td>{x.liq.toFixed(1)}</td>
                <td>{(x.vol/x.liq).toFixed(1)}x</td>
                <td>{(x.fdv/x.liq).toFixed(0)}x</td>
                <td className={"sc score-cell "+(x.score>=75?"hot":x.score>=60?"warm":"cool")}>
                  {x.score}
                  <div className="d6-cell-pop wide">
                    <div><span>Strategy fit</span><b>{x.stratScore||"—"}</b></div>
                    <div><span>Combo agreement</span><b>{x.comboScore||"—"}</b></div>
                    <div><span>Proof depth</span><b>{x.proofScore||"—"} <i className={"p-"+x.proof.toLowerCase()}>{x.proof}</i></b></div>
                    <div><span>Source confidence</span><b>{x.srcConf.toFixed(2)}</b></div>
                  </div>
                </td>
                <td className={"sc final "+(final>=70?"hot":final>=50?"warm":"cool")}>{final}</td>
                <td className={"post p-"+x.posture.toLowerCase().replace(/\s/g,"-")}>{x.posture}</td>
                <td className="rsize">{t.r>0?t.r.toFixed(2)+"R":"—"}</td>
                <td className="for-cell">✓ {bestFor}</td>
                <td className="against-cell">✗ {bestAgainst}</td>
                <td className="reason">{reason}</td>
              </tr>
            );})}</tbody>
          </table>

          <section className="d6-term-method">
            <header><h4>How scores are built</h4><span>The doctrine in one paragraph</span></header>
            <div className="d6-term-method-grid">
              <div>
                <span>1 · Strategy fit</span>
                <p>Does the name match a named lane? Lane 6 wants real liq growth + tier-2 path; lane 21 wants pump-graduation with revoked authority. No fit, no score.</p>
              </div>
              <div>
                <span>2 · Combo agreement</span>
                <p>Demands ≥3 independent signals concur. One signal is noise. Two is a coincidence. Three is a thesis. Funding alone is never a trade.</p>
              </div>
              <div>
                <span>3 · Proof depth</span>
                <p>Hard gates (GoPlus, Honeypot.is) are pass/fail. Soft gates (holder distribution, deployer history) cost score when blocked, never produce false positives.</p>
              </div>
              <div>
                <span>4 · Source confidence</span>
                <p>Composite of every witness this dossier cited, weighted by role and freshness. Sizing scales with √conf — a name with 0.49 conf gets 70% the position of one at 1.00.</p>
              </div>
              <div>
                <span>5 · Missing proof tax</span>
                <p>For each witness in quota-blocked / auth-failed / no-key state, we deduct from final score and cap posture. The deduction is permanent until the witness returns.</p>
              </div>
              <div>
                <span>6 · Posture mapping</span>
                <p>Final ≥ 75 → ATTACK / HARD ATTACK. 60–74 → STARTER. 50–59 → PROOF CHASE. &lt;50 → WATCH / QUIET. Hard-gate fail → BLOCKED, regardless of score.</p>
              </div>
            </div>
          </section>
        </main>
      )}

      {view === "terminal" && sub === "map" && (
        <main className="d6-map">
          <SectionFlag sectionKey="terminal" title="The War Room" kicker="SECTION C · ATLAS" dateline="Where to hunt before what to buy" />
          <header className="d6-page-h">
            <p className="d6-deck">Where to hunt, before what to buy. The desk's spatial map: chains across, conviction up. Read it like terrain — hot zones earn risk, dark zones cost us nothing to ignore.</p>
          </header>

          {/* === LEGEND + CHAIN STATUS STRIP === */}
          <section className="d6-wr-status">
            {[
              {ch:"SOL",  st:"ATTACK",        cls:"hot",   tag:"Hunt aggressively", lanes:"L1 · L4 · L6", note:"Activity rotation paying. Quotas green. Best edge today."},
              {ch:"BASE", st:"HUNT",          cls:"warm",  tag:"Selective entries", lanes:"L1 · L6",      note:"AERO holders accruing real fees. Memes frothy — gate hard."},
              {ch:"ETH",  st:"WATCH",         cls:"cool",  tag:"Late-stage only",   lanes:"L4 · L7",      note:"Tier-1 unlocks pacing the lane. Funding-dislocation patient."},
              {ch:"ARB",  st:"WATCH",         cls:"cool",  tag:"Proof-chase only",  lanes:"L7",           note:"GRD migration unproven. Sized 0.4R cap until liquidity confirms."},
              {ch:"BSC",  st:"DARK",          cls:"dark",  tag:"Do not trade",      lanes:"—",            note:"Bitquery quota blocked since 04:52 UTC. We don't trade what we can't prove."},
            ].map(c=>(
              <article key={c.ch} className={"d6-wr-chain s-"+c.cls}>
                <header>
                  <b>{c.ch}</b>
                  <span className="d6-wr-st">{c.st}</span>
                </header>
                <div className="d6-wr-tag">{c.tag}</div>
                <div className="d6-wr-lanes">{c.lanes}</div>
                <p>{c.note}</p>
              </article>
            ))}
          </section>

          {/* === THE MAP — 2D plot of chain × posture === */}
          <section className="d6-wr-map">
            <header className="d6-slate-h">
              <div>
                <h3>The Map</h3>
                <span>Vertical = posture (conviction). Horizontal = chain. Node size = R deployed. Click any name for the dossier.</span>
              </div>
              <div className="d6-wr-legend">
                <span className="d6-wr-dot p-hard"/>HARD ATTACK
                <span className="d6-wr-dot p-attack"/>ATTACK
                <span className="d6-wr-dot p-starter"/>STARTER
                <span className="d6-wr-dot p-proof"/>PROOF CHASE
                <span className="d6-wr-dot p-watch"/>WATCH
                <span className="d6-wr-dot p-quiet"/>QUIET / BLOCKED
              </div>
            </header>

            <div className="d6-wr-plot">
              {/* X axis header */}
              <div className="d6-wr-x">
                {["SOL","BASE","ETH","ARB","BSC"].map(ch => <span key={ch}>{ch}</span>)}
              </div>
              {/* Y axis labels */}
              <div className="d6-wr-y">
                <span>HARD ATTACK</span>
                <span>ATTACK</span>
                <span>STARTER</span>
                <span>PROOF CHASE</span>
                <span>WATCH</span>
                <span>QUIET / BLOCKED</span>
              </div>

              {/* Plot grid */}
              <div className="d6-wr-grid">
                {/* horizontal grid lines */}
                {[0,1,2,3,4,5].map(i=>(<div key={"h"+i} className="d6-wr-hline" style={{top:`${(i+0.5)*16.66}%`}}/>))}
                {/* chain columns */}
                {["SOL","BASE","ETH","ARB","BSC"].map((ch,ci)=>(
                  <div key={ch} className="d6-wr-col" style={{left:`${ci*20}%`, width:"20%"}}/>
                ))}
                {/* nodes */}
                {COINS.map((x,i)=>{
                  const postureRow = {"HARD ATTACK":0,"ATTACK":1,"STARTER":2,"PROOF CHASE":3,"WATCH":4,"QUIET":5,"BLOCKED":5}[x.posture] ?? 5;
                  const chainCol = {"SOL":0,"BASE":1,"ETH":2,"ARB":3,"BSC":4}[x.chain] ?? 0;
                  // jitter inside cell for visual breathing
                  const jx = ((x.rank * 37) % 60) - 30; // -30..+30 % within cell
                  const jy = ((x.rank * 53) % 40) - 20;
                  const pct = (n)=> `${n}%`;
                  const sz = Math.max(46, Math.min(78, 46 + x.score*0.4));
                  const pcls = x.posture==="HARD ATTACK" ? "p-hard" : x.posture==="ATTACK" ? "p-attack" : x.posture==="STARTER" ? "p-starter" : x.posture==="PROOF CHASE" ? "p-proof" : x.posture==="WATCH" ? "p-watch" : "p-quiet";
                  return (
                    <button key={x.sym}
                      className={"d6-wr-node "+pcls}
                      onClick={()=>{ setSel(i); setView("dossier"); }}
                      style={{
                        left: `calc(${chainCol*20 + 10}% + ${jx*0.4}px - ${sz/2}px)`,
                        top:  `calc(${postureRow*16.66 + 8.33}% + ${jy*0.3}px - ${sz/2}px)`,
                        width: sz+"px", height: sz+"px"
                      }}
                      title={`${x.sym} · ${x.chain} · ${x.posture} · score ${x.score}`}
                    >
                      <b>{x.sym}</b>
                      <small>{x.score}</small>
                    </button>
                  );
                })}
              </div>
            </div>

            <footer className="d6-wr-foot">
              <span><b>Reading the map.</b> SOL column is loaded above the line — that is where size goes. BASE has one HARD ATTACK (PNDLE) and one BLOCKED (BLOOP) — we press the first, refuse the second. ETH and ARB stay below STARTER until proof arrives. BSC is empty by design.</span>
            </footer>
          </section>

          {/* === HUNTING GROUND — chain × lane intersections, ranked === */}
          <section className="d6-wr-hunt">
            <header>
              <span className="d6-kicker">Hunting Ground · ranked by today's edge</span>
              <h3>Where to look first.</h3>
              <p>Chain × lane intersections, sorted by edge × source confidence. The desk hunts top-to-bottom. Anything below the cut line gets read tomorrow.</p>
            </header>
            <ol className="d6-wr-hunt-list">
              <li className="hi"><span>1</span><b>SOL × Lane 4 — Solana Graduations</b><i>edge 0.84</i><p>Three names cleared the bonding-curve gate this week. ZRO2 holding starter, two more pending proof. <em>Action: continue starters; press on confirmed graduations only.</em></p></li>
              <li className="hi"><span>2</span><b>BASE × Lane 6 — Protected Liquidity Spring</b><i>edge 0.81</i><p>AERO v3 protected-LP holders accruing real fees w/w. PNDLE pressed; two adjacent v3 farms in scout. <em>Action: press PNDLE; stalk adjacent v3 names.</em></p></li>
              <li><span>3</span><b>SOL × Lane 1 — Microcap Ignition</b><i>edge 0.72</i><p>HLN cleared starter. Activity is paying — but late-cycle risk is real. <em>Action: keep starters tight; no presses without 7d holder accrual.</em></p></li>
              <li><span>4</span><b>ETH × Lane 4 — Tier-1 Pre-Alpha</b><i>edge 0.61</i><p>MNDR sized at attack on unlock-pace + holder concentration. Patient lane. <em>Action: hold MNDR; add only on unlock confirmation.</em></p></li>
              <li className="warn"><span>5</span><b>ETH × Lane 7 — Funding Dislocation</b><i>edge 0.48 · capped</i><p>AVRO half-conviction. Liquidation-history witness (Coinalyze) auth-failed since 22:11 UTC. <em>Action: hold ½; no add until key rotation.</em></p></li>
              <li className="warn"><span>6</span><b>ARB × Lane 7 — Liq Migration</b><i>edge 0.42 · proof-chase</i><p>GRD migration unproven. Sized at proof-chase, 0.4R cap. <em>Action: stalk only; do not size up without DeFiLlama TVL confirm.</em></p></li>
              <li className="cut"><span className="cut-label">— cut line —</span><i>edge &lt; 0.40 reads tomorrow</i></li>
              <li className="dark"><span>×</span><b>BSC × Lane 19 — Launchpad Origin</b><i>dark</i><p>Bitquery quota blocked. ~12 candidates dark. <em>Action: do not trade. Quota resets 00:00 UTC.</em></p></li>
            </ol>
          </section>

          {/* === DOCTRINE FOOTER === */}
          <section className="d6-wr-doctrine">
            <div><span>Why a map</span><p>Lists rank by score. Maps reveal where conviction <em>clusters</em>. Cluster on a chain = the chain is paying. Cluster on a posture row = the doctrine is firing. The map shows both at once.</p></div>
            <div><span>Why hunting ground</span><p>The pipeline is too noisy to read top-down. Ranking chain×lane intersections by edge filters 10,000 names into the six pools that actually deserve our attention this morning.</p></div>
            <div><span>Why a cut line</span><p>The cut isn't laziness — it's discipline. Below 0.40 edge, marginal attention costs us more in misses elsewhere than it earns. Tomorrow these get re-read against new evidence, not the same evidence with more squinting.</p></div>
          </section>
        </main>
      )}

      {view === "diag" && (
        <main className="d6-diag">
          <SectionFlag sectionKey="diag" title="Corrections & Diagnostics" kicker="BACK PAGE · PLUMBING" dateline="Demoted on purpose. Witnesses, keys, jobs, audit." scrollMode />
          <button className="d6-back" onClick={()=>goView("front")}>‹ Back to Front Page</button>
          <p className="d6-deck">Plumbing, deliberately demoted. Runtime, witnesses, keys, training jobs, collect controls.</p>

          {/* WITNESS P&L — every named witness gets attributed P&L. Provenance with consequences. */}
          <section id="sub-witpnl" className="d6-witpnl">
            <header>
              <div>
                <span className="d6-kicker">Witness P&amp;L · QTD · attribution audit</span>
                <h3>Every named witness, scored on what it earned us.</h3>
                <p>If a witness can be cited, it can be billed. We attribute realized P&amp;L to each source proportional to how often it appeared as a hard input on a sized trade. Witnesses that go dark and stay dark cost us the trades we couldn't take. Witnesses that lie cost us more.</p>
              </div>
              <div className="d6-witpnl-totals">
                <div><span>Net witness P&amp;L</span><b className="up">+8.4R</b></div>
                <div><span>Top earner</span><b>DeFiLlama</b></div>
                <div><span>Top cost</span><b className="dn">BirdEye</b></div>
              </div>
            </header>

            <table className="d6-witpnl-tbl">
              <thead><tr>
                <th>Witness</th><th>Role</th><th>State</th><th>Conf</th>
                <th className="num">Trades cited</th><th className="num">Realized R</th>
                <th className="num">Saved R</th><th className="num">Cost R</th>
                <th className="num">Net</th><th>Verdict</th>
              </tr></thead>
              <tbody>
                <tr className="up">
                  <td><b>DeFiLlama</b></td><td>liquidity & TVL truth</td><td className="st-live">live</td><td>0.92</td>
                  <td className="num">87</td><td className="num up">+6.4R</td><td className="num up">+2.1R</td><td className="num">−0.3R</td>
                  <td className="num net up"><b>+8.2R</b></td>
                  <td className="vd"><i>Carries the desk. Keep.</i></td>
                </tr>
                <tr className="up">
                  <td><b>Upbit</b></td><td>Korea premium / global lead</td><td className="st-live">live</td><td>0.88</td>
                  <td className="num">41</td><td className="num up">+3.1R</td><td className="num up">+0.8R</td><td className="num">−0.1R</td>
                  <td className="num net up"><b>+3.8R</b></td>
                  <td className="vd"><i>Cheapest signal we have. Keep.</i></td>
                </tr>
                <tr className="up">
                  <td><b>Honeypot.is</b></td><td>contract sell-side gate</td><td className="st-live">live</td><td>0.95</td>
                  <td className="num">214</td><td className="num">0R</td><td className="num up">+5.6R</td><td className="num">0R</td>
                  <td className="num net up"><b>+5.6R</b></td>
                  <td className="vd"><i>Pure refusal-P&amp;L. Honeypots avoided. Keep.</i></td>
                </tr>
                <tr className="up">
                  <td><b>GoPlus</b></td><td>contract risk</td><td className="st-live">live</td><td>0.90</td>
                  <td className="num">208</td><td className="num">0R</td><td className="num up">+1.9R</td><td className="num">0R</td>
                  <td className="num net up"><b>+1.9R</b></td>
                  <td className="vd"><i>Mostly redundant w/ Honeypot. Keep — cheap.</i></td>
                </tr>
                <tr>
                  <td><b>Coinalyze</b></td><td>derivatives / liquidations</td><td className="st-degraded">degraded</td><td>0.62</td>
                  <td className="num">38</td><td className="num up">+1.4R</td><td className="num">0R</td><td className="num dn">−1.2R</td>
                  <td className="num net"><b>+0.2R</b></td>
                  <td className="vd"><i>Auth-flaky. Cost = trades skipped during outage. Migrate fallback.</i></td>
                </tr>
                <tr className="dn">
                  <td><b>BirdEye</b></td><td>holder distribution</td><td className="st-quota">quota</td><td>0.45</td>
                  <td className="num">52</td><td className="num up">+0.6R</td><td className="num">0R</td><td className="num dn">−2.4R</td>
                  <td className="num net dn"><b>−1.8R</b></td>
                  <td className="vd"><i>Quota-blocked &gt; 30% of session. Cost: capped postures we'd have sized. Replace.</i></td>
                </tr>
                <tr className="dn">
                  <td><b>Bitquery</b></td><td>BSC / launchpad origin</td><td className="st-quota">quota</td><td>0.38</td>
                  <td className="num">29</td><td className="num">0R</td><td className="num up">+0.4R</td><td className="num dn">−1.6R</td>
                  <td className="num net dn"><b>−1.2R</b></td>
                  <td className="vd"><i>Lane 19 dark when it's dark. Replace or self-host indexer.</i></td>
                </tr>
                <tr>
                  <td><b>Tokenomist</b></td><td>unlock schedule</td><td className="st-nokey">no key</td><td>0.00</td>
                  <td className="num">0</td><td className="num">0R</td><td className="num">0R</td><td className="num dn">−0.8R</td>
                  <td className="num net dn"><b>−0.8R</b></td>
                  <td className="vd"><i>We've never had this. Cost = unlock dumps not anticipated. Acquire.</i></td>
                </tr>
                <tr>
                  <td><b>DexScreener</b></td><td>discovery / fresh pairs</td><td className="st-live">live</td><td>0.78</td>
                  <td className="num">61</td><td className="num up">+1.2R</td><td className="num up">+0.3R</td><td className="num">−0.2R</td>
                  <td className="num net up"><b>+1.3R</b></td>
                  <td className="vd"><i>Workhorse for surfacing. Keep.</i></td>
                </tr>
                <tr>
                  <td><b>Etherscan</b></td><td>deployer / verification</td><td className="st-live">live</td><td>0.96</td>
                  <td className="num">142</td><td className="num up">+0.4R</td><td className="num up">+0.6R</td><td className="num">0R</td>
                  <td className="num net up"><b>+1.0R</b></td>
                  <td className="vd"><i>Cheap, reliable, boring. Keep forever.</i></td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="4"><b>Totals · 10 named witnesses</b></td>
                  <td className="num">872 cites</td>
                  <td className="num up">+13.1R</td>
                  <td className="num up">+11.7R</td>
                  <td className="num dn">−6.6R</td>
                  <td className="num net up"><b>+8.4R</b></td>
                  <td><i>Net of every named source. The plumbing is the desk.</i></td>
                </tr>
              </tfoot>
            </table>

            <div className="d6-witpnl-method">
              <div><span>Realized R</span><i>P&amp;L on trades where this witness was a hard input. Shared credit across witnesses cited together, weighted by role.</i></div>
              <div><span>Saved R</span><i>Refusal-P&amp;L. The trade we didn't take because this witness said no, multiplied by the realized move on that name over the next 7d.</i></div>
              <div><span>Cost R</span><i>Trades we skipped or sized down because this witness was dark, where the name later moved in our favor. The price of an outage.</i></div>
              <div><span>Net</span><i>Realized + Saved − Cost. A witness with a negative number is on the replacement list, not the audit list.</i></div>
            </div>
          </section>

          <div className="d6-rule-thin" />

          {/* AUDIT LOG — the running log of decisions and refusals, time-stamped, with the witnesses cited. */}
          <section id="sub-audit" className="d6-auditlog">
            <header className="d6-slate-h">
              <div>
                <span className="d6-kicker">Audit Log · last 24h · decisions and refusals</span>
                <h3>What we did, when, and which witnesses spoke for it.</h3>
                <p>Append-only. Every staged order, every refusal, every kill-switch trip, time-stamped, with the named witnesses that produced the decision. The audit trail is the doctrine made permanent.</p>
              </div>
            </header>
            <ol className="d6-audit-list">
              <li><time>14:31:08</time><b>STAGE</b> <span className="sym">PEPE</span> · attack 0.84R · DeFiLlama+Upbit confirm · staged for trigger 0.00000821</li>
              <li><time>14:24:51</time><b className="dn">REFUSE</b> <span className="sym">CYBER</span> · honeypot trip on GoPlus · auto-flatten · saved 0.6R</li>
              <li><time>14:11:02</time><b>FILL</b> <span className="sym">SOL</span> · 0.41R @ $187.20 · slip 31bps · Upbit lead +1.4%</li>
              <li><time>13:58:17</time><b className="dn">REFUSE</b> <span className="sym">JUP</span> · TVL drift −18% in 6h · DeFiLlama witness blocked sizing</li>
              <li><time>13:42:33</time><b>SCALE</b> <span className="sym">WIF</span> · +0.3R · breadth confirm on 5/8 majors · DeFiLlama+Coinalyze</li>
              <li><time>12:55:04</time><b className="dn">KILL</b> <span className="sym">DOGE</span> · day floor proximity · Coinalyze derivative liquidation surge · trimmed to 0.5R</li>
              <li><time>11:12:48</time><b>STAGE</b> <span className="sym">BONK</span> · proof chase · 4 keyed witnesses confirmed · staged</li>
              <li><time>10:30:00</time><b>OPEN</b> <span className="sym">ETH</span> · 0.6R @ $2,840 · regime switch confirmed · DeFiLlama TVL +2.1%</li>
            </ol>
            <footer className="d6-audit-foot">
              <span>Older entries: <u>export full audit · CSV</u></span>
              <span>Reconciled to fills · 14:32 ET</span>
            </footer>
          </section>

          <div id="sub-plumbing" className="d6-diag-grid">
            <section><h4>Runtime</h4><dl><div><dt>Uptime</dt><dd>14h 22m</dd></div><div><dt>Cache age</dt><dd>12s</dd></div><div><dt>Last collect</dt><dd>06:42 UTC</dd></div><div><dt>Cloud train</dt><dd className="ok">Healthy</dd></div></dl></section>
            <section><h4>Witnesses</h4>
              <ul className="d6-wit-list">{Object.entries(witnesses).map(([n,w])=>(
                <li key={n} className={"st-"+w.state}><b>{n}</b><span>{w.state}</span><small>{w.last}</small></li>
              ))}</ul>
            </section>
            <section><h4>Collect</h4><div className="d6-coll"><button>Keyed sweep</button><button>Quota probe</button><button>Production proof</button><button>Re-train scoring</button></div></section>
          </div>
        </main>
      )}

      {hoverWit && (
        <div className="d6-witness-pop">
          <div className="d6-kicker">Witness</div>
          <b>{hoverWit}</b>
          <span className={"st-"+witnesses[hoverWit].state}>{witnesses[hoverWit].state}</span>
          <small>{witnesses[hoverWit].role}</small>
          <small>Confidence {witnesses[hoverWit].conf.toFixed(2)} · last spoke {witnesses[hoverWit].last}</small>
        </div>
      )}

      {/* PROVENANCE DRAWER — the doctrine made physical. Every drillable value lands here. */}
      {prov && PROV[prov] && (() => {
        const p = PROV[prov];
        const w = witnesses[p.witness] || {};
        const series = p.series || [];
        const min = series.length ? Math.min(...series) : 0;
        const max = series.length ? Math.max(...series) : 1;
        const range = max - min || 1;
        const path = series.map((v,i) => {
          const x = (i/(series.length-1||1)) * 100;
          const y = 100 - ((v - min) / range) * 100;
          return (i===0?"M":"L") + x.toFixed(1) + " " + y.toFixed(1);
        }).join(" ");
        return (
          <>
            <div className="d6-prov-scrim" onClick={()=>setProv(null)} />
            <aside className="d6-prov" role="dialog" aria-label={`Provenance: ${p.label}`}>
              <header className="d6-prov-h">
                <div>
                  <span className="d6-kicker">Provenance · {p.label}</span>
                  <h4>{p.val}</h4>
                  {p.delta && <i className="d6-prov-delta">{p.delta}</i>}
                </div>
                <button className="d6-prov-close" onClick={()=>setProv(null)} aria-label="Close">×</button>
              </header>

              <section className="d6-prov-sect">
                <span className="d6-kicker">Source</span>
                <div className="d6-prov-row"><b>{p.source}</b><i>via {p.witness}</i></div>
                <div className={"d6-prov-witness st-"+(w.state||"unknown")}>
                  <span className="d6-prov-dot" />
                  <div>
                    <b>{p.witness}</b>
                    <i>{w.state||"unknown"} · {w.role||""}</i>
                    <small>{p.fetched}{w.conf!=null && <> · conf {w.conf.toFixed(2)}</>}</small>
                  </div>
                </div>
              </section>

              {series && series.length>0 && (
                <section className="d6-prov-sect">
                  <span className="d6-kicker">Series · last 10 prints</span>
                  <div className="d6-prov-spark">
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                      <path d={path} fill="none" stroke="currentColor" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
                      <path d={path + ` L 100 100 L 0 100 Z`} fill="currentColor" opacity="0.08" />
                    </svg>
                    <div className="d6-prov-spark-meta">
                      <span>min {typeof min==="number"?min.toLocaleString():min}</span>
                      <span>max {typeof max==="number"?max.toLocaleString():max}</span>
                      <span>now <b>{series[series.length-1]?.toLocaleString?.() ?? series[series.length-1]}</b></span>
                    </div>
                  </div>
                </section>
              )}

              <section className="d6-prov-sect">
                <span className="d6-kicker">Rule · how this is classified</span>
                <p>{p.rule}</p>
              </section>

              {p.prior && (
                <section className="d6-prov-sect">
                  <span className="d6-kicker">Prior · what's happened before</span>
                  <p>{p.prior}</p>
                </section>
              )}

              <footer className="d6-prov-f">
                <button onClick={()=>setProv(null)}>Close · Esc</button>
                <span>Doctrine: no terminal values. Every number opens its receipts.</span>
              </footer>
            </aside>
          </>
        );
      })()}

      {/* DEFINITION DRAWER — every key state word on the surface opens its full
          context here. Doctrine: no terminal labels; every name on the page
          must answer "what does this mean, what are the alternatives, what
          happens next." */}
      {defs && (() => {
        const d = DEFS[defs];
        if (!d) return null;
        return (
          <>
            <div className="d6-prov-scrim" onClick={()=>setDefs(null)} />
            <aside className={"d6-prov d6-defs def-"+defs} role="dialog" aria-label={`Definition: ${d.title}`}>
              <header className="d6-prov-h">
                <div>
                  <span className="d6-kicker">{d.kicker}</span>
                  <h4>{d.title}</h4>
                  <i className="d6-prov-delta">{d.lede}</i>
                </div>
                <button className="d6-prov-close" onClick={()=>setDefs(null)} aria-label="Close">×</button>
              </header>

              <section className="d6-prov-sect">
                <span className="d6-kicker">What this means</span>
                <p>{d.what}</p>
              </section>

              <section className="d6-prov-sect">
                <span className="d6-kicker">How it's measured · today's inputs</span>
                <ul className="d6-defs-list">
                  {d.criteria.map(([k,v],i)=>(
                    <li key={i}><b>{k}</b><span>{v}</span></li>
                  ))}
                </ul>
              </section>

              <section className="d6-prov-sect">
                <span className="d6-kicker">The ladder · all states</span>
                <ul className="d6-defs-ladder">
                  {d.ladder.map(([k,v],i)=>(
                    <li key={i} className={v.toLowerCase().includes("today") ? "on" : ""}>
                      <b>{k}</b><span>{v}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="d6-prov-sect">
                <span className="d6-kicker">What changes next</span>
                <p>{d.next}</p>
              </section>

              <section className="d6-prov-sect">
                <span className="d6-kicker">Doctrine</span>
                <p><i>{d.doctrine}</i></p>
              </section>

              <footer className="d6-prov-f">
                <button onClick={()=>setDefs(null)}>Close · Esc</button>
                <span>Three minutes. Drill any word. Walk away knowing the system.</span>
              </footer>
            </aside>
          </>
        );
      })()}

      {/* TWEAKS — three expressive controls that reshape the FEEL of the paper.
          Each one is a doctrine choice, not a pixel knob. */}
      {window.TweaksPanel && (
        <window.TweaksPanel title="Tweaks · the paper's posture">
          <window.TweakSection title="Edition" hint="The operator's mood. Paper temperature, glyph rule, and the dateline's tone all flip together.">
            <window.TweakRadio
              value={tweaks.edition}
              onChange={(v)=>setTweak("edition", v)}
              options={[
                { value: "morning",  label: "Morning",  hint: "Ivory paper · open eyes · STARTER calm" },
                { value: "evening",  label: "Evening",  hint: "Warmer stock · denser dateline · review tone" },
                { value: "wartime",  label: "Wartime",  hint: "Graph-paper backing · all-mono · combat brevity" },
              ]}
            />
          </window.TweakSection>
          <window.TweakSection title="Type voice" hint="The paper's editorial personality. Swaps the entire type system, not just a font.">
            <window.TweakRadio
              value={tweaks.typeVoice}
              onChange={(v)=>setTweak("typeVoice", v)}
              options={[
                { value: "broadsheet", label: "Broadsheet", hint: "Italic flag · Playfair display · the default broadsheet voice" },
                { value: "wire",       label: "Wire",       hint: "Geometric sans · all-caps headlines · Bloomberg terminal feel" },
                { value: "archive",    label: "Archive",    hint: "Narrow serif · justified body · footnotes · court-document feel" },
              ]}
            />
          </window.TweakSection>
          <window.TweakSection title="Density" hint="Posture as spacing. Calm breathes; tight focuses; combat is tabular and terse.">
            <window.TweakRadio
              value={tweaks.density}
              onChange={(v)=>setTweak("density", v)}
              options={[
                { value: "calm",   label: "Calm",   hint: "Generous leading · light rules · STARTER air" },
                { value: "tight",  label: "Tight",  hint: "Compressed leading · denser rules · EDGE focus" },
                { value: "combat", label: "Combat", hint: "Tabular · heavier rules · ATTACK · no decoration" },
              ]}
            />
          </window.TweakSection>
        </window.TweaksPanel>
      )}
    </div>
  );
};

window.D6 = D6;
