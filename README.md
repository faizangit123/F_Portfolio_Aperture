# Aperture

**A portfolio in five interactive instruments**

**[Open Aperture live ↗](https://faizanportfolioaperture.vercel.app/)**

[![Aperture opening with a detailed three-dimensional camera](aperture/proof/desktop.png)](https://faizanportfolioaperture.vercel.app/)

Drag an instrument to rotate it. Open the close-up view and use the slider to change the mechanism. In Work, Stack and Experience, use ← and → to browse the entries. Use ↑ and ↓ to switch chapters and Escape to leave a close-up.

The interface uses React and Three.js. The sound is synthesized in the browser with Web Audio. No external recordings are required. Devices without WebGL2 get local stills and the same portfolio entries.

## Run locally

With Node.js 24 and npm, run the following from the repository root.

```sh
cd aperture
npm ci
npm run dev
```

Open the URL printed by Vite. Run `npm run build` for the production files in `aperture/dist`. Set the hosting project root to `aperture` for the included hosting configurations.

## Check the production build

Start `npm run preview -- --port 5177 --strictPort` after building. Run `npm test` in another terminal inside `aperture` with Microsoft Edge installed. The suite covers navigation, touch, chapter entries, reduced motion, mechanism controls, accessibility and WebGL fallback.

## Ownership

© 2026 Md Faizan. All rights reserved for the original work. Please do not reuse this as a portfolio template or present it as your own. [Usage terms](LICENSE) · [Third-party credits](aperture/public/NOTICES.txt)
