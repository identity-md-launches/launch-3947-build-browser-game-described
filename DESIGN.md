# Emberline: design as built

Stage 1 of 3: the world and the core loop. The last section, "Validation", records what was checked and what was not.

## Overview

A 3D browser game for one player. You are the engineer of a night train on a frozen plateau, seen from behind, running
the roofs while the train moves. The picture is cold and blue; everything that matters is warm: the firebox, the signal
lamps, the burning wagon, the windows. Warm light means "go here" or "look out", so new things should keep to that.

Two owners share the screen:

- The platform kit (`src/platform`, protected) draws the title, pause, settings, controls and end screens, the objective,
  meters, counters, notices and touch buttons.
- The game (`src/game`) draws the 3D view and, on `kit.hud.canvas`, the train strip, markers, calls and the work ring.

| File | What it holds |
| --- | --- |
| `src/game/layout.ts` | The train and the line in numbers: carriages, roofs, lamps, beams, bridge, station |
| `src/game/sim.ts` | The rules, with no drawing or sound: `Sim`, `RULES` |
| `src/game/index.ts` | The `GameDefinition`; joins input, rules, models, sound and read-outs; the camera |
| `src/game/train.ts`, `engineer.ts`, `terrain.ts`, `sky.ts` | The models and the world |
| `src/game/materials.ts`, `textures.ts` | Surfaces, painted textures and the reflected night sky |
| `src/game/particles.ts`, `effects.ts` | Smoke, sparks, steam, flame |
| `src/game/overlay.ts`, `audio.ts` | What is drawn over the view; every sound |
| `src/game/build.ts`, `noise.ts` | Welding small shapes into one mesh per material; repeatable noise |

### The run

- Boiler pressure falls all the time and faster towards the end. Each shovel of coal adds 0.085. At zero the run is lost.
- Three signal lamps on carriages 2, 4 and 6. Hold Use for 2 seconds to light one. Flames burn down over about three
  minutes, faster in gusts, and can be topped up. All three must burn at the station.
- The coupling at the tail takes 3.2 seconds. The run is lost if the wagon is still on at the bridge, 2.7 km out.
- Low beams come over the roofs, gusts push sideways, and the burning wagon flares over the coupling. Duck answers all
  three, but nothing gets done while ducked.
- Grip is health. Blows cost it, the cab warms it back. Slipping between two carriages costs grip if there is enough to
  catch the edge. Falling off the side always loses.
- `Weather` on the title is Hard frost or Blizzard. Blizzard drains faster, hits harder and sets the beams closer.

## Colors

Kit theme, set in `gameDefinition.theme` (`src/game/index.ts`):

| Role | Value |
| --- | --- |
| `accent`: meter fill, objective rule, tagline dot | `#ffb24a` |
| `ink`: heads-up text | `#f6ecd9` |
| `surface` | `#0b1220` |

The kit's menu card uses its own light tokens (`--t-*` in `src/platform/shell.css`).

Overlay (constants at the top of `src/game/overlay.ts`):

| Constant | Value | Job |
| --- | --- | --- |
| `INK` | `#f6ecd9` | Text, the player's mark, line already run |
| `PLATE` | `rgba(8, 13, 24, 0.72)` | Backing for all overlay text |
| `FLAME` | `#ffb24a` | A burning lamp, a lamp to visit, the work ring |
| `FIRE` | `#ff7a4a` | Danger: burning wagon, low lamp, low pressure |
| `COLD` | `#a9b7cf` | A lamp that is out |
| `MUTE` | `#b9c4d8` | The bridge mark once the wagon is gone |

Calls use `#ff9d8c` (beam), `#ffb27a` (fire) and `#cfe0ff` (gust). State is never colour alone: an unlit lamp is a struck
circle and a lit one a flame that shrinks, and every call and marker has words.

Scene: fog and horizon `FOG_COLOR` `#1a2740` (`sky.ts`), moon `#a9c4ff`, sky fill `#6f8fc4`, fires `#ff6a20` to `#ffa648`.

## Typography

- Menus use Rubik, bundled in the kit's stylesheet.
- The overlay uses the system sans stack (`FACE`) in two sizes only: `SMALL` 600 12px for labels and distances, `CALL`
  800 20px for the one thing to do this second.
- Painted signs in the world (carriage names, the station board) use bold Georgia with a serif fallback.
- Sentence case in everything the game writes. The kit sets its in-play labels in capitals.

## Layout

The overlay holds no fixed positions. `stripBox` and `drawOverlay` place everything from `kit.hud.layout()` each frame.

| Kit shape | Train strip | Camera |
| --- | --- | --- |
| `wide` | Top right, up to 430 px | 6.4 m behind |
| `upright` | Full-width row under the objective and pause button | 8 m behind, player held above the touch buttons |
| `short` | Between the objective and the counters, or under the top row if under 240 px | 6.4 m behind |

Markers and calls stay inside `free`, below the strip. Each marker takes the nearest free row, so none covers another.
Only the nearest lamp needing help gets a marker; the strip shows all three.

## Elevation and depth

