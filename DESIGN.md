# Emberline: design as built

Stage 2 of 3: depth. Stage 1 made the world and the core loop. The last section, "Validation", records what was checked and what was not.

## Overview

A 3D browser game for one player. You are the engineer of a night train on a frozen plateau, seen from behind, running
the roofs while the train moves. The picture is cold and blue; everything that matters is warm: the firebox, the signal
lamps, the burning wagon, the windows. Warm light means "go here" or "look out", so new things should keep to that.
The creatures are the other pole: pale ice with cyan eyes, never warm, so friend and foe differ at a glance.

Two owners share the screen:

- The platform kit (`src/platform`, protected) draws the title, pause, settings, controls and end screens, the objective,
  meters, counters, notices and touch buttons.
- The game (`src/game`) draws the 3D view and, on `kit.hud.canvas`, the train strip, markers, calls and the work ring.

| File | What it holds |
| --- | --- |
| `src/game/layout.ts` | The train and the line in numbers: carriages, roofs, lamps, beams, bridge, station |
| `src/game/night.ts` | The course of the night: the difficulty table `WEATHER`, the parts of the run, who comes when, the storm |
| `src/game/sim.ts` | The rules, with no drawing or sound: `Sim`, `RULES` |
| `src/game/pack.ts` | The rules of the wolves, Old Rime and the owls: `Pack` |
| `src/game/index.ts` | The `GameDefinition`; joins input, rules, models, sound and read-outs; the camera |
| `src/game/train.ts`, `engineer.ts`, `terrain.ts`, `sky.ts`, `beasts.ts` | The models and the world |
| `src/game/strokes.ts` | Quick answers: the shovel's sweep, the lantern's flash, the light of a blow, burning coal |
| `src/game/materials.ts`, `textures.ts` | Surfaces, painted textures and the reflected night sky |
| `src/game/particles.ts`, `effects.ts` | Smoke, sparks, steam, flame |
| `src/game/overlay.ts`, `audio.ts` | What is drawn over the view; every sound |
| `src/game/build.ts`, `noise.ts` | Welding small shapes into one mesh per material; repeatable noise |

### The run

Everything turns on one fire, moved by hand from place to place:

- **Boiler.** Pressure falls all the time and faster towards the end. One shovel of coal adds 0.085. At zero the run is lost.
- **Lantern.** Fire carried to the lamps. Hold Use at the firebox to fill it, which costs the boiler some pressure. Beside
  the burning wagon it fills by itself, but the wagon flares there, and once cut loose it is no longer a source. The wind
  takes a little always and more in a gust, unless the player ducks.
- **Lamps.** Hold Use for 2 seconds. A dead lamp takes 0.28 of the lantern, a low one less, and gives back some grip. All
  three must burn at the station.
- **Coupling.** 3.2 seconds at the tail, before the bridge at 2.7 km.
- **Shovel as a weapon.** On the roofs the Shovel action strikes.
- **Flash.** 0.3 of the lantern drives off everything within 9 m and staggers Old Rime. It is the same fire the lamps need.
- **In the red.** Over 0.9 pressure the train is faster and distance scores double, but burning coal falls on the first four roofs.

What stands in the way, and what answers it:

| Hazard | What it does | Answer |
| --- | --- | --- |
| Low beam | Takes grip and throws the player back | Duck |
| Gust | Pushes sideways, drains lantern and lamps | Hold against it, or duck |
| Wagon flare | Burns whoever stands at the tail | Duck |
| Rime wolf | Goes for the nearest burning lamp and smothers it; crouches, then springs at a player who comes near | Strike, or jump. Ducking does not help |
| Rime owl | Dives at head height and takes 0.32 of the lantern | Duck, or strike it and gain fire |
| Old Rime | 3 to 5 blows, a longer spring, leaves a lamp to meet the player | Strike, flash, jump. The storm eases when he falls |
| Burning coal | Falls inside a ring, then burns for 7 seconds | Step or jump over it |

Grip is health. The cab warms it back. A slip between carriages or over the side costs grip if there is enough to catch
hold; otherwise it is a fall, and a fall loses.

