# Synthesized Web Audio over audio assets

Accepted

All interface sound (ambient drone, clicks, chimes) is synthesized at runtime with the Web Audio API oscillators in `src/audio/soundEngine.js` — the repo ships zero audio files.

A luxury storefront's sound design must stay subtle and never block first paint. Oscillator synthesis costs no network bytes, starts muted until the customer opts in (autoplay policy compliance), and keeps the entire soundscape tunable in one 130-line module instead of scattered MP3 assets and a player library.

## Consequences

- The sound palette is limited to oscillator-based tones; sampled/recorded sound would require reversing this ADR.
- `soundEngine` is a singleton imported by every interactive component; its mute state is global to the page.
