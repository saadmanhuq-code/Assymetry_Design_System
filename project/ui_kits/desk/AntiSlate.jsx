// Anti-Slate — refusals as product. Co-equal to slate.
function AntiSlate() {
  return (
    <section className="anti">
      <div className="anti-h">The Anti-Slate · what we are NOT trading today</div>
      {window.ANTI_SLATE.map(r => (
        <div key={r.sym} className="anti-row">
          <span className="anti-sym">{r.sym}</span>
          <span className="anti-why">{r.why}</span>
        </div>
      ))}
      <div style={{
        fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--ink-3)",
        letterSpacing: "0.06em", paddingTop: 12, borderTop: "1px solid var(--line)",
        marginTop: 10, display: "flex", gap: 24
      }}>
        <span>YTD refusals · <b style={{ color: "var(--ink-0)" }}>318</b></span>
        <span>Refusals that would've lost · <b style={{ color: "var(--ink-0)" }}>227 (71%)</b></span>
        <span>Net P&L not lost · <b style={{ color: "var(--for)" }}>+14.6R</b></span>
      </div>
    </section>
  );
}

Object.assign(window, { AntiSlate });