| Part (`PARTS`) | From | What is new |
| --- | --- | --- |
| Yard | 0 m | Coal, then lantern fire, then the first lamp: nothing attacks |
| Cutting | 560 m | Beams |
| Pack | 1.16 km | First one wolf, then more |
| Gorge | 2.64 km | The deadline for the wagon; low girders |
| Storm | 3.02 km | Owls, then wolves and owls together; harder on lamps, thicker air |
| Old Rime | 4.65 km | The peak |
| Far Harrow | 5.78 km | The storm lifts; the lights drive the pack off; the platform |

`Difficulty` on the title is Clear night, Hard frost or Blizzard. Each changes drain, lamp life, gusts, beam spacing, harm,
storm, pack size, a wolf's warning time, Old Rime's health and the score for arriving.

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
| `FROST` | `#8fe0ff` | Wolves and owls: strip marks, markers and calls |
| `MUTE` | `#b9c4d8` | The bridge mark once the wagon is gone |

Calls use `#ff9d8c` (beam), `#ffb27a` (fire), `#cfe0ff` (gust) and `FROST` (wolf, owl). State is never colour alone: an unlit lamp is a struck
circle and a lit one a flame that shrinks, and every call and marker has words.

Scene: fog and horizon `FOG_COLOR` `#1a2740` (`sky.ts`), moon `#a9c4ff`, sky fill `#6f8fc4`, fires `#ff6a20` to `#ffa648`,
creatures `#9ec6ea` to `#e4f2ff` with eyes `#8fe8ff`. A blow on a creature lights `#a8e2ff`; the lantern's flash `#ffbc60`.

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
Only the nearest lamp needing help gets a marker; the strip shows all three. A lamp being smothered is marked once, as
`Lamp under attack`. With the pack about the camera stands up to 16% further back, and a creature close to the camera is
drawn thin so the player stays in view.

## Elevation and depth

- Depth in the world comes from exponential fog (0.0052, up to 2.35 times that at the height of a storm), one shadow-casting moon that follows the player, small warm
  point lights, and bloom (0.55, threshold 1). Bloom and shadows are off at Low quality.
- The overlay is flat: one translucent plate, no borders or shadows.

## Shapes

Overlay plates have an 8 px radius. Marker triangles point down at a place in view and sideways at one behind the camera.
The carriage roof meshes follow the height rule in `footing()`, so the edge you see is the edge you stand on.

## Components

| Pattern | Source | Use |
| --- | --- | --- |
| Meters and counters | `update` in `index.ts` | Boiler pressure, Lantern fire, Grip, and Old Rime while he is aboard; Lamps, Far Harrow (distance), Score |
| Train strip | `drawStrip` | Player, lamp flames, pressure, beams overhead, wolves (ears), owls (wings), wagon, line to the bridge and station |
| Marker | markers block in `drawOverlay` | A place to go, with its name and distance |
| Call | calls block in `drawOverlay` | `Duck: low beam`, `Duck or strike: owl`, `Duck: fire`, `Strike or jump: wolf`, each with a bar that runs out; `Gust: hold left` |
| Work ring | end of `drawOverlay` | Progress while Use is held, at a lamp, the coupling or the firebox |
| Notice | `tell`, `teach` in `index.ts` | One short sentence; prompts name the control for the device in use. A weightier line is not cut short by a lighter one, and what has to be learnt is said once a run |
| Blow | `weigh`, `kick`, `strokes.pulse` | A hit: 0.05 to 0.16 s held still, a jump of the view, a burst of light and splinters |

`Welder` (`build.ts`) is the way to add models: many shapes, one mesh per material. Reduce motion removes camera shake,
the jump of the view, hit flashes, dims the lantern's flash, title and end camera drift, and the train's sway.

## Do and don't

- Do put new sizes and positions in `layout.ts`, so rules and models agree.
- Do put rules in `sim.ts` and report them as events; show and sound them in `show()` in `index.ts`.
- Do place overlay items from `kit.hud.layout()`, on a plate, with words.
- Don't add a second warm accent for something harmless, or a third overlay text size.
- Do keep the number of lights in the scene constant: one that comes and goes rebuilds every shader and stalls play.
- Do give each new hazard one clear answer, and a call that names it.
- Don't add a light for each new lamp-like object: use an emissive surface and a glow sprite.

