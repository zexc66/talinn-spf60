# Vanilla JS + Vite over a framework

Accepted

The storefront is a single marketing page with a handful of interactive features (hotspots, swatches, exploded stack, simulator, drawer, clocks). We build it as vanilla ES modules served by Vite, with GSAP for animation and Lenis for smooth scroll, rather than React/Vue/etc.

A framework's component model, runtime, and hydration buy nothing here: there is no shared state across features, no routing, no server data. Every feature is an `init*()` module that queries its DOM subtree and wires events. Deleting the framework layer keeps the page fast, the build trivial, and the whole site legible in ~1,500 lines.

## Considered Options

- React/Vite — rejected: runtime cost and state machinery for zero cross-feature state.
- Astro/islands — rejected: one page, no content pipeline to justify it.

## Consequences

- No component templating: repeated DOM (e.g. hotspot pins) is hand-written HTML. Accept duplication of static markup over adding a templating step.
- Cross-feature coordination (e.g. the sound engine) happens through explicitly imported singletons, not context/provider mechanisms.
