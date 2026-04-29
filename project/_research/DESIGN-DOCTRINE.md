# Assymetry · Design Doctrine

> A trading desk that publishes its reasoning has to have a doctrine.
> So does the surface it publishes on. This is ours.

---

## What this product actually is

This is **not** a daily trading dashboard. It is **not** a newspaper. The newspaper aesthetic was a *typographic* choice — for voice, for weight, for the operator's authority — but the *product loop* underneath is something else entirely.

### The temperament

This is a **hyper-aggressive hunting desk.** It is not patient money. It is not safe money. It is *intentional* money.

> **We accept loss. We do not accept dumb.**
> **Information is our currency. Losing smart is the cost of acquiring it.**

A losing trade with a clean reasoning trail, sized to lane budget, with witnesses cited, exited at stop — that trade *bought us information*. That is not a failure. That is the price of the next edge.

A losing trade taken without proof, sized past lane cap, with a witness we couldn't verify, held past stop because we "felt good" — that trade *cost us information*. We paid and got nothing. That is the only failure that matters.

The design must make this distinction *visible*. P&L alone is a lying number. Doctrine grade is the truth. Two columns, always.

### The three states

This product has three states:

1. **HUNT** — the dominant state by hours. The desk is scanning thousands of names, hundreds of witnesses, dozens of lanes. Refusal is the default. *But hunting is not patience.* It is *active refusal* — declining a hundred trades a day on purpose because the configuration isn't yet undeniable. The hunt is alert, not idle.
2. **EDGE** — a configuration crosses threshold. Witnesses align. Lane is firing. Score crosses gate. The desk is *forming conviction* — and the operator should feel it. This is the moment the surface *changes pressure*. Not later. Now.
3. **ATTACK** — execution. Aggressive sizing within doctrine. Stops honest. Lane caps respected. Killswitches armed. *We do not flinch.* If the reasoning earned the trade, the size earns the reasoning. Half-conviction is a doctrine failure; we either size or we don't.

These are not equal in time. HUNT is most of the hours. EDGE is the minutes. ATTACK is the seconds.
But they are not equal in *importance* either: EDGE and ATTACK are why the desk exists. The hunt earns the right to attack — and **the attack must be commensurate with the conviction.** A correct read followed by a small trade is a worse failure than a wrong read followed by a properly sized one. The first wastes information; the second pays for it.

**The design must reflect this asymmetry — both the time asymmetry (HUNT >> EDGE >> ATTACK) and the temperament asymmetry (we are willing to lose, *correctly*).** A surface that treats every day like EDGE is lying. A surface that treats every loss as a problem is teaching the operator the wrong lesson.

---

## The five principles

### I. State, not schedule, drives the surface.

A newspaper publishes whether there is news or not. A trading desk acts only when the configuration justifies it. Our surface should reflect the *state*, not the calendar.

This means: when there is no edge, the surface should *say so*, loudly, and *show the hunt* — what's being scanned, what witnesses are live, what lanes are armed but quiet, what we're refusing today. The operator should feel the *patience* of the doctrine.

When edge appears, the surface should *change*. The hunt-grid recedes. The named conviction rises. The Reading isn't a daily quote; it's an *escalation*. The Slate isn't always populated; on quiet days it's a single name or empty by design. On loud days it's eight names with a clear hierarchy of conviction.

When attack is live, the surface should *narrow*. The reasoning is filed; now it's about execution. Open positions, stops, killswitches, lane caps, the witnesses we're depending on staying live. Distractions disappear.

**Test:** If the operator opens the surface and cannot tell within two seconds whether the desk is in HUNT, EDGE, or ATTACK, the surface has failed.

**Implication:** The masthead is wrong. *Vol III · No. 118 · Morning Edition* implies daily cadence. It should instead show **state**: `HUNT · 3 lanes armed`, or `EDGE · PNDLE conviction forming`, or `ATTACK · 5 positions open`. The state itself becomes the dateline.

---

### II. Refusal is the baseline. Conviction is the interruption.

A newspaper has columns it must fill. A hunting desk has nothing it must do today. Most days, refusing all 412 names is the correct action. The Anti-Slate isn't a sidebar to the Slate — it's the *normal state of the page*, and the Slate is what occasionally interrupts it.

Currently we have this backwards: Slate is the headline, Anti-Slate is below it, equal-weight at best. That implies the desk's primary job is to find names to trade. Wrong. The desk's primary job is to *not* find names to trade — and only act when one is undeniable.

**Test:** On a quiet day (no real edge), is the surface *honest about the quiet*? Or does it manufacture a Slate to fill space?

