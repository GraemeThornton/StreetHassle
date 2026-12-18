# Working on Street Hassle

This is a browser game built with Three.js, JavaScript modules and Vite. The Unreal prototype was retired. Start with [game design](GAME_DESIGN.md) and [art direction](ART_DIRECTION.md). They preserve the decisions from the original local session.

## Run in a fresh checkout

Use Node.js 24 and npm. From the repository root run

```sh
npm ci
npm run build
npm run dev -- --host 127.0.0.1
```

Open the URL Vite prints in a WebGL 2 capable browser. For a remote workspace with a preview proxy, use its forwarded port and bind Vite to the interface the proxy requires. The production output is in `dist/`. No backend or application secrets are needed.

## File map

- `index.html` contains the title, HUD, placement controls and styling. The title uses `ConceptArt/14-Town-Cast.png`.
- `game.js` builds the orthographic scene, shop rows, sprite materials, raycast placement, shopper movement and round loop. The promenade runs along X. Y is up and the near shops are on positive Z.
- `ConceptArt/15-Shoppers.png` supplies seven shoppers and the juggler in the final cell. Preserve the atlas order or update the UV mapping and role selection together. Asset paths are case-sensitive on Linux.
- Keep source art, the npm lockfile and these notes in version control. Exclude dependencies, build output, credentials and machine-specific files.

## Check a change

Run `npm run build`. There is currently no automated test suite. A successful build alone does not confirm rendering or input. When a browser is available, check the following.

1. Start opens the street with £80. Place a £30 stand and verify £50 remains. Undo restores £80.
2. Try placing two items on the same spot. The rejected placement should cost nothing.
3. Place a juggler and start a round. Check the timer, arrivals, both directions of travel, sprite edges and changes to happiness or takings.
4. After closing, check the summary, retained placements and available next round. Resize the viewport and check that controls remain usable.

Report which checks ran and any limitations. Keep tuning assumptions distinct from agreed design decisions when updating the notes.
