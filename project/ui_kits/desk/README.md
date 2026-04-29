# Assymetry · Desk UI kit

The decision desk — the only product surface. Newspaper × terminal.

This kit recreates the **d6-anthropic** direction (the chosen one) with the doctrine wired in: state-driven masthead, Discipline Line, posture pressure, witness chips, severity stripes, and an order ticket on every dossier.

## Files

```
index.html             ← interactive front-page → dossier → execution demo
shell.css              ← imports tokens, adds layout-only rules
app.jsx                ← view router; mounts all components
data.jsx               ← shared mock data (witnesses, lanes, slate, ledger)
Masthead.jsx           ← VOL/NO + state pill + equity + motto
Tape.jsx               ← 8-cell macro tape
Nav.jsx                ← italic-display tab navigation
TheReading.jsx         ← editor's posture (italic quote)
DisciplineLine.jsx     ← 7-day smart/dumb bars + adherence %
Slate.jsx              ← ranked dossier list with sparklines
Dossier.jsx            ← right-side drawer: candidate context + ticket
OrderTicket.jsx        ← sized entry, stop, T1/T2, sign+send
Book.jsx               ← live positions table
TheRecord.jsx          ← closed reasonings, graded held/violated
WitnessChip.jsx        ← reusable
PosturePill.jsx        ← reusable
Sparkline.jsx          ← 8-point inline SVG
```

## What's interactive

- Click any dossier on the Front Page → opens the right drawer with reasoning, witnesses, and an order ticket.
- Top tabs cycle through Front Page · The Book · The Record · Diagnostics.
- Posture state cycles (HUNT / EDGE / ATTACK) via a hidden meta-button on the masthead — applies the pressure scale.
- "Sign + send" on the order ticket flashes a confirmation row in the Book.

## What's faked

- No real prices; mock data lifted from `_research/shared.jsx` (PNDLE, MNDR, HLN, AERO, BNGT, AVRO).
- Provenance drawer, Beats, Terminal, War Room, Diagnostics tabs are scaffolded but show a "view stub" — the kit is meant for high-fidelity component reuse, not feature-complete recreation.
- Witness statuses are static; no backend.

## Reusing components elsewhere

Every `.jsx` is a self-contained component that exports to `window`. Drop the script tags from `index.html` into another file and use the components directly.
