// Posture pill — the doctrine's primary classification primitive.
function PosturePill({ posture, sm }) {
  if (!posture) return null;
  const cls = "p-" + posture.toLowerCase().replace(/\s+/g, "-");
  return (
    <span className={"posture " + cls} style={sm ? { padding: "2px 6px", fontSize: 9 } : null}>
      {posture}
    </span>
  );
}

Object.assign(window, { PosturePill });
