// Direction 3: COCKPIT — Bloomberg-style 4-pane multi-monitor terminal.
// Keyboard-driven, command palette, minimal chrome. For the power user.

const D3Cockpit = () => {
  const [sel, setSel] = React.useState(0);
  const [cmd, setCmd] = React.useState("");
  const [pane, setPane] = React.useState("ALL"); // which pane is focused
  const c = COINS[sel];
  const fmt = (n,d=2) => typeof n==="number"?(n>=1000?n.toFixed(0):n.toFixed(d)):n;
  const pct = n => (n>=0?"+":"") + n.toFixed(1) + "%";

  return (
    <div className="d3">
      <div className="d3-bar">
        <span className="d3-mark">ASSYMETRY//COCKPIT</span>
        <span className="d3-time">28APR26 14:22:41Z</span>
        <span className="d3-fg">FG <b>{MARKET.fg}</b></span>
        <span className="d3-fg">BTC.D <b>{MARKET.btcDom}%</b> <i>{MARKET.btcDomDelta}%</i></span>
        <span className="d3-fg">REGIME <b>{MARKET.regime}</b></span>
        <span className="d3-fg src ok">SRC 18/24</span>
        <span className="d3-fg src warn">QUOTA 4</span>
        <span className="d3-fg src bad">AUTH 2</span>
        <div className="d3-cmd">
          <span>{">"}</span>
          <input value={cmd} onChange={e=>setCmd(e.target.value)} placeholder="cmd: /pndle dossier · /sort score · /goto strategies · ?  for help" />
        </div>
      </div>

      <div className="d3-grid">
        {/* TOP-LEFT: BRIEF */}
        <section className="d3-pane brief" onClick={()=>setPane("BRIEF")}>
          <header><span>F1</span><h4>BRIEF</h4><span className="d3-tag">decision context</span></header>
          <div className="d3-brief-line"><span>WHY NOW</span><b>SOL DEX vol +18% w/w · two surfaces agree</b></div>
          <div className="d3-brief-line"><span>WHY LATE</span><b>MNDR coverage lag 9d · tier-1 absent</b></div>
          <div className="d3-brief-line"><span>WHY MISPRICED</span><b>PNDLE Korea premium +9bps</b></div>
          <div className="d3-brief-line warn"><span>WHAT KILLS</span><b>BirdEye + Bitquery quota</b></div>
          <div className="d3-brief-line bad"><span>MISSING PROOF</span><b>Coinalyze auth · Tokenomist key</b></div>
          <div className="d3-brief-decision"><span>DECISION</span><p>{MARKET.decision}</p></div>
          <div className="d3-brief-motto">{MOTTO}</div>
        </section>

        {/* TOP-RIGHT: TERMINAL */}
        <section className="d3-pane term" onClick={()=>setPane("TERM")}>
          <header><span>F2</span><h4>TERMINAL</h4><span className="d3-tag">{COINS.length} symbols · sort SCORE↓</span></header>
          <div className="d3-th">
            <span>#</span><span>SYM</span><span>CHN</span><span>PX</span><span>24H</span><span>7D</span><span>30D</span><span>MCAP</span><span>VOL</span><span>SCR</span><span>POST</span><span>STRT</span><span>PROOF</span>
          </div>
          {COINS.map((x,i)=>(
            <button key={x.sym} className={"d3-tr"+(sel===i?" on":"")+(x.gate==="HARD BLOCK"?" blk":"")} onClick={()=>setSel(i)}>
              <span>{i+1}</span>
              <span className="sym">{x.sym}</span>
              <span>{x.chain}</span>
              <span>${fmt(x.price,4)}</span>
              <span className={x.m24>=0?"up":"dn"}>{pct(x.m24)}</span>
              <span className={x.m7d>=0?"up":"dn"}>{pct(x.m7d)}</span>
              <span className={x.m30d>=0?"up":"dn"}>{pct(x.m30d)}</span>
              <span>{fmt(x.mcap,0)}</span>
              <span>{fmt(x.vol,1)}</span>
              <span className={"sc "+(x.score>=75?"hot":x.score>=60?"warm":"cool")}>{x.score}</span>
              <span className={"post p-"+x.posture.toLowerCase().replace(/ /g,"-")}>{x.posture.split(" ")[0]}</span>
              <span className="trunc">{x.strat.split(" ")[0]}</span>
              <span className={"proof p-"+x.proof.toLowerCase()}>{x.proof}</span>
            </button>
          ))}
        </section>

        {/* BOTTOM-LEFT: DOSSIER */}
        <section className="d3-pane dos" onClick={()=>setPane("DOS")}>
          <header><span>F3</span><h4>DOSSIER · {c.sym}</h4><span className="d3-tag">{c.posture}</span></header>
          <div className="d3-dos-head">
            <div><span>{c.sym}</span><i>{c.name} · {c.chain}</i></div>
            <div className="d3-dos-px">
              <span>${fmt(c.price,4)}</span>
              <span className={c.m24>=0?"up":"dn"}>{pct(c.m24)}</span>
              <span className={c.m7d>=0?"up":"dn"}>{pct(c.m7d)}</span>
              <span className={c.m30d>=0?"up":"dn"}>{pct(c.m30d)}</span>
            </div>
          </div>
          <p className="d3-thesis">{c.thesis}</p>
          <div className="d3-dos-cols">
            <div><h5>HITS</h5>{c.hits.map(h=><div key={h} className="hit">✓ {h}</div>)}</div>
            <div><h5>MISSES</h5>{c.misses.map(m=><div key={m} className="miss">✗ {m}</div>)}</div>
          </div>
          <div className="d3-dos-line"><span>PROS</span><p>{c.pros}</p></div>
          <div className="d3-dos-line"><span>CONS</span><p>{c.cons}</p></div>
          <div className="d3-dos-line kill"><span>KILL</span><p>{c.kill}</p></div>
          <div className="d3-dos-line gap"><span>GAP</span><p>{c.proofGap}</p></div>
          <div className="d3-dos-scores">
            <span>SCR <b>{c.score}</b></span><span>STR <b>{c.stratScore||"—"}</b></span>
            <span>CMB <b>{c.comboScore||"—"}</b></span><span>PRF <b>{c.proofScore}</b></span>
            <span>CNF <b>{c.srcConf.toFixed(2)}</b></span><span>AGE <b>{c.age}</b></span>
          </div>
        </section>

        {/* BOTTOM-RIGHT: PROOF / STRATEGY / DIAG (tabbed) */}
        <section className="d3-pane proof" onClick={()=>setPane("PROOF")}>
          <header><span>F4</span><h4>PROOF & STRATEGY</h4><span className="d3-tag">queue</span></header>
          <div className="d3-proof-list">
            <div className="d3-proof-r block"><span>BLOCK</span><b>Bitquery BSC quota</b><small>Lane 19 disabled</small></div>
            <div className="d3-proof-r cap"><span>CAP</span><b>BirdEye SOL holders</b><small>ZRO2,HLN capped</small></div>
            <div className="d3-proof-r cap"><span>CAP</span><b>Bitquery SOL flow</b><small>ZRO2 graduation</small></div>
            <div className="d3-proof-r wait"><span>WAIT</span><b>Coinalyze liq history</b><small>AVRO squeeze</small></div>
            <div className="d3-proof-r wait"><span>WAIT</span><b>Tokenomist unlocks</b><small>All</small></div>
          </div>
          <div className="d3-strat-mini">
            <h5>STRATEGIES FIRING</h5>
            {STRATEGIES.filter(s=>s.top.length).map(s=>(
              <div key={s.id} className="d3-strat-r"><span>{s.name}</span><i>{s.top.join(",")}</i></div>
            ))}
          </div>
        </section>
      </div>

      <div className="d3-foot">
        <span>F1 brief</span><span>F2 term</span><span>F3 dossier</span><span>F4 proof</span>
        <span className="sep" />
        <span>↑↓ select</span><span>/ search</span><span>: command</span><span>g s settings</span>
        <span className="sep" />
        <span>focus: {pane}</span>
      </div>
    </div>
  );
};

window.D3Cockpit = D3Cockpit;
