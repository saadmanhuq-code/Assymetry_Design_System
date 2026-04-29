// The Book — live positions table.
function Book({ flashSym }) {
  const dayPnl = window.BOOK.reduce((a, p) => a + p.pnlR, 0);
  return (
    <section style={{ padding: "18px 24px" }}>
      <header style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 14 }}>
        <h3 style={{ fontFamily: "var(--f-serif)", fontWeight: 300, fontSize: 28, color: "var(--ink-0)", margin: 0 }}>
          The Book
        </h3>
        <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
          {window.BOOK.length} positions · day {dayPnl >= 0 ? "+" : ""}{dayPnl.toFixed(2)}R · drawdown −1.8R
        </div>
      </header>
      <table className="book-table">
        <thead>
          <tr>
            <th>Sym</th><th>Lane</th><th>Side</th>
            <th className="r">Size</th><th className="r">Entry</th><th className="r">Last</th>
            <th className="r">Stop</th><th className="r">P&L (R)</th>
            <th className="r">Trend</th><th>Hold</th><th>Venue</th>
          </tr>
        </thead>
        <tbody>
          {window.BOOK.map(p => (
            <tr key={p.sym} className={flashSym === p.sym ? "flash" : ""}>
              <td className="sym">{p.sym}</td>
              <td>{p.lane}</td>
              <td>{p.side}</td>
              <td className="r">{p.size.toFixed(2)}R</td>
              <td className="r">{p.entry}</td>
              <td className="r">{p.last}</td>
              <td className="r" style={{ color: "var(--ink-3)" }}>{p.stop}</td>
              <td className={"r " + (p.pnlR >= 0 ? "up" : "dn")}>
                {p.pnlR >= 0 ? "+" : ""}{p.pnlR.toFixed(2)}
              </td>
              <td className="r" style={{ display: "flex", justifyContent: "flex-end" }}>
                <window.Sparkline data={p.trend} w={60} h={18} />
              </td>
              <td>{p.hold}</td>
              <td>{p.venue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

Object.assign(window, { Book });
