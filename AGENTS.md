# talinn-spf60

Luxury skincare landing page for Talinn Sun Protection Cream SPF 60. Vite + vanilla JS, GSAP, Lenis, Lucide. Single-page marketing site with interactive product features (hotspots, formula swatches, exploded 3D formula stack, skin simulator, checkout drawer, world clocks).

## Code conventions

- **No framework.** Features are `init*()` modules in `src/components/` that query their DOM subtree and wire events. Do not introduce React/Vue/templating — see `docs/adr/0001-vanilla-js-vite-over-a-framework.md`.
- **Sound is synthesized, never audio files.** All UI sound goes through the `soundEngine` singleton in `src/audio/soundEngine.js` — see `docs/adr/0002-synthesized-web-audio-over-audio-assets.md`.
- **Domain logic lives in `src/utils/` and is the test seam.** Pure functions (metrics, boutique hours, monogram) are imported by components and unit-tested in `test/`. Do not inline formulas inside `init*()` functions.
- **Domain vocabulary**: read `CONTEXT.md` before writing copy, test names, or identifiers — use its terms (Finish, Formula Layer, Monogram, Boutique Hours, Exposure Timeline) exactly.

## Commands

- `npm run dev` — Vite dev server
- `npm run build` — production build (must pass before push)
- `npm test` — vitest, single run (must pass before push; enforced by the pre-commit hook)

## Agent skills

### Issue tracker

Issues live in GitHub Issues on `zexc66/talinn-spf60`, managed via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `CONTEXT.md` at repo root + `docs/adr/` (created lazily). See `docs/agents/domain.md`.
