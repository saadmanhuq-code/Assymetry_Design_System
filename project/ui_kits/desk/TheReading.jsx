// The Reading — editor's posture for the day. One italic sentence, signed.
function TheReading() {
  return (
    <section className="reading">
      <div>
        <div className="reading-meta">
          <span>The Reading · 07:00 UTC</span>
          <span>· Editor's posture</span>
        </div>
        <div className="reading-quote">
          “Solana is paying for activity again, and the crowd is still pricing it like it isn't.
          Press <u>PNDLE</u> and the SOL graduations at starter — quietly, with stops honest.
          BSC is dark today; we don't trade what we can't prove. The cheapest mistake this week
          is mistaking a quota outage for an opportunity.”
        </div>
        <div className="reading-sig">— Operator · 28 April 2026</div>
      </div>
      <div className="reading-side">
        <div><span className="k">Today's posture</span><div className="v">STARTER · alt-rotation</div></div>
        <div><span className="k">Lanes live</span><div className="v">4 of 6</div></div>
        <div><span className="k">Lanes dark</span><div className="v">L19 · L21·q</div></div>
        <div><span className="k">Risk used</span><div className="v">2.95 / 6.1R</div></div>
      </div>
    </section>
  );
}

Object.assign(window, { TheReading });
