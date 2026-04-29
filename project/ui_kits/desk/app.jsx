// App — view router + drawer state. Mounts the desk.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "state": "edge",
  "showCreed": true,
  "showAntiSlate": true,
  "density": "regular",
  "theme": "dark",
  "accentHue": 75,
  "headlineFamily": "newsreader"
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [view, setView]       = React.useState("front");
  const [open, setOpen]       = React.useState(null);
  const [flashSym, setFlash]  = React.useState(null);
  const [toast, setToast]     = React.useState(null);

  // Apply theme + density + hue to <html> so tokens cascade everywhere
  React.useEffect(() => {
    document.documentElement.dataset.mode = t.theme === "paper" ? "paper" : "";
    document.documentElement.dataset.density = t.density;
    document.documentElement.style.setProperty("--accent-hue-shift", (t.accentHue - 75) + "deg");
    document.documentElement.style.setProperty("--accent",       `oklch(0.78 0.08 ${t.accentHue})`);
    document.documentElement.style.setProperty("--accent-soft",  `oklch(0.32 0.04 ${t.accentHue})`);
    if (t.headlineFamily === "bodoni") {
      document.documentElement.style.setProperty("--f-serif-headlines", "var(--f-display)");
    } else {
      document.documentElement.style.setProperty("--f-serif-headlines", "var(--f-serif)");
    }
  }, [t.theme, t.density, t.accentHue, t.headlineFamily]);

  const onSend = (cand, ticket) => {
    setOpen(null);
    setView("book");
    setFlash(cand.sym);
    setToast(`Order signed · ${cand.sym} · ${ticket.r.toFixed(2)}R · $${ticket.usd.toLocaleString()}`);
    setTimeout(() => setFlash(null), 1600);
    setTimeout(() => setToast(null), 2400);
  };

  return (
    <div className="desk" data-state={t.state} data-density={t.density}>
      <window.Masthead state={t.state} setState={(s) => setTweak("state", s)} showCreed={t.showCreed} />
      <window.Nav view={view} setView={setView} />
      {view === "front" && (
        <>
          <window.FourLights />
          <window.Tape />
          <window.DisciplineLine />
          <window.TheReading />
          <window.Slate onOpen={setOpen} selected={open?.sym} />
          {t.showAntiSlate && <window.AntiSlate />}
        </>
      )}
      {view === "book"   && <window.Book flashSym={flashSym} />}
      {view === "record" && <window.TheRecord />}
      {view === "diag"   && <window.Diagnostics />}

      {open && <window.Dossier candidate={open} onClose={() => setOpen(null)} onSend={onSend} />}

      {toast && (
        <div style={{
          position: "fixed", bottom: 24, left: 24, zIndex: 200,
          padding: "12px 18px",
          background: "var(--ink-0)", color: "var(--bg)",
          fontFamily: "var(--f-mono)", fontSize: 12, letterSpacing: "0.04em",
          boxShadow: "0 6px 20px rgba(0,0,0,0.25)"
        }}>{toast}</div>
      )}

      <TweaksPanel title="Desk · Tweaks">
        <TweakSection label="Posture" />
        <TweakRadio label="State" value={t.state}
          options={["hunt", "edge", "attack"]}
          onChange={(v) => setTweak("state", v)} />

        <TweakSection label="Surface" />
        <TweakRadio label="Theme" value={t.theme}
          options={["dark", "paper"]}
          onChange={(v) => setTweak("theme", v)} />
        <TweakRadio label="Density" value={t.density}
          options={["compact", "regular", "comfy"]}
          onChange={(v) => setTweak("density", v)} />
        <TweakSlider label="Accent hue" value={t.accentHue}
          min={20} max={360} step={5}
          onChange={(v) => setTweak("accentHue", v)} />
        <TweakRadio label="Headlines" value={t.headlineFamily}
          options={["newsreader", "bodoni"]}
          onChange={(v) => setTweak("headlineFamily", v)} />

        <TweakSection label="Doctrine surfaces" />
        <TweakToggle label="Creed under motto" value={t.showCreed}
          onChange={(v) => setTweak("showCreed", v)} />
        <TweakToggle label="Show Anti-Slate" value={t.showAntiSlate}
          onChange={(v) => setTweak("showAntiSlate", v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