**Implication:** A new surface state — **The Quiet Edition** — for days when nothing is firing. Doesn't apologize. Says: *Nothing crossed our threshold today. Here is what we refused, and why. Here is what we are watching for tomorrow. Here are the witnesses that went dark. The day's discipline is the day's product.* Stops being a newspaper. Becomes a logbook.

---

### III. Reasoning trails are first-class artifacts.

We claim *reasoning is the product*. The surface must treat reasoning as an artifact with a *lifecycle*: filed, dated, attached to a position, graded against outcome.

Today the dossier shows reasoning for one name in real-time. The Beats show it by lane. The Witness P&L grades sources. None of these *closes the loop* — none of them say: *here is the reasoning we filed when we entered, here is what happened, here is whether we were right for the right reasons.*

This is the fundamental missing artifact. Without it, every claim about doctrine is unfalsifiable.

**Test:** For any closed position, can the operator surface in one click: the reasoning at entry, the witnesses cited, the price path, the exit reason, and a grade — *was the doctrine correct, regardless of P&L?*

**Implication:** A new tab is justified — **The Record**. Not "trade history". A history of *reasonings*: each closed position is a filed reasoning, dated, with the witnesses it cited at the time, the path the price took, and a grade — *doctrine correct / doctrine wrong / inconclusive*, separate from *trade profitable / trade unprofitable*. Sometimes the doctrine is right and the trade lost (acceptable). Sometimes the trade made money and the doctrine was wrong (a warning). Both must be recorded. The Record is the only document that proves the doctrine is being honored.

---

### IV. The product has a posture. The design wears it.

A newspaper has a tone. A trading desk has a *posture* — and the posture is information. Calm in HUNT. Sharper in EDGE. Severe in ATTACK. The design should *carry* this — not change identity, but tighten or loosen.

This is where one or two real moments earn their keep. Not flourishes. Not delights for delight's sake. *Posture made physical:*

- In **HUNT**, the page breathes. White space is generous. Type is set wider. The dot pattern of the paper grain is barely perceptible. This is a desk that is willing to wait.
- In **EDGE**, the page tightens. The Reading rises to the top. The conviction name takes the largest type the masthead used to claim. The dot pattern subtly intensifies. The page is *focusing*.
- In **ATTACK**, the page narrows. Multi-column layouts collapse to a single working column with the position panel. Live data is the focus. The italic display face yields to the mono. The page is *executing*.

These aren't three different designs. They are the *same design at three pressure levels*. A unified type system, a unified palette, a unified rule set — set tighter or looser, like a font's optical sizing.

**Test:** Can the operator tell, from across the room, what state the desk is in by glancing at the screen?

**Implication:** Posture is implemented as a single CSS scale (line-height, letter-spacing, padding multiplier, paper-grain opacity) bound to the state. Not a dark/light toggle. A *pressure* toggle.

---

### V. The trail of consequence must be visible end-to-end.

The chain is: **witness → lane → score → posture → entry → exit → P&L → grade.**

Currently the surface shows pieces of this chain: witnesses on the dossier, scores on the slate, P&L on the book, grades nowhere. It's broken. Every link must be traceable from any link, in one click.

If I see a witness in the diagnostics page, I should be able to see *every position it ever influenced*, with grades. If I see a closed trade in the book, I should be able to see *every witness cited at entry, what it said, whether it was right.* If I see a lane firing, I should be able to see *every entry that lane has produced, lifetime, with grades.*

This is what makes provenance load-bearing instead of decorative.

**Test:** Pick any cell, anywhere. Can the operator follow the trail back to the source witness *and* forward to the realized outcome, in two clicks or fewer?

**Implication:** Cross-linking. Every witness name is a link. Every score is a link. Every position is a link. Every grade is a link. This is plumbing, but it's the plumbing that makes the doctrine *operable* rather than aspirational.

---

### VI. Loss is a P&L line. *Dumb* is the only failure.

P&L is a number. It tells you the trade made money or it didn't. It tells you nothing about whether the desk did its job. A hyper-aggressive desk *will* lose trades — the question is never *did we lose* but **did we lose smart or did we lose dumb.**

- **Smart loss** — reasoning was sound at the time, witnesses were live and cited, sizing respected lane cap, stop was honest, exit was disciplined. The trade lost. The doctrine held. *We bought information.* This is a normal cost of operating.
- **Dumb loss** — proof was missing and we sized anyway. Witness was dark and we cited it. Lane cap exceeded. Stop moved against us. Position held past killswitch. *We paid and got nothing.* This is the only failure that matters, and it must be visible immediately.

The surface today does not distinguish. A red number is a red number. That is *information loss* — the operator can't tell the difference between cost and waste.

**Test:** When the operator looks at a closed loss, does the surface tell them — at a glance, before they read a word of detail — whether it was a smart loss or a dumb loss?

