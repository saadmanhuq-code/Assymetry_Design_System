// D6 — State system. The product has three states. State is the dateline.
// Doctrine I: state, not schedule, drives the surface.
// Doctrine VI: discipline is the headline number, not P&L.

// Compute today's state from the open book + slate.
// HUNT  → no conviction crossed threshold; refusal is the day's product
// EDGE  → conviction forming on a name (HARD ATTACK posture, not yet sized to cap)
// ATTACK → positions live, sized, executing
function computeState(book, coins) {
  const open = book.filter(p => p.size > 0);
  const hardConviction = coins.filter(c => c.posture === "HARD ATTACK");
  if (open.length >= 3) return "ATTACK";
  if (hardConviction.length >= 1) return "EDGE";
  return "HUNT";
}

// Discipline math — doctrine grade vs. P&L.
// Smart loss: reasoning sound, witnesses live, sized to lane, exited at stop.
//   These are NEUTRAL. They are the cost of acquiring information.
// Dumb loss: missing proof, dark witness cited, lane cap exceeded, stop violated.
//   These are FAILURES. They must be flagged diagnostically, not just colored red.
// Profitable but doctrine-violated: WARNING. Made money for wrong reason.
//   We will pay this back at full cost eventually.
function gradeTrade(t) {
  // mock grading rules; in production this comes from the trade-attribution engine
  const dumbReasons = [];
  if (t.wit && t.wit.toLowerCase().includes("(later quota)")) dumbReasons.push("witness went dark mid-trade");
  if (t.wit && t.wit.toLowerCase().includes("fail")) dumbReasons.push("witness fail at entry");
  if (t.note && t.note.toLowerCase().includes("ct pump")) dumbReasons.push("attention-only signal");
  const grade = dumbReasons.length === 0 ? "held" : "violated";
  return { grade, reasons: dumbReasons };
}

function computeDiscipline(trades) {
  const closed = trades.filter(t => t.status === "CLOSED");
  let clean = 0, violated = 0, infoGained = 0, infoWasted = 0, wins = 0, smartLoss = 0, dumbLoss = 0, dumbWin = 0;
  closed.forEach(t => {
    const g = gradeTrade(t);
    const r = t.rOut || 0;
    if (g.grade === "held") {
      clean++;
      if (r >= 0) { wins++; infoGained += r; }
      else { smartLoss++; /* smart loss: neutral, no info wasted */ }
    } else {
      violated++;
      if (r >= 0) { dumbWin++; infoWasted += r; /* won wrong: counts as wasted */ }
      else { dumbLoss++; infoWasted += -r; }
    }
  });
  const refused = trades.filter(t => t.status === "REFUSED").length;
  const pct = closed.length > 0 ? Math.round((clean / closed.length) * 100) : 100;
  return { closed: closed.length, clean, violated, infoGained, infoWasted, wins, smartLoss, dumbLoss, dumbWin, refused, pct };
}

// Pressure scale — design III.IV: posture is wearable.
// 0 = HUNT  (loosest: airy, generous, watching)
// 1 = EDGE  (tighter: focused, conviction forming)
// 2 = ATTACK (narrowest: executing, no decoration)
function pressureLevel(state) {
  return { HUNT: 0, EDGE: 1, ATTACK: 2 }[state] ?? 0;
}

Object.assign(window, { computeState, gradeTrade, computeDiscipline, pressureLevel });
