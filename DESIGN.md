# Emberline: design as built

Stage 3 of 3: the finished game. Stage 1 made the world and the core loop, stage 2 its depth. The last section, "Validation", records what was checked and what was not.

## Overview

A 3D browser game for one player. You are the engineer of a night train on a frozen plateau, seen from behind, running
the roofs while the train moves. The picture is cold and blue; everything that matters is warm: the firebox, the signal
lamps, the burning wagon, the windows. Warm light means "go here" or "look out", so new things should keep to that.
The creatures are the other pole: blue ice, darker than the snow they stand on, with cyan eyes and never warm, so friend
and foe differ at a glance.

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
| `src/game/crowd.ts` | The people on the platform at Far Harrow: they stamp, look up the line, wave and cheer |
| `src/game/guard.ts` | A pass between the scene and the bloom that mends broken pixels |
| `src/game/strokes.ts` | Quick answers: the shovel's sweep, the lantern's flash, the light of a blow, burning coal |
| `src/game/materials.ts`, `textures.ts` | Surfaces, painted textures and the reflected night sky |
| `src/game/particles.ts`, `effects.ts` | Smoke, sparks, steam, flame |
| `src/game/overlay.ts`, `audio.ts` | What is drawn over the view; every sound and the music |
| `src/game/build.ts`, `noise.ts` | Welding small shapes into one mesh per material; repeatable noise |

### The run

Everything turns on one fire, moved by hand from place to place:

- **Boiler.** Pressure falls all the time and faster towards the end. One shovel of coal adds 0.085. At zero the run is lost
  at once: this and the bridge are judged as soon as the engine has moved (`outOfTime`), before any work counts, and taking
  fire can itself drain the last of it.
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
| Low beam | Takes grip and throws the player back, whichever way they run | Duck. On the sleeper's water tank and the guard's lookout even a ducked head is too high: step down first, which can be done ducked |
| Gust | Pushes sideways, drains lantern and lamps | Duck. The call never names a side, since the view turns freely |
| Wagon flare | Burns whoever stands at the tail | Duck |
| Rime wolf | Goes for the nearest burning lamp and smothers it; crouches, then springs at a player who comes near | Strike, or jump. Ducking does not help |
| Rime owl | Dives at head height and takes 0.32 of the lantern | Duck, or strike it and gain fire |
| Old Rime | 3 to 5 blows, a longer spring, leaves a lamp to meet the player | Strike, flash, jump. The storm eases when he falls |
| Burning coal | Falls inside a ring, then burns for 7 seconds | Step or jump over it |

Grip is health. The cab warms it back, but grip that has reached zero stays there and ends the run. A slip between carriages or over the side costs grip if there is enough to catch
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

No more than four wolves are about at once (`PACK.most`), and Old Rime's place is always kept for him.

`Level` on the title is Calm, Frost or Storm (ids `clear`, `frost`, `blizzard`). Each changes drain, lamp life, gusts, beam spacing, harm,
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
wolves `#426f9e`, Old Rime `#7fb2dc`, owls `#e4f2ff`, all with eyes `#8fe8ff`. A blow on a creature lights `#a8e2ff`; the lantern's flash `#ffbc60`.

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
The work ring has a place of its own among them and steps down from under a call.
Only the nearest lamp needing help gets a marker; the strip shows all three. A lamp being smothered is marked once, as
`Lamp under attack`. With the pack about the camera stands up to 16% further back, and a creature close to the camera is
drawn thin so the player stays in view. In a snow shed the camera comes down to `SHED_VIEW` (5 m), under the shed's roof.

## Elevation and depth

- Depth in the world comes from exponential fog (0.0052, up to 2.35 times that at the height of a storm), one shadow-casting moon that follows the player, small warm
  point lights, and bloom (0.55, threshold 1). Bloom and shadows are off at Low quality.
- Whatever stands on something has a soft dark patch under it (`Materials.shade`): each vehicle, pine, rock, cabin, wolf and
  person. Under pines, rocks and cabins it is a streak laid down the slope away from the moon, since they stand outside the
  reach of the shadow map. The engineer's own patch stays on the roof in a jump, so it shows where they will land.
- Every surface that is not a light or an effect is a lit `MeshStandardMaterial` with a painted colour and bump texture and
  reflects `nightEnvironment`. The mountains fade into the fog colour at their feet and vanish first in a storm.
- Drawing order at Medium and High: scene, `guardPass`, bloom, output. Keep the guard before the bloom: one pixel that is
  not a number would otherwise turn the whole view black.
