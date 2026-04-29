// Witness chip — every quoted number names its source.
// states: live · keyed-active · quota · quota-blocked · auth-failed · no-key · dark
function WitnessChip({ name, state, conf, role }) {
  const norm = (state || "live").replace(/_/g, "-");
  const cls = norm === "live" || norm === "keyed-active"
    ? "live"
    : norm === "quota" || norm === "quota-blocked"
    ? "quota-blocked"
    : norm === "auth-failed" || norm === "dark" || norm === "no-key"
    ? "auth-failed"
    : "";
  const dot = cls === "live" ? "●" : cls === "quota-blocked" ? "◐" : "○";
  return (
    <span className={"witness " + cls} title={role || ""}>
      <i style={{ fontStyle: "normal", fontSize: 8 }}>{dot}</i>
      <span>{name}</span>
      {typeof conf === "number" && conf > 0 && (
        <em style={{ fontStyle: "normal", color: "var(--ink-3)", marginLeft: 4 }}>
          {Math.round(conf * 100)}
        </em>
      )}
    </span>
  );
}

Object.assign(window, { WitnessChip });
