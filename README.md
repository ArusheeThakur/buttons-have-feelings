# Buttons Have Feelings

An interactive creative-coding piece: a set of 3D buttons, each with its own personality, that react when you hover, press and play with them.

**Live:** https://arusheethakur.github.io/buttons-have-feelings/

## Stack

- [Vite](https://vite.dev) + [React](https://react.dev) + TypeScript
- [Three.js](https://threejs.org) through [React Three Fiber](https://r3f.docs.pmnd.rs) and [Drei](https://drei.docs.pmnd.rs) (WebGL)
- [GSAP](https://gsap.com) for animation timelines
- Playwright for browser checks

Versions are pinned exactly in `package.json`. See `CLAUDE.md` for the compatibility notes.

## Develop locally

Requires Node.js 20.19+ or 22.12+ (24 LTS recommended).

```sh
npm ci            # install from the lockfile
npm run dev       # http://localhost:5173/buttons-have-feelings/
npm run typecheck
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build locally
```

Runtime assets (HDRIs, textures, fonts, models) go in `public/` and are loaded through `asset()` from `src/lib/asset.ts`, so they resolve under the `/buttons-have-feelings/` base path. Their sources and licenses are listed in `public/ASSETS.md`.

## Deployment

Every push to `main` builds and deploys to GitHub Pages through `.github/workflows/deploy.yml`.
