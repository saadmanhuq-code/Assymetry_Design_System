// Nav — primary tabs. Italic display face, accent underline.
function Nav({ view, setView }) {
  const tabs = [
    ["front",  "The Front Page"],
    ["book",   "The Book"],
    ["record", "The Record"],
    ["diag",   "Diagnostics"],
  ];
  return (
    <nav className="nav">
      {tabs.map(([k, l]) => (
        <button key={k} className={"navi" + (view === k ? " on" : "")} onClick={() => setView(k)}>
          {l}
        </button>
      ))}
      <span className="nav-spacer" />
      <span className="nav-meta">
        Filed 07:00 UTC
        <a onClick={() => setView("record")}>Lanes &amp; Methods ›</a>
        <a onClick={() => setView("diag")}>Diagnostics ›</a>
      </span>
    </nav>
  );
}

Object.assign(window, { Nav });
