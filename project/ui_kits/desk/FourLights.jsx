// FourLights — the State panel. Doctrine I made physical.
// POSTURE × PRESSURE × REGIME × DISCIPLINE — the four numbers downstream
// of which every other piece of the page exists.
function FourLights() {
  const totalUsed   = 2.95;
  const totalBudget = 6.10;
  const pct         = (totalUsed / totalBudget) * 100;

  return (
    <section className="state" aria-label="Desk state">
      <div className="state-hd">
        <span className="state-kicker">The State · 07:00 UTC</span>
        <h3 className="state-headline">
          The desk is <b>STARTER</b> · pressure <b>0.42</b> · regime <b>RISK-ON</b> · discipline <b>NOMINAL</b>.
        </h3>
        <p className="state-sub">
          Four numbers govern every page that follows. Read them once; everything else is consequence.
        </p>
      </div>
      <div className="state-grid">
        <article className="light s-go">
          <header><span>POSTURE</span><i className="lglyph">▲</i></header>
          <b className="lval">STARTER</b>
          <p>Sized entries on conviction names. Press tier opens after two tagged confirms close green.</p>
          <ul>
            <li><i>Allowed</i> — Lanes 4 / 6 / 8 / 11 at 1.0× clip</li>
            <li><i>Blocked</i> — late entries on crowded names · BSC graduations</li>
          </ul>
        </article>
        <article className="light s-warn">
          <header><span>PRESSURE</span><i className="lglyph">◐</i></header>
          <b className="lval">0.42 <small>of 1.00</small></b>
          <div className="press-bar"><i style={{ width: pct + "%" }} /></div>
          <p>{totalUsed.toFixed(2)}R deployed of {totalBudget.toFixed(1)}R doctrine cap. Concentration penalty +0.04 for L8 weight.</p>
          <ul>
            <li><i>Headroom</i> — {(totalBudget - totalUsed).toFixed(2)}R for the press tier</li>
            <li><i>Cool-down</i> — at 0.75 we stop opening, not stop trading</li>
          </ul>
        </article>
        <article className="light s-go">
          <header><span>REGIME</span><i className="lglyph">↗</i></header>
          <b className="lval">RISK-ON</b>
          <p>Late-cycle · F&G 62 · BTC.D 53.4% drifting down · ETH/BTC 0.0541 reclaim. SOL DEX leading at +18% w/w.</p>
          <ul>
            <li><i>Tier-1</i> — funding neutral · OI rising · spot leads perp</li>
            <li><i>Counter-tell</i> — kimchi only +0.09% · not euphoric yet</li>
          </ul>
        </article>
        <article className="light s-warn">
          <header><span>DISCIPLINE</span><i className="lglyph">◆</i></header>
          <b className="lval">NOMINAL</b>
          <p>Plan adherence 94% · 3 refusals logged today · slippage 11bp vs 14bp budget. One late entry on AERO flagged.</p>
          <ul>
            <li><i>Refusals</i> — BLOOP (honeypot) · AVRO (stale auth) · SUI/ENA/TIA (crowded)</li>
            <li><i>Slipping if</i> — adherence &lt; 88% or any override of a hard gate</li>
          </ul>
        </article>
      </div>
    </section>
  );
}

Object.assign(window, { FourLights });