## Validation

### How it was checked

**No browser ran for this stage.** Chromium could not start on this machine: system libraries it needs are missing
(`libatk`, `libgbm`, `libasound` and others) and installing them was not permitted. Instead the unchanged kit and game were
run in Node on a simulated page (jsdom), with stand-ins for WebGL and for sound that reject invalid values, real key, touch
and controller events, and the 2D overlay drawn for real. Pictures of the scene came from a small software renderer written
for the check: true shapes, poses, positions and camera, but not the game's shaders, shadows, textures or bloom.

### Commands and results

| Check | Result |
| --- | --- |
| `npm ci` | Installed from the lockfile |
| `npm run build` (source check, then Vite) | Passed, 20 files clean |
| `npx tsc --noEmit` | No errors |
| Whole runs through the kit, Play to end screen and Play again | Clear night won in 5:01, 4:59 and 5:00 (one with reduced motion), Hard frost won in 5:04, Blizzard lost by a fall at 3:37. Progress never fell; objective, meters and counters always present |
| Doing nothing | Lost at 67 s, 59 s and 51 s, easiest to hardest |
| Keyboard, touch and controller events, 16 to 18 checks each | All passed: every action does its job, a wolf bites, an owl robs, ducking lets it by, burning coal hurts |
| Pause and resume | Passed |
| Rules alone, careful scripted player, 30 seeds each | Won 28 (Clear night), 26 (Hard frost), 22 (Blizzard), in about 5 minutes |
| The same player never striking | Won 6, 2 and 0 of 30: the pack has to be dealt with |
| Scripted player who dawdles and misses ducks, 30 seeds each | Won 18, 12 and 1. On Clear night 10 more arrived with a lamp out and 2 fell |
| Overlay plates against the kit's pieces, 6,067 frames at each of 1280x720, 1024x768, 960x540, 844x390, 390x844, 320x568 | No overlap, nothing off the view. The kit's pieces were placed from the numbers in `shell.css`, not measured |
| Shader text | All nine shader sources parse; none was compiled |
| Design probe (`taste.mjs`) | Did not run: it needs the browser |

### Better Interface review

| Domain | Coverage | Result |
| --- | --- | --- |
| Accessibility | Checked: words beside every colour, reduced motion in source and in a full run, three kinds of input, five touch buttons | No new issue. Focus and screen readers not reviewed |
| Layout | Checked: overlap at six sizes, by calculation | Clear of the kit's pieces |
| Writing | Checked: objectives, prompts, calls, endings | One finding, fixed |
| Typography | Checked in source: still two overlay sizes | No change |
| Colors | Calculated: overlay text on its plate over pure white is 4.0:1 at worst (the large beam call) and 4.6:1 or better for small text | Meets 3:1 for large and 4.5:1 for small text |
| UI | Checked on software pictures | Two findings, fixed |

| Severity | Where | Finding and fix |
| --- | --- | --- |
| High | `sim.ts`, `catchEdge`; `night.ts` | An ordinary scripted player fell in 20 of 30 runs on the easiest level, and now falls in 2. The gutter can now be caught, lamps give back grip and blows cost less there |
| Medium | `overlay.ts`, markers | A lamp under attack carried two labels. Now one |
| Medium | `beasts.ts`, `update` | Old Rime could stand between the camera and the player on a phone. Close creatures are now drawn thin |
| Medium | `train.ts` | A light that vanished with the cut wagon would have rebuilt every shader in mid-run. It now stays |
| Low | `index.ts`, `prompt` | The coupling prompt ran to three sentences. Shortened |

### Limitations

- **The final look has not been seen in a browser.** Shader compilation, bloom, the storm's sky, the thinned creatures,
  real layout, sound and frame rate are unverified for this stage. A frame is about 190 to 295 draw calls and 226,000
  triangles, against 120 to 265 calls in stage 1.
- **Share tags are missing.** `index.html` has no favicon, description, `og:title` or `og:image`, and its static title is
  "Game" until the kit sets it. It is a protected platform file, so this is left as it is.
- In stage 1 the probe's `chrome` check failed on the kit's title card (`src/platform/shell.css`, protected). Nothing there changed.
- Difficulty was tuned against scripted players, not people.
