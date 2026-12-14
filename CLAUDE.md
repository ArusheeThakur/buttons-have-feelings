# Buttons Have Feelings

Interactive creative-coding piece (working title was Button Personalities). Stages 0 and 0.5 (setup, repo, deploy) are done; buttons wait for the creative brief.

Repo: https://github.com/arusheethakur/buttons-have-feelings · Live: https://arusheethakur.github.io/buttons-have-feelings/

## Stack (pinned exact, checked together 2026-12-14)
Vite 8.4.3 · React 19.3.1 · TypeScript 7.0.2 · three 0.187.0 (r187) · @react-three/fiber 9.8.2 · @react-three/drei 10.7.9 · gsap 3.15.1 · @gsap/react 2.1.2 · @playwright/test 1.65.2 (dev).

- Fiber 9 caps React at <19.4. Do not bump React past 19.3.x without bumping Fiber.
- Stay on Fiber 9 + WebGLRenderer. Fiber 10 defaults to WebGPU, and Drei's shader materials (MeshTransmissionMaterial, MeshWobbleMaterial) and any GLSL need WebGL.
- `overrides.stats-gl.three = $three` keeps one copy of three (stats-gl would otherwise pull three 0.170).
- npm leaves the fsevents install script blocked on purpose. It isn't needed.

## Rules
- Reuse before writing: Drei components, three/addons, GSAP timelines. No custom physics engine; GSAP drives motion.
- One owner per animated property: GSAP timelines for authored moves, useFrame + refs for continuous motion, never React state per frame.
- Use `useGSAP` with a scope or contextSafe for any GSAP created in event handlers.
- Assets are local files under public/ (hdri/, textures/, fonts/, models/). Always load them with `asset("hdri/x.hdr")` from src/lib/asset.ts, never a bare "/hdri/x.hdr": the app is served under the base path /buttons-have-feelings/. Don't use Drei `<Environment preset>`, which fetches from a remote CDN.
- Only CC0 assets unless a license is recorded in public/ASSETS.md.

## Deploy
- `vite.config.ts` sets `base: "/buttons-have-feelings/"`, including for dev (http://localhost:5173/buttons-have-feelings/).
- Pushing to main runs .github/workflows/deploy.yml (npm ci, then npm run build, then GitHub Pages via Actions).

## Testing / recording
- Playwright runs with `channel: "chrome"` (installed Google Chrome; real GPU through ANGLE Metal). The bundled Chromium for 1.65.2 (build 1255) isn't downloaded.
- FFmpeg isn't on PATH. When recording is needed, add `ffmpeg-static` as a devDependency, following ~/Desktop/loose-threads/record.mjs.
- Project skills are in .claude/skills (see PROVENANCE.md).