- Depth in the world comes from exponential fog (0.0052), one shadow-casting moon that follows the player, small warm
  point lights, and bloom (0.55, threshold 1). Bloom and shadows are off at Low quality.
- The overlay is flat: one translucent plate, no borders or shadows.

## Shapes

Overlay plates have an 8 px radius. Marker triangles point down at a place in view and sideways at one behind the camera.
The carriage roof meshes follow the height rule in `footing()`, so the edge you see is the edge you stand on.

## Components

| Pattern | Source | Use |
| --- | --- | --- |
| Train strip | `drawStrip` | Player, lamp flames, pressure, beams overhead, wagon, line to the bridge and station |
| Marker | markers block in `drawOverlay` | A place to go, with its name and distance |
| Call | calls block in `drawOverlay` | `Duck: low beam` with a time bar, `Duck: fire`, `Gust: hold left` |
| Work ring | end of `drawOverlay` | Progress while Use is held |
| Notice | `kit.hud.say` | One short sentence; prompts name the control for the device in use |

`Welder` (`build.ts`) is the way to add models: many shapes, one mesh per material. Reduce motion removes camera shake,
hit flashes, title and end camera drift, and the train's sway.

## Do and don't

- Do put new sizes and positions in `layout.ts`, so rules and models agree.
- Do put rules in `sim.ts` and report them as events; show and sound them in `show()` in `index.ts`.
- Do place overlay items from `kit.hud.layout()`, on a plate, with words.
- Don't add a second warm accent for something harmless, or a third overlay text size.
- Don't add a light for each new lamp-like object: use an emissive surface and a glow sprite.

## Validation

### Commands and results

| Check | Result |
| --- | --- |
| `npm ci` | Installed from the lockfile |
| `npm run build` (source check, then Vite) | Passed, 16 files clean |
| `npx tsc --noEmit` | No errors |
| Rules alone, 80 seeded runs by a scripted player, standard weather | 74 won, 6 fell |
| Rules alone, doing nothing | Lost at 69 s standard, 58 s in a blizzard |
| Browser, keyboard events, Play to the end screen (instrumented copy) | Won in 4:39; progress never fell; no console errors |
| Browser, real `dist/` under a subpath: Low quality, Play, pause, resume, do nothing, Play again | Lost at 68.5 s; restarted from zero; no console errors or failed requests |
| Browser, touch events: shovel, look, move, jump, duck | All worked |
| Browser, simulated controller: shovel, move, look, jump, duck, light a lamp | All worked |
| Screenshots viewed: 1280x720, 1024x768, 960x540, 844x390, 390x844, 320x568 | No overlap with the kit's pieces after the fixes below |
| Design probe (`taste.mjs`) at 320, 390 and 1440 | 14 of 16 checks passed |

The browser was headless Chromium with software rendering. Frames were stepped by the test instead of running live, and
the probe ran with the page's frame loop held after three frames.

### Better Interface review

| Domain | Coverage | Result |
| --- | --- | --- |
| Accessibility | Checked: words beside colour, reduced motion in source, touch and controller input, focus ring on Play | Fixed below; no screen reader used |
| Layout | Checked at the six sizes above | Fixed below |
| Writing | Checked: prompts, objectives, endings | Prompts name the control; each loss says what to do next time |
| Typography | Checked by probe on the title and by eye on the overlay | Two overlay sizes |
| Colors | Probe measured title text at 4.5:1 or better; text over the moving scene not measured | Plates back all overlay text |
| UI | Checked by eye | Flat plates, no decorative motion |

Findings fixed:

| Severity | Where | Finding and fix |
| --- | --- | --- |
| High | `sim.ts`, `catchEdge` | A beam hit in mid-jump was an unavoidable loss. A slip between carriages now costs grip instead; scripted wins rose from 41 to 74 of 80 |
| Medium | `index.ts`, `idle` | The title card hid the engine. The camera now frames it beside the card, or above it on a phone |
| Medium | `overlay.ts`, markers | Four stacked labels hid the train. Now only the nearest lamp is marked |
| Medium | `index.ts`, `placeCamera` | Touch buttons covered the player on small upright phones. The player is now held higher |
| Medium | `train.ts`, `index.ts` | Lamps and firebox burned out to white. Lights reduced |
| Low | `terrain.ts`, `textures.ts` | Hard cracks on the pines and stripes in the snow. Relief softened |

### Limitations

- **Share tags are missing.** `index.html` has no favicon, description, `og:title` or `og:image`, and its static title is
  "Game" until the kit sets it. It is a protected platform file, so this is left as it is and the probe's `share` check fails.
- The probe's `chrome` check fails on the kit's title card, which has a border and a shadow (`src/platform/shell.css`, protected).
- Frame rate on a real graphics card was not measured. A frame is about 120 to 265 draw calls and 250,000 to 305,000 triangles.
- On a 320 px wide phone the touch buttons still cover part of the engineer's legs.
- Not tested: physical phones, a physical controller, real mouse capture, screen readers, browser zoom, and how it sounds
  to a person (only that sound was being produced).
- The blizzard and the balance of the standard run were tuned against a scripted player, not people.