**Implication 1:** Every closed position carries a *doctrine grade*, displayed with equal weight to P&L:
- `−0.8R · doctrine: held` → smart loss, expected, fine.
- `−0.8R · doctrine: violated` → dumb loss, escalate, learn.
- `+1.4R · doctrine: violated` → *also a warning.* We made money for the wrong reason. We will eventually pay this back at full cost.

**Implication 2:** A standing line on the front page — the **Discipline Line.** Not "today's P&L." Today's *grade*. Something like:
> *7 trades closed. 6 doctrine-clean (4 wins, 2 smart losses). 1 doctrine-violated (won, but flagged).
> Information acquired: +3.2R. Information wasted: 0R. Discipline: 86%.*

This is the number the operator should care about. P&L follows discipline; the reverse is not true.

**Implication 3:** The visual treatment of losses changes. A smart loss is rendered *neutrally* — same weight as a small win. It is not red, not loud, not stigmatized. It is the cost of running the desk, and the desk is fine. A dumb loss is *not* rendered as a bigger red — it is rendered with a **diagnostic flag** (a margin mark, a kicker, a witness-trail callout). The visual language treats it as a *bug*, not a number. Because that's what it is.

**Implication 4:** The Anti-Slate's logic extends: refusing a name we should have refused = doctrine win. *Sizing* a name we should have refused = doctrine fail, regardless of P&L. Both must be tracked.

This is the principle that connects all the others. Reasoning is the product (III) because reasoning is what separates smart from dumb. State drives the surface (I) because aggression in EDGE/ATTACK is *only* sustainable if losses are graded. Posture is wearable (IV) because the desk's authority comes from being aggressive *and* disciplined — and the design must carry both.

The doctrine isn't *don't lose*. The doctrine is **lose for a reason, and only ever for a reason.**

---

## What this means for the next pass

Nine changes. Ranked by doctrine-leverage, not by effort.

| # | Change | Principle | Why |
|---|---|---|---|
| 1 | **Replace masthead dateline with state.** `HUNT · 3 lanes armed` / `EDGE · PNDLE forming` / `ATTACK · 5 open · disc 92%`. | I, VI | The single highest-leverage change. State + discipline become the dateline. |
| 2 | **Discipline Line on front page.** Closed-trade summary: doctrine-clean / doctrine-violated, info acquired / info wasted, discipline %. Not P&L. | VI | The number that actually measures the desk. |
| 3 | **The Record — new tab.** Closed reasonings, graded `held / violated`, separate from P&L. Smart loss vs dumb loss, every row. | III, VI | The artifact that proves the doctrine. Without it, the whole claim is decoration. |
| 4 | **Quiet Edition variant of the front page.** When no name crosses threshold, the page says so and shows the hunt. Active refusal made visible. | II | Stops the design from lying on quiet days. |
| 5 | **Doctrine grade on every closed position, equal weight to P&L.** Smart losses rendered neutrally; dumb losses flagged diagnostically, not just colored red. | VI | The visual language that distinguishes cost from waste. |
| 6 | **Posture-driven CSS scale.** Page breathes in HUNT, tightens in EDGE, narrows in ATTACK. | IV | Posture is wearable. Aggression in EDGE/ATTACK has a different *feel* than scanning in HUNT. |
| 7 | **Cross-link every witness, score, position, grade.** Two-click trail in either direction. | V | Plumbing that makes provenance load-bearing. |
| 8 | **Reorder front page hierarchy.** Reading rises above macro brief. Anti-Slate gets equal type-weight to Slate. Discipline Line above the fold. | I, II, VI | Honors the doctrine the page already claims. |
| 9 | **Compress masthead on non-front tabs. Tape strip → 8 cells, no wrap.** | I, density-as-cost | Smallest fixes; biggest legibility wins on every screen. |

---

## What we *will* add, when the doctrine demands it

- **A new state** (Quiet Edition) — yes, when refusal is the day's product, the page must show it.
- **A new tab** (The Record) — yes, because the doctrine's central claim has no artifact without it.
- **A new visual posture** (HUNT / EDGE / ATTACK pressure) — yes, because state must be wearable.
- **New color** — only if it serves state. The current palette is doctrine-correct; we will not add a fourth accent for variety.
- **New iconography** — only if a glyph carries semantic load that copy cannot. We have no such case yet.

## What we will *refuse*

- A "share to Twitter" button. Not the audience.
- A leaderboard. Not the doctrine.
- A chatbot. The reasoning is the product; the operator writes it.
- Notifications, push, mobile-first re-flow. This is a desk product. It lives on the desk.
- Variety for its own sake. If a section is correct, we do not redesign it because it is "boring." Boring done right is what authority looks like.

---

*Filed 28 April 2026. The desk publishes; the design publishes too. The desk hunts; the design hunts too.*
