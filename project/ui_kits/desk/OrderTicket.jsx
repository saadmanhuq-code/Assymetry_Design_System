// Order Ticket — the layer that turns reasoning into action.
function OrderTicket({ candidate, onSend }) {
  const c = {
    price: candidate.price,
    posture: candidate.posture,
    chain: candidate.chain,
  };
  const t = window.buildTicket(c);
  if (t.r === 0) {
    return (
      <div className="ticket" style={{ borderColor: "var(--line)", background: "var(--surface)" }}>
        <div className="ticket-head">
          <h3>No trade · {candidate.posture}</h3>
          <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.06em" }}>
            posture forbids entry
          </span>
        </div>
        <div style={{ fontFamily: "var(--f-serif)", fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.5 }}>
          {candidate.reads.missing}
        </div>
      </div>
    );
  }
  return (
    <div className="ticket">
      <div className="ticket-head">
        <h3>Trade {candidate.sym} · {t.r.toFixed(2)}R · ${t.usd.toLocaleString()}</h3>
        <span style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.06em" }}>
          {t.venue}
        </span>
      </div>
      <div className="ticket-grid">
        <div className="ticket-cell">
          <div className="k">Side</div>
          <div className="v">LONG</div>
          <div className="s">spot, no leverage</div>
        </div>
        <div className="ticket-cell">
          <div className="k">Size</div>
          <div className="v">{t.r.toFixed(2)}R</div>
          <div className="s">${t.usd.toLocaleString()}</div>
        </div>
        <div className="ticket-cell">
          <div className="k">Quantity</div>
          <div className="v">{t.qty.toLocaleString()}</div>
          <div className="s">@ ${candidate.price}</div>
        </div>
        <div className="ticket-cell">
          <div className="k">Risk distance</div>
          <div className="v">{t.dist}%</div>
          <div className="s">to stop</div>
        </div>
      </div>
      <div className="ticket-stops">
        <div className="stop">
          <div className="k">Stop · honest</div>
          <div className="v">${t.stop}</div>
        </div>
        <div className="t1">
          <div className="k">Target 1 · trim 0.4R</div>
          <div className="v">${t.t1}</div>
        </div>
        <div className="t2">
          <div className="k">Target 2 · ride</div>
          <div className="v">${t.t2}</div>
        </div>
      </div>
      <div className="ticket-actions">
        <button className="btn" onClick={() => onSend(candidate, t)}>Sign + send</button>
        <button className="btn ghost">Park as watch</button>
        <button className="btn danger">Refuse · log</button>
      </div>
    </div>
  );
}

Object.assign(window, { OrderTicket });
