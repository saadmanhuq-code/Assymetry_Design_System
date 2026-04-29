# How We Should Use Claude Design

## Verified Product Facts

Anthropic announced Claude Design on April 17, 2026 as an Anthropic Labs product for polished visual work: designs, prototypes, slides, one-pagers, and related assets. It is powered by Claude Opus 4.7 and is available in research preview for Pro, Max, Team, and Enterprise subscribers.

Official sources:

- Anthropic launch: https://www.anthropic.com/news/claude-design-anthropic-labs
- Claude Design help: https://support.claude.com/en/articles/14604416-get-started-with-claude-design
- Team/Enterprise admin guide: https://support.claude.com/en/articles/14604406-claude-design-admin-guide-for-team-and-enterprise-plans
- Product UX tutorial: https://claude.com/resources/tutorials/using-claude-design-for-prototypes-and-ux
- Canva integration: https://www.canva.com/newsroom/news/canva-claude-design/

## What Matters For Assymetry

Claude Design is best used as a fast design and prototype partner, not as the strategy brain.

Use it to:

- Explore 2-3 serious product directions quickly.
- Build an interactive prototype of the product shell and main screens.
- Test whether the UI explains decisions in plain English.
- Create a finance-terminal style data grid with layered detail.
- Produce an export or handoff bundle for implementation.

Do not use it to:

- Invent trading strategies.
- Invent data sources.
- Decide alpha validity.
- Replace source/proof/strategy architecture.
- Hide uncertainty behind beautiful UI.

## Best Workflow For Us

1. Create a Claude Design project named `Assymetry`.
2. Attach this handoff folder.
3. Ask Claude Design to first build a design system for the product:
   - serious finance terminal
   - information-dense
   - mobile usable
   - plain English first, math/details second
   - no generic SaaS dashboard feel
4. Ask for three distinct directions:
   - `Institutional terminal`: dense grid, command surface, dossier drawer.
   - `Research cockpit`: macro brief, thesis stack, candidate dossier.
   - `Mobile war room`: phone-first brief, alerts, searchable candidate grid.
5. Pick one direction or combine the best parts.
6. Iterate using inline comments for local changes and chat for structural changes.
7. Export as standalone HTML and/or Claude Code handoff.
8. Implement only after we compare the prototype against the current product constraints.

## Claude Design Prompting Rules

Good prompts should include:

- Goal: what screen or flow to create.
- Layout: what goes where.
- Content: exact information to show.
- Audience: stressed operator making crypto decisions.
- Constraints: cache-first, no fake signals, settings hidden, mobile supported.

Use chat for structural changes:

- "Move all runtime/source/key/cloud-training content into Settings."
- "Create 3 alternative data-terminal layouts."
- "Make the candidate detail explain the decision in plain English first."

Use inline comments for specific changes:

- "Make this table header sticky."
- "This cell needs a tooltip explaining the score."
- "This should open a side drawer, not navigate away."

Known limitations:

- It is a research preview.
- Enterprise may have it off by default.
- Large codebases can lag; use this curated folder, not the whole repo.
- Inline comments may sometimes disappear; paste important comments into chat.
- Compact layout can cause save errors; use full view if that happens.
- Claude Design currently has limited usage/audit visibility, so keep exported artifacts locally.

