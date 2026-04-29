// Discipline Line — the thin pulse under the tape.
// Smart: refusals · plan adherence · honest stops.  Dumb: overrides · late entries · forced trades.
function DisciplineLine() {
  const days = window.DISCIPLINE_DAYS;
  const max = Math.max(...days.map(d => d.smart + d.dumb)) || 1;
  const totalSmart = days.reduce((a, d) => a + d.smart, 0);
  const totalDumb  = days.reduce((a, d) => a + d.dumb, 0);
  const adherence  = Math.round((totalSmart / (totalSmart + totalDumb)) * 100);

  return (
    <section className="disc" aria-label="Discipline line">
      <div className="disc-stat">
        <div className="k">Discipline · 7d adherence</div>
        <div className="v">{adherence}%<small>{totalSmart} smart · {totalDumb} dumb</small></div>
      </div>
      <div className="disc-bars">
        {days.map(d => {
          const sH = (d.smart / max) * 100;
          const dH = (d.dumb  / max) * 100;
          return (
            <div key={d.d} className={"disc-day" + (d.today ? " today" : "")}
                 title={`${d.d} Apr · ${d.smart} smart · ${d.dumb} dumb`}>
              <div style={{ width: "100%", display: "flex", flexDirection: "column", justifyContent: "end", height: 60, gap: 2 }}>
                {d.dumb > 0 && <i className="disc-bar dumb"  style={{ height: dH + "%" }} />}
                <i className="disc-bar smart" style={{ height: sH + "%" }} />
              </div>
              <div className="disc-lbl">{d.d}</div>
            </div>
          );
        })}
      </div>
      <div className="disc-legend">
        <div><i className="sw" style={{ background: "var(--for)" }} /> SMART <small>refusal honored · plan held · stop honest</small></div>
        <div><i className="sw" style={{ background: "var(--against)" }} /> DUMB <small>override · late entry · forced trade</small></div>
        <div style={{ marginTop: 4 }}>3 refusals logged today · slippage <b>11bp</b> vs 14bp budget</div>
      </div>
    </section>
  );
}

Object.assign(window, { DisciplineLine });
