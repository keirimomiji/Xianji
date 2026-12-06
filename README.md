<div align="center">
  <img src="public/media/xianji.webp" alt="The 先机 wordmark and an anime character against a starfield" width="920">
  <h1>XIANJI · 先机</h1>
  <p>Every match is a lesson.</p>
  <p><a href="https://keirimomiji.github.io/Xianji/"><strong>Open the Xianji website</strong></a> · <a href="#architecture">Architecture</a> · <a href="#development-status">Status</a> · <a href="#contributing">Contributing</a></p>
  <img src="docs/orbit.svg" alt="" width="920">
</div>

Xianji is an on-device gameplay intelligence project. The proposed engine reviews matches locally, links its observations to game events, and offers evidence-based coaching.

## What would Xianji help you improve?

Xianji is a proposed post-match coach for reviewing recorded gameplay on your own device. You would import a recording or supported replay and receive feedback tied to specific moments, with an explanation of the visible evidence, a possible alternative, and one decision to practise next time.

- **Positioning:** spot exposed crossings or flanks and consider routes that use terrain for cover.
- **Timing and awareness:** revisit what was visible before a push or peek and consider when to pause and scan.
- **Retreat planning:** check whether a position leaves a safe route back to cover.

For example, at **00:09** in the simulated replay, a vehicle crosses an eastern contact’s line of sight. The preset feedback suggests a longer western approach under cover. The practice goal is to identify cover and an exit before crossing open ground—not a promise that an alternate move would win the match.

**Available today:** an interactive, scripted website demo with preset feedback. It cannot yet import or analyse your matches. Engine implementation, supported games, accuracy, hardware requirements, and player improvement are unverified. The planned review happens after play, and visible footage cannot reliably establish player intent or hidden information.

## Project philosophy

- **Keep recordings local.** The proposed engine bundles its inference runtime and processes footage after gameplay.
- **Show the evidence.** A recommendation should identify a replay moment, explain the observation, and mark its uncertainty.
- **Review alternate decisions.** Compare possible plays in context and make it easy to revisit the moments that matter.

## Architecture

The proposed pipeline moves from imported gameplay to advice tied to the source evidence.

```mermaid
flowchart LR
  A[Gameplay capture] --> B[Event detection]
  B --> C[Local vision inference]
  C --> D[Tactical reasoning]
  D --> E[Personalised coaching]
```

## Development status

The interactive website prototype is implemented. The bundled schematic replay illustrates how a match review could work. Engine implementation, game support, model selection, hardware requirements and benchmark results remain unverified.

## Contributing

Open an issue with an example clip or a reproducible website problem. For proposed game packs, describe the mechanic, the observable event, and the review a player should receive. For site changes, check the production build and the affected interactions at desktop and mobile widths before opening a pull request.

<img src="docs/orbit.svg" alt="" width="920">

