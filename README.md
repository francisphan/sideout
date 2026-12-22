# Sideout

Volleyball positioning, taught on an animated court: where to stand, and why.

Live: https://francisphan.github.io/sideout/

## Lessons

- **Rotation basics.** The six zones, clockwise rotation on a side-out, and the overlap rule. Drag players around, or tab to one and use the arrow keys, and the pairs that break the rule turn red.
- **Serve receive.** All six rotations of a 5-1 with a libero. Step through before the serve, contact, pass, and set. Each player explains their job in that rotation. A remembered choice of serve receive system: opposite passes (default), outside passes (the opposite hides at the net when front row), or a four-person receive where everyone but the setter and the middle passes.
- **Floor defense.** Perimeter, rotation, and middle-up systems against an attack from either pin or the middle. Base and read positions, shot lanes, and the block shadow.
- **Passing.** Technique, seen side-on: one passer stepped through ready, move, contact and finish, with numbered checkpoints on the body. Forearm pass with a remembered low (default) or tall stance, and a faint ghost of the other stance to compare; overhand receive for high float serves. Plus passing habits and how to read a missed pass.
- **Hitting.** The same side-on view for an attack: a right-hander's four-step approach (footprints on the floor), plant, jump, contact and landing at the net. Full swing, or off-speed with a tip, where the first three phases are identical on purpose. Plus hitting habits and how to read a missed attack.
- **Blocking.** One blocker at the net, side-on, with the opposing hitter across it: ready, read, jump, press and landing. A stuff block that reaches over the net, or a soft block that tilts the ball up to your own team. Footwork along the net, blocking habits and the rules that matter, and how to read a missed block.

Two views of every court lesson, switchable in the top bar: a **perspective** view from behind your own endline with silhouette players that crouch, pass, set, jump and block, and a **whiteboard** view from straight above. Positions are one common way to run each system. Either way you are looking from behind your own endline, so zone 4 is on the left.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # vitest
npm run lint
npm run build      # tsc + vite, output in dist/
```

React 19, TypeScript, Vite. No UI library and no 3D engine: both courts are hand-drawn SVG. The perspective view projects court metres through a fixed pinhole camera (`src/components/projection.ts`), silhouettes are joint lists in `src/data/poses.ts` drawn as thick strokes, and all motion is CSS transitions on transforms and path data.

Court geometry and all positions live in `src/data/`. Every pre-serve formation is checked against the overlap rule in tests, so a change that makes a rotation illegal fails `npm test`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. The Vite `base` is `/sideout/` in production builds.