- The overlay is flat: one translucent plate, no borders or shadows.

### Quality

The setting acts at once, on the title or in the middle of a run (`tune` in `index.ts`). Everything is built at its fullest and
drawn in part, so no scenery is rebuilt.

| | Low | Medium | High |
| --- | --- | --- | --- |
| Country ahead, pines tried per strip | 330 m, 34 | 510 m, 72 | 510 m, 72 |
| Snowflakes | 1,800 | 4,500 | 8,000 |
| Glowing and smoke points | 700, 260 | 2,200, 800 | 2,200, 800 |
| Shadow map | none | 1024 | 2048 |
| Glow, edge smoothing | none | glow | glow, 4 samples |

Render targets are the size of the drawing buffer. `EffectComposer` multiplies by the pixel ratio it was made at, so sizes are
handed to it with that ratio taken out.

## Shapes

Overlay plates have an 8 px radius. Marker triangles point down at a place in view and sideways at one behind the camera.
The carriage roof meshes follow the height rule in `footing()`, so the edge you see is the edge you stand on.

## Components

| Pattern | Source | Use |
| --- | --- | --- |
| Meters and counters | `update` in `index.ts` | Boiler pressure, Lantern fire, Grip, and Old Rime while he is aboard; Lamps, Far Harrow (distance), Score |
| Train strip | `drawStrip` | Player, lamp flames, pressure, beams overhead, wolves (ears), owls (wings), wagon, line to the bridge and station |
| Marker | markers block in `drawOverlay` | A place to go, with its name and distance |
| Call | calls block in `drawOverlay` | `Duck: low beam`, `Duck or strike: owl`, `Duck: fire`, `Strike or jump: wolf`, each with a bar that runs out; `Step down, then duck` where ducking is not enough; `Duck: gust` |
| First lesson | `objective` in `index.ts` | Coal, then lantern fire, then `Turn to the tail. Space to clear the gaps` in the player's own control, until they reach the first carriage. The first missed gap says it again |
| End figures | `finish` in `index.ts` | Six short pairs (`Lamps 3/3`, `Wagon 1.8 km early`). Keep each to one line: four stand in a row on a phone on its side |
| Back to the title | `toTitle`, `left` in `index.ts` | The title view returns after a run is quit and after the end screen |
| Work ring | end of `drawOverlay` | Progress while Use is held, at a lamp, the coupling or the firebox |
| Notice | `tell`, `teach` in `index.ts` | One short sentence; prompts name the control for the device in use. A weightier line is not cut short by a lighter one, and what has to be learnt is said once a run |
| Blow | `weigh`, `kick`, `strokes.pulse` | A hit: 0.05 to 0.16 s held still, a jump of the view, a burst of light and splinters |

`Welder` (`build.ts`) is the way to add models: many shapes, one mesh per material. Reduce motion removes camera shake,
the jump of the view, hit flashes, title and end camera drift, and the train's sway. The lantern's flash becomes a still amber
ring round the engineer with no sparks, and no event throws more light than a full lantern (`CALM_LIGHT`).

## Sound

All of it is made in `audio.ts` and goes through one limiter to `kit.audio.out`.

- **Bed.** Wind, rumble, the engine's four-beat chuff and the rail joints, all tied to speed, pressure and storm. Fire by the
  firebox and the burning wagon. Over the gorge the rails ring.
- **Music.** Four chords of eight seconds and a tune (`TUNE`). With no lamp lit only the first note of each chord is left.
  Each lamp brings back more of it, and a bass line joins at two. The pack silences the tune and brings in a drum.
- **Warnings.** A bell for a beam, a rising wind for a gust, a low roar for a flare, a ringing gauge under 0.24 pressure.
- **Events.** One effect for every event in `SimEvent`. Those with a place on the train are heard from their side of the view.

## Do and don't

- Do put new sizes and positions in `layout.ts`, so rules and models agree.
- Do put rules in `sim.ts` and report them as events; show and sound them in `show()` in `index.ts`.
- Do place overlay items from `kit.hud.layout()`, on a plate, with words.
- Don't add a second warm accent for something harmless, or a third overlay text size.
- Do keep the number of lights in the scene constant: one that comes and goes rebuilds every shader and stalls play.
- Do seat things on the snow with `lie()` in `fill`, which reads the drawn mesh. `ground()` is finer than what is drawn.
- Do give each new hazard one clear answer, and a call that names it.
- Do lay long straight pieces with `Welder.beam`, in 12 m lengths. One box hundreds of metres long, seen edge on, breaks into
  bright dashes that show through the train.
