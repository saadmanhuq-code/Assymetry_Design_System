// The Record — closed reasonings, graded held/violated. Information P&L co-equal to dollar P&L.
function TheRecord() {
  return (
    <section style={{ padding: "18px 24px" }}>
      <header style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 14 }}>
        <h3 style={{ fontFamily: "var(--f-serif)", fontWeight: 300, fontSize: 28, color: "var(--ink-0)", margin: 0 }}>
          The Record
        </h3>
        <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
          Closed reasonings · graded by doctrine adherence, not P&L
        </div>
      </header>
      <div className="record-head">
        <span>ID</span><span>Reasoning</span><span className="r">Lane</span><span className="r">P&L (R)</span><span className="r">Info (R)</span>
      </div>
      {window.RECORD.map(r => (
        <div key={r.id} className={"record-row" + (r.dumb ? " dumb" : "")}>
          <span style={{ fontFamily: "var(--f-mono)", fontSize: 12, color: "var(--ink-3)" }}>
            <b style={{ color: "var(--ink-0)", display: "block", fontSize: 13 }}>{r.sym}</b>
            {r.id}
          </span>
          <span className="reason"><b>{r.reason.lead}</b> {r.reason.body}</span>
          <span style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--ink-3)", textAlign: "right" }}>{r.lane}</span>
          <span className={"pnl " + (r.dumb ? "bad" : r.pnlR >= 0 ? "up" : "dn")}>
            {r.pnlR >= 0 ? "+" : ""}{r.pnlR.toFixed(2)}
          </span>
          <span className={"pnl " + (r.infoR >= 0 ? "up" : "bad")}>
            {r.infoR >= 0 ? "+" : ""}{r.infoR.toFixed(2)}
          </span>
        </div>
      ))}
      <div style={{
        marginTop: 18, padding: 14,
        fontFamily: "var(--f-serif)", fontStyle: "italic", fontSize: 13.5,
        color: "var(--ink-2)", lineHeight: 1.5,
        borderTop: "1px solid var(--line)"
      }}>
        Smart loss is information bought at fair price. Dumb loss is information we already had,
        ignored. The Record grades the reasoning, not the outcome — every dollar P&L paired with
        an information P&L. Doctrine: a smart loss can be a positive print.
      </div>
    </section>
  );
}

Object.assign(window, { TheRecord });
