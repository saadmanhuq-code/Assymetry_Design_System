// Slate — ranked dossier list. Click any row to open the dossier drawer.
function Slate({ onOpen, selected }) {
  return (
    <section className="slate">
      <div className="slate-head">
        <span>Rank</span>
        <span>Symbol · Lane · Reasoning</span>
        <span>Posture</span>
        <span className="r">Trend</span>
        <span className="r">Score</span>
      </div>
      {window.SLATE.map((c, i) => (
        <button
          key={c.sym}
          className={"slate-row" + (selected === c.sym ? " on" : "")}
          onClick={() => onOpen(c)}
        >
          <span className="slate-sym" style={{ fontSize: 13, color: "var(--ink-3)" }}>
            №{(i + 1).toString().padStart(2, "0")}
          </span>
          <div>
            <div className="slate-sym">{c.sym} <span style={{ color: "var(--ink-3)", fontSize: 11, marginLeft: 4 }}>{c.chain}</span></div>
            <div className="slate-lane">{c.lane}</div>
            <div className="slate-why">{c.why}</div>
          </div>
          <span><window.PosturePill posture={c.posture} /></span>
          <span style={{ display: "flex", justifyContent: "flex-end" }}>
            <window.Sparkline data={c.trend} w={70} h={22} />
          </span>
          <span className="slate-score">{Math.round(c.score * 100)}</span>
        </button>
      ))}
    </section>
  );
}

Object.assign(window, { Slate });