- Don't add a light for each new lamp-like object: use an emissive surface and a glow sprite.

## Validation

### How it was checked

Headless Chromium ran the real kit and game with software WebGL. A script played whole runs with real keyboard, touch and
controller events, on a clock faster than life and with the 3D drawing switched off between the frames that were looked at.
The rules were also run alone, 90 full runs over the three levels, and at the exact moments a review had questioned. The
build before this revision was put through the same tests, so each fault was seen first and then seen gone.

### Commands and results

| Check | Result |
| --- | --- |
| `npm ci`, `npm run build` (source check, then Vite) | Passed, no findings |
| `npx tsc --noEmit` | No errors |
| Keyboard, 1280x720, Calm | Won in 5:08 |
| Touch, 390x844, Calm | Won in 5:09 |
| Touch, 844x390, Calm | Won in 5:05 |
| Controller, 1280x720, Frost | Lost at the station with a lamp out, 5:10. An earlier run in this revision won in 5:09 |
| Rules alone, 30 runs a level | Calm 21 won, Frost 17, Storm 10. Old Rime came in all 85 runs that got past his point on the line |
| Doing nothing, Calm | Lost at 1:07 |
| The kit's pieces against each other and the edges of the view | No overlap and nothing off the view in all four runs |
| End screens at 844x390: a win and four kinds of loss | One line per figure, both buttons in view, nothing to scroll |
| Progress | Never fell |
| Requests | Three in a whole run: the page, its script and its stylesheet |
| Render target at 320x700 with 2x pixels | 640x1400, the same as the drawing buffer (was 1280x2800) |
| Low chosen during play, first cab view | 180,396 triangles, the same as when it starts at Low (choosing it live drew 310,086 before) |
| Reduce motion, lantern flash at 390x844 | Mean brightness 0.201 before and 0.199 after (was 0.288 after) |
| Sound, built export | Playing in the cab, 0.25 peak level as the kit measures it |

### Design probe

`taste.mjs` ran on the built export at 320, 390 and 1440 wide. Software drawing is too slow for its time limit, so for this
run WebGL drawing was switched off: it measured the page and its text, not the 3D picture. 14 of 16 checks passed. The two that
did not are both in protected platform files: the title card has a border and a shadow, and `index.html` has no share tags.
The first screen has 56 words of prose, against a limit of 60 at 390 wide.

### Better Interface review

| Domain | Coverage | Result |
| --- | --- | --- |
| Accessibility | Reduce motion measured, words beside every colour, three kinds of input | One finding, fixed. Screen readers not reviewed |
| Layout | Four sizes measured, 320 wide included | Two findings, fixed |
| Writing | Title, briefing, objectives, calls, endings | Four findings, fixed |
| Typography | Overlay still has two text sizes | No change |
| Colors | Looked at in drawn frames; text contrast on the title measured by the probe | No change |
| UI | Looked at in drawn frames on every layout | Two findings, fixed |

| Severity | Where | Finding and fix |
| --- | --- | --- |
| High | `index.ts`, `options` | The three level names ran off a 320-wide screen. Shorter names fit |
| High | `index.ts`, `finish` | Long figures pushed Play again out of view on a phone on its side. Shorter labels and values fit |
| Medium | `strokes.ts`, `update` | The lantern's flash lit much of the view with Reduce motion on. It is now a still ring |
| Medium | `overlay.ts`, calls | A gust call named a side that was wrong when looking across the train, and a beam call said to duck where ducking could not help. Both now name what works |
| Medium | `index.ts`, `objective` | Nothing taught the turn and the first jump. The objective now does |
| Medium | `index.ts`, `briefing` | Too long for a phone, and it left out the firebox. Cut to 47 words |
| Medium | `terrain.ts`, rails | Rails seen edge on broke into bright dashes that showed through the roofs. Laid in short lengths, without relief |
| Low | `index.ts`, `idle` | The title kept the last run's view. It now returns to its own |

### Limitations

- **Frame rate on a real graphics card is not measured.** There was only a software renderer, so 30 frames a second at 1280 by
  720 is unconfirmed. A frame at High drew about 355,000 triangles in 238 calls in the cab, shadows and glow included.
- **Share tags are missing.** `index.html` has no favicon, description, `og:title` or `og:image`, and its static title is
  "Game" until the kit sets it. It is a protected platform file, so this is left as it is.
- At Low quality there is no bloom and no guard pass, so an edge-on surface can still show a one-pixel hairline.
- No person has played it on a phone or a controller. Difficulty was tuned against scripted players.
