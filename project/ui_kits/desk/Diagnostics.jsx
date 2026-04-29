// Diagnostics stub — placeholder showing the witness panel summary.
function Diagnostics() {
  const live    = window.SOURCES.filter(s => s.state === "live" || s.state === "keyed-active");
  const blocked = window.SOURCES.filter(s => s.state !== "live" && s.state !== "keyed-active" && s.state !== "registered");
  return (
    <section style={{ padding: "18px 24px" }}>
      <header style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 14 }}>
        <h3 style={{ fontFamily: "var(--f-serif)", fontWeight: 300, fontSize: 28, color: "var(--ink-0)", margin: 0 }}>
          Diagnostics
        </h3>
        <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
          {live.length} witnesses live · {blocked.length} blocked · composite conf 0.81
        </div>
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--for)", letterSpacing: "0.10em", textTransform: "uppercase", marginBottom: 8 }}>
            Live witnesses · {live.length}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {live.map(s => <window.WitnessChip key={s.name} name={s.name} state={s.state} conf={0.9} role={s.role} />)}
          </div>
        </div>
        <div>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--against)", letterSpacing: "0.10em", textTransform: "uppercase", marginBottom: 8 }}>
            Dark witnesses · {blocked.length}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {blocked.map(s => <window.WitnessChip key={s.name} name={s.name} state={s.state} role={s.role} />)}
          </div>
          <div style={{ marginTop: 16, padding: 14, borderLeft: "4px solid var(--against)", background: "color-mix(in oklch, var(--surface), var(--against) 8%)", fontFamily: "var(--f-serif)", fontSize: 13, color: "var(--ink-1)", lineHeight: 1.5 }}>
            <b>Doctrine consequence:</b> Lane 19 (BSC) is dark until 00:00 UTC quota reset.
            ZRO2/HLN capped at starter while BirdEye holders blocked. AVRO held at WATCH while
            Coinalyze auth-failed. Tokenomist blind, sizing tax −0.1R applied universally.
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Diagnostics });
