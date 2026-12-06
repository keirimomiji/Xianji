<div align="center">
  <img src="public/media/xianji.webp" alt="The 先机 wordmark and an anime character against a starfield" width="920">
  <h1>XIANJI · 先机</h1>
  <p>Every match is a lesson.</p>
  <p><a href="https://keirimomiji.github.io/Xianji/"><strong>Open the Xianji website</strong></a> · <a href="#architecture">Architecture</a> · <a href="#development-status">Status</a> · <a href="#contributing">Contributing</a></p>
  <img src="docs/orbit.svg" alt="" width="920">
</div>

Xianji is an on-device gameplay intelligence project. The proposed engine reviews matches locally, links its observations to game events, and offers evidence-based coaching.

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

The interactive website prototype is implemented. The two local schematic replays illustrate possible War Thunder and Illegal Soccer reviews. Engine implementation, game support, model selection, hardware requirements and benchmark results remain unverified.

## Run the website locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run build
```

## Publish on GitHub Pages

The included workflow builds the site from the `main` branch. In your destination GitHub repository, enable **Settings → Pages → Source → GitHub Actions**, push this project to `main`, then follow the `github-pages` deployment. The workflow sets the source-code link automatically from the destination repository. The site's asset URLs are repository-relative. [GitHub Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

Before making the repository public, confirm the supplied artwork can be redistributed. The website package makes no license grant for those images.

## Contributing

Open an issue with an example clip or a reproducible website problem. For proposed game packs, describe the mechanic, the observable event, and the review a player should receive. For site changes, check the production build and the affected interactions at desktop and mobile widths before opening a pull request.

<img src="docs/orbit.svg" alt="" width="920">

