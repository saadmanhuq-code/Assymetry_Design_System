// Dossier drawer — opens from the right when a slate row is clicked.
// Shows: header · five reads · witnesses · order ticket.
function Dossier({ candidate, onClose, onSend }) {
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!candidate) return null;
  const c = candidate;

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-label={`Dossier: ${c.sym}`}>
        <button className="drawer-close" onClick={onClose}>Close · esc</button>
        <div style={{ fontFamily: "var(--f-mono)", fontSize: 9.5, color: "var(--ink-4)", letterSpacing: "0.10em", textTransform: "uppercase", marginBottom: 10 }}>
          Dossier · Filed 07:00 UTC · {c.chain} · {c.lane}
        </div>
        <h2>{c.sym}</h2>
        <div className="sub">
          <window.PosturePill posture={c.posture} /> · score {Math.round(c.score * 100)} · price ${c.price}
        </div>

        <div className="drawer-section">
          <h3>The Reasoning</h3>
          <div className="body">{c.why}</div>
        </div>

        <div className="drawer-section">
          <h3>Five Reads</h3>
          <div className="reads">
            <div className="read"><div className="k">Plain</div><div className="body">{c.reads.plain}</div></div>
            <div className="read"><div className="k">Math</div><div className="body">{c.reads.math}</div></div>
            <div className="read"><div className="k">Proof</div><div className="body">{c.reads.proof}</div></div>
            <div className="read"><div className="k">Risk</div><div className="body">{c.reads.risk}</div></div>
            <div className="read sev-cap" style={{ gridColumn: "span 2" }}>
              <div className="k">Missing proof</div><div className="body">{c.reads.missing}</div>
            </div>
          </div>
        </div>

        <div className="drawer-section">
          <h3>Witnesses</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {c.witnesses.map(w => (
              <window.WitnessChip key={w.n} name={w.n} state={w.state} conf={w.conf} role={w.role} />
            ))}
          </div>
        </div>

        <div className="drawer-section" style={{ borderTop: 0, paddingTop: 4 }}>
          <window.OrderTicket candidate={c} onSend={onSend} />
        </div>
      </aside>
    </>
  );
}

Object.assign(window, { Dossier });
