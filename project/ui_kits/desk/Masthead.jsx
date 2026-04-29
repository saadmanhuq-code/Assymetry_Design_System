// Masthead — wordmark + state-as-dateline.
// Doctrine I: state, not schedule, drives the surface. The dateline is HUNT/EDGE/ATTACK · facts.
// Doctrine VI: discipline is the headline number, not P&L.
function Masthead({ state, setState, equity = 250000, showCreed = true }) {
  const cycle = () => {
    const order = ["hunt", "edge", "attack"];
    const i = order.indexOf(state);
    setState(order[(i + 1) % order.length]);
  };
  const dayPnl = window.BOOK.reduce((a, p) => a + p.pnlR, 0);
  const open   = window.BOOK.length;
  const armed  = 4; // lanes live of 6
  const refused = window.ANTI_SLATE.length;

  // Doctrine I: the dateline is the state.
  const dateline =
    state === "hunt"   ? <span><b>HUNT</b> · {armed} lanes armed · {refused} refused today</span> :
    state === "edge"   ? <span><b>EDGE</b> · PNDLE conviction forming · 1 of 4 candidates crossing</span> :
                         <span><b>ATTACK</b> · {open} open · disc 94% · 2.95R deployed of 6.10R</span>;

  return (
    <header className="mast">
      <div className="mast-left">
        <button className={"mast-state s-" + state} onClick={cycle} title="Cycle posture state">
          State · {state}
        </button>
        <div className="mast-dateline">{dateline}</div>
        <div>Composite source conf · <b>0.81</b></div>
      </div>
      <div className="mast-center">
        <h1 className="mast-word">Assymetry</h1>
        <div className="mast-motto">{window.MOTTO}</div>
        {showCreed && <div className="mast-creed">{window.CREED}</div>}
      </div>
      <div className="mast-right">
        <div>Tuesday · 28 April 2026</div>
        <div>Equity <b>${equity.toLocaleString()}</b> · day <b>{dayPnl >= 0 ? "+" : ""}{dayPnl.toFixed(2)}R</b></div>
        <div>QTD <b>+18.4R</b> · MTD <b>+11.2R</b></div>
      </div>
    </header>
  );
}

Object.assign(window, { Masthead });
