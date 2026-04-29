// Tape — 8-cell macro orientation strip directly under the masthead.
function Tape() {
  return (
    <div className="tape">
      {window.TAPE.map(t => (
        <div key={t.k} className="tape-cell">
          <div className="tape-k">{t.k}</div>
          <div className={"tape-v" + (t.dark ? " dark" : "")}>{t.v}</div>
          <div className="tape-s">{t.s}</div>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { Tape });
