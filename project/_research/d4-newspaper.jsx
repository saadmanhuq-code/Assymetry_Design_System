// Direction 4: NEWSPAPER — daily broadsheet thesis dossier.
// Editorial layout, multi-column, plain English first. Strategies as bylines.

const D4Newspaper = () => {
  const [view, setView] = React.useState("front"); // front | terminal | story | strategies | proof | settings
  const [sel, setSel] = React.useState(0);
  const c = COINS[sel];
  const fmt = (n,d=2) => typeof n==="number"?(n>=1000?n.toFixed(0):n.toFixed(d)):n;
  const pct = n => (n>=0?"+":"") + n.toFixed(1) + "%";

  const open = (i) => { setSel(i); setView("story"); };

  return (
    <div className="d4">
      <div className="d4-flag">
        <div className="d4-flag-l">VOL.IV · NO.118</div>
        <div className="d4-flag-c">
          <div className="d4-mark">Assymetry</div>
          <div className="d4-tag">A daily dossier of mispricing, asymmetry, and dumb-loss avoidance</div>
        </div>
        <div className="d4-flag-r">SUNDAY · 28 APRIL 2026</div>
      </div>
      <div className="d4-rule" />
      <nav className="d4-nav">
        {[["front","Front page"],["terminal","Market terminal"],["story","Today's lead"],["strategies","Strategy desk"],["proof","Proof desk"]].map(([k,l])=>(
          <button key={k} className={view===k?"on":""} onClick={()=>setView(k)}>{l}</button>
        ))}
        <span className="d4-spacer" />
        <button className="d4-cog" onClick={()=>setView("settings")}>Diagnostics</button>
      </nav>
      <div className="d4-rule thin" />

      {view === "front" && (
        <div className="d4-front">
          <div className="d4-lead">
            <div className="d4-kicker">LEAD · macro brief</div>
            <h1>Solana graduation lane is the read.<br/><i>Korea is leading. One honeypot caught at the gate.</i></h1>
            <p className="d4-byline">By the strategy desk · regime: {MARKET.regime} · FG {MARKET.fg} ({MARKET.fgLabel})</p>
            <div className="d4-cols-3">
              <div>
                <p className="d4-drop"><span className="d4-cap">V</span>olume rotated to Solana this week, with DexScreener and GeckoTerminal independently confirming +18% chain throughput. The graduation lane — Pump and Moonit candidates flowing into Raydium liquidity — is firing on ZRO2, with sniper exhaustion clean and authority revoked.</p>
                <p>Yet the lane is capped. <b>BirdEye and Bitquery quota</b> mean we cannot verify holder distribution or DEX flow. We will press at <b>starter size only</b>.</p>
              </div>
              <div>
                <p>Korea is leading global on PNDLE by nine basis points — Upbit bid widening for six hours straight. Combined with FDV/liquidity below 35× and Aerodrome volume holding authentic, this is the <b>cleanest hard-attack candidate</b> on the slate.</p>
                <p>BLOOP, the social-token dragging a 612% thirty-day move, is dead on arrival. Honeypot test fails on sell. Scoreboard be damned — this is what the gate is for.</p>
              </div>
              <div>
                <p>What kills the read: Coinalyze auth still failing, so liquidation-history confirmation on AVRO is missing. Tokenomist key not yet held, so unlock-overhang is blind across the board.</p>
                <p className="d4-pull">"{MARKET.decision}"</p>
                <p className="d4-byline-r">— Decision, 14:22 UTC</p>
              </div>
            </div>
          </div>

          <div className="d4-rule thick" />

          <div className="d4-frontgrid">
            <section className="d4-watch">
              <div className="d4-kicker">WATCHLIST</div>
              <h3>Top attack candidates</h3>
              {COINS.slice(0,5).map((x,i)=>(
                <button key={x.sym} className="d4-watch-row" onClick={()=>open(COINS.indexOf(x))}>
                  <div className="d4-w-l">
                    <div className="d4-w-sym">{x.sym} <small>{x.chain}</small></div>
                    <div className="d4-w-the">{x.thesis.slice(0,90)}…</div>
                  </div>
                  <div className="d4-w-r">
                    <div className="d4-w-score">{x.score}</div>
                    <div className={"d4-w-mv "+(x.m24>=0?"up":"dn")}>{pct(x.m24)}</div>
                    <div className="d4-w-post">{x.posture}</div>
                  </div>
                </button>
              ))}
            </section>

            <section className="d4-five">
              <div className="d4-kicker">THE FIVE QUESTIONS</div>
              <div className="d4-fq"><b>Why now?</b><p>SOL DEX vol +18% w/w, two surfaces agree.</p></div>
              <div className="d4-fq"><b>Why this can run?</b><p>Coverage lag 9d on MNDR, tier-1 absent.</p></div>
              <div className="d4-fq"><b>Why crowd is late?</b><p>Korea premium 9bps on PNDLE.</p></div>
              <div className="d4-fq"><b>What kills the trade?</b><p>BirdEye + Bitquery quota; Coinalyze auth.</p></div>
              <div className="d4-fq"><b>What proof is missing?</b><p>Liquidation history; unlocks; SOL holders.</p></div>
            </section>

            <section className="d4-blocks">
              <div className="d4-kicker">DEAD ON ARRIVAL</div>
              <div className="d4-block-row">
                <b>BLOOP</b><span>BASE</span>
                <p>30d +612%. Honeypot test fails. <b>Cannot sell.</b> Score irrelevant.</p>
              </div>
              <div className="d4-kicker" style={{marginTop:18}}>BLIND SPOTS</div>
              <ul className="d4-blind">
                <li><b>Liquidation history</b> — Coinalyze auth failed</li>
                <li><b>Unlock schedule</b> — Tokenomist key missing</li>
                <li><b>Solana holders</b> — BirdEye quota blocked</li>
                <li><b>BSC origin proof</b> — Bitquery quota blocked</li>
              </ul>
            </section>
          </div>
        </div>
      )}

      {view === "terminal" && (
        <div className="d4-term">
          <div className="d4-kicker">MARKET TERMINAL · sortable, click row for the full story</div>
          <table className="d4-tbl">
            <thead><tr>{["#","Symbol","Chain","Price","24h","7d","30d","Mcap","Vol","Score","Posture","Strategy","Proof","Gate"].map(h=><th key={h}>{h}</th>)}</tr></thead>
            <tbody>{COINS.map((x,i)=>(
              <tr key={x.sym} onClick={()=>open(i)} className={x.gate==="HARD BLOCK"?"blk":""}>
                <td>{i+1}</td><td className="sym">{x.sym}<small>{x.name}</small></td><td>{x.chain}</td>
                <td>${fmt(x.price,4)}</td>
                <td className={x.m24>=0?"up":"dn"}>{pct(x.m24)}</td>
                <td className={x.m7d>=0?"up":"dn"}>{pct(x.m7d)}</td>
                <td className={x.m30d>=0?"up":"dn"}>{pct(x.m30d)}</td>
                <td>{fmt(x.mcap,0)}</td><td>{fmt(x.vol,1)}</td>
                <td className={"sc "+(x.score>=75?"hot":x.score>=60?"warm":"cool")}>{x.score}</td>
                <td>{x.posture}</td><td className="trunc">{x.strat}</td>
                <td className={"proof p-"+x.proof.toLowerCase()}>{x.proof}</td>
                <td>{x.gate}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}

      {view === "story" && (
        <div className="d4-story">
          <div className="d4-story-rail">
            {COINS.map((x,i)=>(
              <button key={x.sym} className={sel===i?"on":""} onClick={()=>setSel(i)}>
                <span>{x.sym}</span><small>{x.posture}</small>
              </button>
            ))}
          </div>
          <article className="d4-story-body">
            <div className="d4-kicker">{c.posture} · {c.strat} · LANE</div>
            <h1>{c.sym} <i>— {c.name}</i></h1>
            <p className="d4-byline">Chain {c.chain} · score {c.score} · proof {c.proof} ({c.proofScore}) · evidence age {c.age}</p>
            <p className="d4-thesis"><span className="d4-cap">{c.thesis[0]}</span>{c.thesis.slice(1)}</p>
            <div className="d4-story-px">
              <div><span>Price</span><b>${fmt(c.price,4)}</b></div>
              <div className={c.m24>=0?"up":"dn"}><span>24h</span><b>{pct(c.m24)}</b></div>
              <div className={c.m7d>=0?"up":"dn"}><span>7d</span><b>{pct(c.m7d)}</b></div>
              <div className={c.m30d>=0?"up":"dn"}><span>30d</span><b>{pct(c.m30d)}</b></div>
              <div><span>Mcap</span><b>${fmt(c.mcap,0)}M</b></div>
              <div><span>Liq</span><b>${fmt(c.liq,1)}M</b></div>
            </div>
            <div className="d4-rule" />
            <div className="d4-story-cols">
              <section><h4>What fired</h4><ul>{c.hits.map(h=><li key={h} className="hit">✓ {h}</li>)}</ul></section>
              <section><h4>What didn't</h4><ul>{c.misses.map(m=><li key={m} className="miss">✗ {m}</li>)}</ul></section>
              <section><h4>The case for</h4><p>{c.pros}</p></section>
              <section><h4>The case against</h4><p>{c.cons}</p></section>
              <section className="kill"><h4>What kills it</h4><p>{c.kill}</p></section>
              <section className="gap"><h4>What proof is missing</h4><p>{c.proofGap}</p></section>
            </div>
          </article>
        </div>
      )}

      {view === "strategies" && (
        <div className="d4-strat">
          <div className="d4-kicker">STRATEGY DESK · plain English</div>
          {STRATEGIES.map(s=>(
            <article key={s.id} className="d4-strat-card">
              <div className="d4-kicker small">Lane {s.lane}</div>
              <h3>{s.name}</h3>
              <p className="d4-strat-lede">{s.hunts}</p>
              <div className="d4-strat-grid">
                <div><span>Horizon</span><p>{s.horizon}</p></div>
                <div><span>Inputs</span><p>{s.inputs}</p></div>
                <div><span>Why combination matters</span><p>{s.combo}</p></div>
                <div><span>What blocks</span><p>{s.blocks}</p></div>
                <div><span>What turns it into bloat</span><p>{s.bloat}</p></div>
                <div><span>Firing on</span><p>{s.top.join(", ") || "—"}</p></div>
              </div>
            </article>
          ))}
        </div>
      )}

      {view === "proof" && (
        <div className="d4-proof">
          <div className="d4-kicker">PROOF DESK</div>
          <h2>What we still need to know</h2>
          <p className="d4-byline">Each missing leg either caps a candidate or disables a lane. The honest list:</p>
          <table className="d4-proof-tbl">
            <thead><tr><th>Severity</th><th>Missing proof</th><th>Impact</th><th>Affects</th></tr></thead>
            <tbody>
              <tr className="block"><td>BLOCK</td><td>Bitquery BSC launchpad quota</td><td>Disables lane 19</td><td>—</td></tr>
              <tr className="cap"><td>CAP</td><td>BirdEye SOL holders/security</td><td>No escalation past starter</td><td>ZRO2, HLN</td></tr>
              <tr className="cap"><td>CAP</td><td>Bitquery SOL DEX flow</td><td>Graduation unverified</td><td>ZRO2</td></tr>
              <tr className="wait"><td>WAIT</td><td>Coinalyze liquidation history</td><td>Squeeze unconfirmed</td><td>AVRO</td></tr>
              <tr className="wait"><td>WAIT</td><td>Tokenomist unlocks</td><td>Unlock blind spot</td><td>ALL</td></tr>
            </tbody>
          </table>
        </div>
      )}

      {view === "settings" && (
        <div className="d4-settings">
          <button className="d4-back" onClick={()=>setView("front")}>← back</button>
          <h2>Diagnostics</h2>
          <p>Operational housekeeping. The crowd doesn't see this; you shouldn't have to either, most of the time.</p>
          <div className="d4-settings-cols">
            <section><h4>Runtime</h4><dl><div><dt>Uptime</dt><dd>14h 22m</dd></div><div><dt>Cache oldest</dt><dd>12s</dd></div></dl></section>
            <section><h4>Source health</h4><div className="d4-src">{SOURCES.slice(0,12).map(s=><span key={s.name} className={"st-"+s.state}>{s.name}<i>{s.state}</i></span>)}</div></section>
            <section><h4>Collect</h4><div className="d4-coll"><button>Keyed sweep</button><button>Public sweep</button><button>Quota probe</button></div></section>
          </div>
        </div>
      )}
    </div>
  );
};

window.D4Newspaper = D4Newspaper;
