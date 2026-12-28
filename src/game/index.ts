// Emberline. A night train on a frozen plateau: keep the boiler up, carry fire to the three signal lamps
// along the roofs, cut the burning wagon loose before the bridge, fight off the frost that hunts the
// light, and reach the far station.
//
// The rules are in sim.ts and pack.ts, the course of the night in night.ts and the shape of the train and the line in layout.ts. This file joins them
// to the kit: input to the rules, and what the rules report to the models, the sound and the read-outs.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, HudLayout, InputState, Kit, RunOptions } from '../platform/kit/types';
import { createSound } from './audio';
import { Effects } from './effects';
import { buildBeasts } from './beasts';
import { buildEngineer } from './engineer';
import { guardPass } from './guard';
import { FIRST_CAR, footing, GUARD, LAMPS, STATION, WAGON } from './layout';
import { makeMaterials, nightEnvironment } from './materials';
import { levelOf, type Part } from './night';
import { clamp, turnTo } from './noise';
import { clearOverlay, drawOverlay } from './overlay';
import { Particles } from './particles';
import { RULES, Sim, type Ending, type Intent, type SimEvent } from './sim';
import { buildStrokes } from './strokes';
import { buildSky, FOG_COLOR, MOON } from './sky';
import { buildTerrain } from './terrain';
import { buildTrain } from './train';

const FOG = 0.0052;
const CAMERA_DISTANCE = 6.4;
/** Height of the view inside a snow shed: over the roofs of the train, under the beams. */
const SHED_VIEW = 5;
const SHADOWS: Record<Kit['quality'], number> = { low: 1024, medium: 1024, high: 2048 };
/** Edge smoothing of the scene before the glow. */
const SAMPLES: Record<Kit['quality'], number> = { low: 0, medium: 0, high: 4 };
/** Where a run is on the line when Old Rime comes. */
const OLD_AT = 4650;

const ENDINGS: Record<Ending, { title: string; reason: string }> = {
  arrived: { title: 'The line is lit', reason: 'Three lamps burning, the fire left behind, and everyone aboard is safe at Far Harrow.' },
  dark: { title: 'They never saw you', reason: 'The train came into Far Harrow with a lamp out. All three must burn at the platform.' },
  fell: { title: 'Lost to the snow', reason: 'You fell from the train. Jump the gaps, and duck to hold on in a gust.' },
  grip: { title: 'You could not hold on', reason: 'One blow too many. Warm your hands in the cab to get your grip back.' },
  pressure: { title: 'The boiler went cold', reason: 'The pressure fell to nothing and the train stopped on the plateau. Go back and shovel sooner.' },
  bridge: { title: 'The bridge is burning', reason: 'The wagon was still coupled at the bridge. Pull the coupling at the tail in time.' },
};

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.1, 1600);
  kit.renderer.toneMappingExposure = 1.25;
  scene.background = FOG_COLOR;
  const fog = new THREE.FogExp2(FOG_COLOR.getHex(), FOG);
  scene.fog = fog;
  scene.environment = nightEnvironment(kit);
  scene.environmentIntensity = 0.7;

  const materials = makeMaterials(kit);
  const terrain = buildTerrain(kit, materials);
  const train = buildTrain(kit, materials);
  const sky = buildSky(kit, materials);
  const engineer = buildEngineer(materials);
  const glow = new Particles(2200, 'glow');
  const smoke = new Particles(800, 'smoke');
  const effects = new Effects(glow, smoke, 1);
  const beasts = buildBeasts(kit, materials, smoke, glow);
  const strokes = buildStrokes(kit, materials, glow, smoke);
  // The patch of dark under the engineer's feet: in a jump it shows where they will come down.
  const patch = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.15).rotateX(-Math.PI / 2), materials.shade.clone());
  patch.renderOrder = 1;
  scene.add(patch, beasts.group, strokes.group, terrain.group, train.group, sky.group, engineer.group, glow.points, smoke.points);

  scene.add(new THREE.HemisphereLight(0x6f8fc4, 0x2a3448, 0.6));
  const moon = new THREE.DirectionalLight(0xa9c4ff, 1.65);
  moon.castShadow = true;
  moon.shadow.camera.left = -26;
  moon.shadow.camera.right = 26;
  moon.shadow.camera.top = 26;
  moon.shadow.camera.bottom = -26;
  moon.shadow.camera.near = 1;
  moon.shadow.camera.far = 110;
  moon.shadow.bias = -0.0006;
  moon.shadow.normalBias = 0.05;
  scene.add(moon, moon.target);
  const lanternLight = new THREE.PointLight(0xffa552, 6, 9, 1.6);
  scene.add(lanternLight);
  const sound = createSound(kit);

  // ---- the player's quality setting, which can change at any moment -------------
  let drawnAt: Kit['quality'] | null = null;
  const tune = () => {
    const { quality } = kit;
    if (quality === drawnAt) return;
    drawnAt = quality;
    const low = quality === 'low';
    terrain.detail(low);
    sky.detail(quality);
    glow.setLimit(low ? 700 : 2200);
    smoke.setLimit(low ? 260 : 800);
    effects.plenty = low ? 0.45 : 1;
    // The kit draws no shadow map at Low: without this the last one drawn would stay on everything.
    moon.castShadow = !low;
    if (moon.shadow.mapSize.x !== SHADOWS[quality]) {
      moon.shadow.mapSize.set(SHADOWS[quality], SHADOWS[quality]);
      moon.shadow.map?.dispose();
      moon.shadow.map = null;
    }
  };

  // ---- the run ---------------------------------------------------------------
  let runs = 0;
  let sim = new Sim(1, 'clear');
  let clock = 0;
  let camYaw = 0;
  let camPitch = 0.27;
  let lookIdle = 0;
  let shake = 0;
  let hurt = 0;
  let stoked = 0;
  let footfall = 0;
  let breathe = 0;
  let prompted = '';
  let device: InputState['device'] = 'keyboard';
  let freeze = 0;
  let punch = 0;
  let danger = 0;
  let sayFor = 0;
  let sayWeight = 0;
  let toldFire = false;
  let cheer = 0;
  /** Frames on the title for which the pack is drawn, too small to see, so its first leap does not stall. */
  let warming = 3;
  const told = new Set<string>();
  let started = false;
  let done = false;
  /** The kit's layout as the end screen left it: a new one of the same size means that screen has gone. */
  let endLayout: HudLayout | null = null;
  let titleTurn = 0;
  /** How far the view has come down to look along the inside of a snow shed, 0 to 1. */
  let covered = 0;
  const focus = new THREE.Vector3(0, 2.9, 2.7);
  const wanted = new THREE.Vector3();
  const lanternAt = new THREE.Vector3();
  const player = new THREE.Vector3();
  const size = new THREE.Vector2();

  const placeCamera = (dt: number, snap: boolean) => {
    // A fallen player drops away from a camera that stays with the train.
    if (sim.falling) wanted.copy(focus); else wanted.set(sim.x * 0.8, sim.y + (sim.ducked ? 1 : 1.35), sim.z);
    if (snap) focus.copy(wanted);
    else {
      focus.x += (wanted.x - focus.x) * (1 - Math.exp(-dt * 12));
      focus.z += (wanted.z - focus.z) * (1 - Math.exp(-dt * 16));
      focus.y += (wanted.y - focus.y) * (1 - Math.exp(-dt * (sim.grounded ? 9 : 5)));
    }
    // On an upright phone the view is narrow: stand further back.
    // With the pack about, a little further still, to see round the fight.
    const distance = CAMERA_DISTANCE * (camera.aspect < 0.8 ? 1.25 : 1) * (1 + danger * 0.16);
    const flat = Math.cos(camPitch) * distance;
    camera.position.set(focus.x + Math.sin(camYaw) * flat, focus.y + Math.sin(camPitch) * distance, focus.z + Math.cos(camYaw) * flat);
    // Never through a roof.
    const low = Math.abs(camera.position.x) < 1.9 ? 4.75 : 1.2;
    // A shed is over the train for two seconds: from above, its roof would hide the player just when they must duck.
    const near = Math.min(focus.z, camera.position.z) - sim.speed * 0.45;
    const back = Math.max(focus.z, camera.position.z) + 1;
    const roofed = sim.beams.some((beam) => beam.kind === 'shed' && sim.s - beam.at + 4.6 > near && sim.s - beam.at - 4.6 < back);
    covered = snap ? (roofed ? 1 : 0) : covered + ((roofed ? 1 : 0) - covered) * (1 - Math.exp(-dt * 9));
    if (camera.position.y > SHED_VIEW) camera.position.y += (SHED_VIEW - camera.position.y) * covered;
    if (camera.position.y < low && !(sim.inCab && Math.abs(turnTo(0, camYaw)) < 1.2)) camera.position.y = low;
    if (shake > 0.001) {
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
      shake *= Math.max(0, 1 - dt * 6);
    }
    // Upright, the lower half belongs to the touch buttons: hold the player above them.
    camera.lookAt(focus.x, focus.y + (camera.aspect < 0.8 ? -0.75 : 0.55) * (1 - covered * 0.7), focus.z);
    camera.updateMatrixWorld();
  };

  /** A line to the player. A weightier one is not cut short by a lighter one. */
  const tell = (text: string, seconds: number, weight = 1) => {
    if (sayFor > 0 && weight < sayWeight) return;
    kit.hud.say(text, seconds);
    sayFor = seconds;
    sayWeight = weight;
  };
  /** The same, once in a run: for what has to be learnt. */
  const teach = (key: string, text: string, seconds: number): boolean => {
    if (told.has(key)) return false;
    told.add(key);
    tell(text, seconds, 3);
    return true;
  };
  const control = (keyboard: string, touch: string, pad: string): string => (device === 'touch' ? touch : device === 'gamepad' ? pad : keyboard);
  const strikeKey = () => control('F or left mouse', 'Shovel', 'Right trigger');
  const jumpKey = () => control('Space', 'Tap Jump', 'A');
  const flashKey = () => control('Shift', 'Tap Flash', 'B');

  const kick = (amount: number) => { if (!kit.reducedMotion) shake = Math.max(shake, amount); };

  /** A moment held still, and the view drawn in or thrown back: the weight of a blow. */
  const weigh = (seconds: number, view: number) => { freeze = Math.max(freeze, seconds); if (!kit.reducedMotion) punch = view; };

  const openPart = (part: Part) => {
    switch (part) {
      case 'cutting': tell('The pines close in. Duck when the bell rings.', 4, 2); break;
      case 'storm': tell('The storm comes down. Gusts are harder and lamps burn faster.', 4.5, 2); break;
      case 'harbour': tell('The storm is lifting. Trim the lamps for the platform.', 4.5, 2); break;
      default:
    }
  };

  /** Where a thing on the train is heard from, -1 left to 1 right, as the view now stands. */
  const side = (x: number, z: number): number => {
    const dx = x - focus.x;
    const dz = z - focus.z;
    return (dx * Math.cos(camYaw) - dz * Math.sin(camYaw)) / (4 + Math.hypot(dx, dz));
  };

  /** Shows and sounds one thing the rules report. */
  const show = (event: SimEvent) => {
    const { x, y, z } = sim;
    switch (event.type) {
      case 'lit': {
        const lamp = LAMPS[event.lamp];
        const left = LAMPS.length - sim.lit;
        sound.play('lit');
        effects.lampLit(lamp.x, lamp.y, lamp.z);
        strokes.pulse(lamp.x, lamp.y + 1.4, lamp.z, 0xffb050, 60);
        if (sim.pack.old === null) tell(left > 0 ? `Lamp lit. ${left} still dark.` : sim.wagonOn ? 'All three lamps burn. Now the wagon.' : 'All three lamps burn. Keep them lit.', 3);
        break;
      }
      case 'blown': {
        const lamp = LAMPS[event.lamp];
        sound.play('blown');
        effects.lampOut(lamp.x, lamp.y, lamp.z);
        tell(sim.pack.wolves.some((wolf) => wolf.state === 'smother' && wolf.lamp === event.lamp) ? 'A wolf has smothered a lamp.' : 'The wind has put a lamp out.', 3, 2);
        break;
      }
      case 'fed': sound.play('fed'); stoked = 1; effects.stoke(); break;
      case 'valve':
        sound.play('valve');
        effects.valve();
        tell('Full pressure. The boiler can take no more.', 2.5);
        break;
      case 'jump': sound.play('jump'); effects.landing(x, y, z); break;
      case 'land': sound.play('land'); effects.landing(x, y, z); break;
      case 'mantle': sound.play('mantle'); kick(0.05); break;
      case 'caught':
        sound.play('mantle');
        hurt = 0.6;
        kick(0.2);
        weigh(0.05, -2);
        if (!teach('edge', `You caught the edge, and it cost you grip. ${jumpKey()} to clear the gaps.`, 4.5)) tell('You caught the edge. Your grip will not take many of those.', 3, 2);
        break;
      case 'gust': sound.play('gust', -sim.gustSide * Math.cos(camYaw) * 0.6); kick(0.08); break;
      case 'dodged': sound.play('dodged'); kick(0.05); break;
      case 'beamhit':
        sound.play('beamhit');
        hurt = 1;
        kick(0.45);
        effects.struck(x, y, z);
        weigh(0.07, 4);
        strokes.pulse(x, y + 1.7, z, 0xffe0b0, 40);
        tell(sim.tooHigh ? 'Struck by a beam. Step down before you duck.' : 'Struck by a beam. Duck when the bell rings.', 3, 2);
        break;
      case 'flarewarn': if (z > GUARD.z0) sound.play('flarewarn'); break;
      case 'flare': if (z > GUARD.z0 - 14) { sound.play('flare'); kick(0.07); } break;
      case 'burnt':
        sound.play('burnt');
        hurt = 1;
        kick(0.3);
        effects.scorched(x, y, z);
        weigh(0.06, 4);
        strokes.pulse(x, y + 1, z, 0xff7a2a, 70);
        tell('The fire caught you. Duck when it roars.', 3, 2);
        break;
      case 'uncoupled':
        sound.play('uncoupled', side(0, GUARD.z1) * 0.5);
        kick(0.3);
        effects.cutLoose();
        weigh(0.08, 5);
        strokes.pulse(0, 3.4, GUARD.z1 + 0.6, 0xffc070, 110);
        tell(sim.lit === 3 ? 'The wagon is away. From here, lantern fire comes only from the firebox.' : 'The wagon is away. Now the lamps.', 4.5, 2);
        break;
      case 'whistle':
        sound.play('whistle');
        if (sim.wagonOn) tell('The bridge is close. Pull the coupling at the tail.', 4.5, 4);
        break;
      case 'bridge': tell('Over the gorge. The girders are low.', 3, 2); break;
      case 'station':
        sound.play('whistle');
        tell(sim.lit === 3 ? 'Far Harrow ahead. Three lamps burning.' : 'Far Harrow ahead, and a lamp is out.', 4.5, 3);
        break;
      case 'nofire':
        sound.play('nofire');
        tell(sim.wagonOn ? 'The lantern is too low. Take fire from the firebox or the burning wagon.' : 'The lantern is too low. Take fire from the firebox.', 3, 2);
        break;
      case 'filled': sound.play('filled'); strokes.pulse(x, y + 1.2, z, 0xffb050, 26); tell(sim.byWagon ? 'The wagon fire has filled your lantern.' : 'The lantern is full. Carry it to the lamps.', 2.6); break;
      case 'flash':
        sound.play('flash');
        if (!kit.reducedMotion) { effects.flashed(x, y, z); strokes.pulse(x, y + 2.2, z, 0xffbc60, 190); }
        weigh(0.05, 6);
        kick(0.12);
        break;
      case 'noflash': sound.play('noflash'); tell('The lantern is too low to flash.', 2, 2); break;
      case 'red': sound.play('red'); tell('In the red: faster, double score, but burning coal falls on the roofs.', 4.5, 2); break;
      case 'coalfall': sound.play('coalfall', side(event.x, event.z)); break;
      case 'singed': sound.play('singed'); hurt = 0.5; kick(0.12); effects.scorched(x, y - 0.6, z); break;
      case 'bitten':
        sound.play('bitten');
        hurt = 1;
        kick(0.35);
        weigh(0.07, 4);
        effects.struck(x, y - 0.6, z);
        strokes.pulse(x, y + 1, z, 0x9fdcff, 44);
        tell('Bitten. Strike a wolf as it crouches, or jump its spring.', 3, 2);
        break;
      case 'robbed':
        sound.play('robbed');
        hurt = 0.7;
        kick(0.2);
        weigh(0.05, 3);
        strokes.pulse(x, y + 1.5, z, 0xffa040, 50);
        tell('An owl took fire from your lantern. Duck under it, or strike it down.', 3, 2);
        break;
      case 'cleared': sound.play('cleared'); strokes.pulse(x, y, z, 0xbfe6ff, 16); break;
      case 'part': openPart(event.part); break;
      case 'coming':
        if (event.what.old) {
          sound.play('oldhowl');
          tell(`Old Rime is coming. It takes ${sim.weather.oldHealth} blows to break him.`, 5, 4);
        } else if (event.what.wolves > 0) {
          sound.play('howl');
          if (!teach('wolf', `Rime wolves hunt the lamps. ${strikeKey()} to strike them off the roof.`, 5.5)) tell(event.what.wolves > 1 ? 'Wolves beside the train.' : 'A wolf beside the train.', 2.5);
        } else teach('owl', `Rime owls hunt your lantern. Duck under them, or ${strikeKey()} to strike and take their fire.`, 5.5);
        break;
      case 'aboard': sound.play('aboard', side(event.x, event.z)); effects.landing(event.x, event.y, event.z); break;
      case 'oldaboard':
        sound.play('oldaboard', side(event.x, event.z));
        kick(0.4);
        effects.shattered(event.x, event.y - 0.6, event.z, false);
        teach('flash', `${flashKey()} to flash the lantern: it staggers him, for a third of your fire.`, 4.5);
        break;
      case 'crouch': sound.play('crouch', side(event.x, event.z)); strokes.pulse(event.x, event.y + 1.2, event.z, 0x7fdcff, 5); break;
      case 'dive': sound.play('dive', side(event.x, event.z)); break;
      case 'struck': {
        const { blow } = event;
        const big = blow.kind === 'oldgone';
        sound.play(blow.kind === 'owl' ? 'owldown' : blow.kind === 'old' ? 'oldstruck' : big ? 'oldgone' : 'struck');
        effects.shattered(blow.x, blow.y, blow.z, big);
        strokes.pulse(blow.x, blow.y + 0.8, blow.z, blow.kind === 'owl' ? 0xffc080 : 0xa8e2ff, big ? 200 : 55);
        weigh(big ? 0.16 : 0.055, big ? 7 : -2.5);
        kick(big ? 0.5 : 0.16);
        if (big) tell('Old Rime is broken. The storm loses its heart.', 4.5, 4);
        else if (blow.kind === 'owl' && sim.flash <= 0.9) tell('Struck down. Its fire is yours.', 2);
        break;
      }
      case 'packgone': sound.play('packgone'); tell('The frost turns back from the lights.', 3, 2); break;
      default: sound.play(event.type);
    }
  };

  /** Everything that is drawn, from the state the rules are in. */
  const animate = (dt: number, playing: boolean) => {
    clock += dt;
    hurt = Math.max(0, hurt - dt * 2.2);
    stoked = Math.max(0, stoked - dt * 2);
    player.set(sim.x, sim.y, sim.z);
    sayFor = Math.max(0, sayFor - dt);
    engineer.group.position.copy(player);
    engineer.group.rotation.y = sim.facing;
    const pace = playing ? Math.min(1, Math.hypot(sim.vx, sim.vz) / RULES.runSpeed) : 0;
    engineer.update(dt, {
      time: clock, speed: pace, grounded: sim.grounded, climb: sim.vy, ducked: sim.ducked, falling: sim.falling, stunned: sim.stun > 0.1,
      working: sim.filling ? 'fire' : sim.working && sim.work.kind === 'lamp' ? 'lamp' : sim.working && sim.work.kind === 'lever' ? 'lever' : 'none',
      swing: sim.swing > 0 ? 1 - sim.swing / RULES.swingTime : 0, inCab: sim.inCab && pace < 0.45,
      gust: sim.sheltered ? 0 : sim.gust * sim.gustSide, facing: sim.facing,
      blow: sim.blow > 0 ? 1 - sim.blow / RULES.blowTime : 0, flash: sim.flash, glare: kit.reducedMotion ? 0 : sim.flash, fire: sim.lantern,
    });
    engineer.group.updateMatrixWorld(true);
    engineer.lantern.getWorldPosition(lanternAt);
    lanternLight.position.set(lanternAt.x + Math.sin(sim.facing) * 0.5, lanternAt.y + 0.6, lanternAt.z + Math.cos(sim.facing) * 0.5);
    // The lantern lights as far as the fire in it allows.
    const low = sim.lantern > 0.02 && sim.lantern < 0.28 ? 0.7 + 0.3 * Math.abs(Math.sin(clock * 8)) : 1;
    lanternLight.intensity = (1.2 + sim.lantern * 9) * low * (0.93 + Math.sin(clock * 15) * 0.07);
    lanternLight.distance = 6 + sim.lantern * 5;
    if (playing && sim.filling && Math.random() < dt * 60) effects.drawn(0, 2.1, 1.3, lanternAt.x, lanternAt.y, lanternAt.z);
    if (playing && sim.byWagon && sim.lantern < 1 && Math.random() < dt * 60) effects.drawn(0, 4.4, WAGON.z0 + 0.3, lanternAt.x, lanternAt.y, lanternAt.z);
    if (warming > 0) { warming -= 1; beasts.warm(wanted.set(0, 0, -20).applyMatrix4(camera.matrixWorld)); } else beasts.update(dt, clock, sim, camera.position);
    strokes.update(dt, clock, sim);
    const haze = FOG * (1 + sim.storm * 1.35);
    fog.density += (haze - fog.density) * Math.min(1, dt * 1.5);
    if (Math.abs(punch) > 0.01) { punch *= Math.max(0, 1 - dt * 9); camera.fov = 58 + punch; camera.updateProjectionMatrix(); }
    if (sim.grounded && !sim.falling && pace > 0.25) {
      footfall += dt * (2.6 + pace * 9.5);
      if (footfall > Math.PI) { footfall -= Math.PI; sound.play('step'); if (!sim.sheltered) effects.footfall(sim.x, sim.y, sim.z); }
    }
    // Breath on the cold air, quicker after a run.
    breathe -= dt * (1 + pace);
    if (breathe <= 0 && !sim.falling) { breathe = 2.3; if (playing) effects.breath(sim.x, sim.y + (sim.ducked ? 0.75 : 1.55), sim.z, Math.sin(sim.facing), Math.cos(sim.facing)); }
    const floor = sim.falling ? null : footing(sim.x, sim.z, sim.wagonOn);
    patch.visible = floor !== null;
    if (floor !== null) {
      const up = clamp((sim.y - floor) / 2.4, 0, 1);
      patch.position.set(sim.x, floor + 0.035, sim.z);
      patch.scale.setScalar(1 - up * 0.45);
      patch.material.opacity = 0.8 - up * 0.35;
    }
    train.update(dt, clock, {
      speed: sim.speed, pressure: sim.pressure, lamps: sim.lamps, wagonOn: sim.wagonOn, flare: sim.flare, flareWarn: sim.flareWarn, stoked,
      openCab: camera.position.z < 1.6 && sim.z < 9 && started, overBridge: terrain.gorge > 0.1, still: kit.reducedMotion,
    });
    terrain.update(sim.s, clock);
    sky.update(dt, clock, camera, sim.speed, 1.2 + sim.gust * sim.gustSide * 15 + sim.storm * 5 * sim.gustSide, sim.storm);
    // Moved in steps, so the edges of the shadows hold still while the player runs.
    moon.target.position.set(0, 2, Math.round(clamp(sim.z, -4, 96) / 4) * 4);
    moon.position.copy(moon.target.position).addScaledVector(MOON, 55);
    effects.run(dt, sim, train.adrift, started && sim.toStation < 170);
    kit.renderer.getDrawingBufferSize(size);
    glow.update(dt, size.y, camera.fov, fog.density);
    smoke.update(dt, size.y, camera.fov, fog.density);
  };

  const hear = (dt: number) => sound.update(dt, {
    speed: sim.speed, pressure: sim.pressure, cab: clamp(1 - (sim.z - 2) / 40, 0, 1),
    fire: sim.wagonOn ? clamp(1 - (WAGON.z0 - sim.z) / 45, 0, 1) : clamp(0.6 - train.adrift / 90, 0, 1),
    gust: sim.sheltered ? sim.gust * 0.4 : sim.gust, hope: sim.lit / 3, bridge: terrain.gorge > 0.1, danger, storm: sim.storm,
    brakes: started && sim.toStation < 230 && !done ? clamp(sim.speed / 16, 0, 1) * clamp((230 - sim.toStation) / 60, 0, 1) : 0,
  });

  const objective = (): string => {
    if (sim.coalFed < 2 && sim.time < 20) return 'Shovel coal into the firebox';
    if (sim.pressure < 0.24) return sim.inCab ? 'Pressure is failing: shovel coal' : 'Pressure is failing: back to the cab';
    const dark = LAMPS.length - sim.lit;
    if (sim.lit === 0 && !sim.everFilled && sim.lantern < 0.9 && sim.relit === 0) return 'Fill your lantern at the firebox';
    // The first way out of the cab: behind the view, and over a gap.
    if (sim.relit === 0 && sim.z < FIRST_CAR && sim.lantern >= RULES.lampFire) return `Turn to the tail. ${jumpKey()} to clear the gaps`;
    if (sim.pack.old) return dark > 0 ? `Break Old Rime. Lamps lit: ${sim.lit} of 3` : 'Break Old Rime before he smothers the lamps';
    if (sim.wagonOn && (dark === 0 || sim.toBridge < 900)) return 'Uncouple the burning wagon at the tail';
    if (dark > 0 && sim.lantern < RULES.lampFire) return sim.wagonOn ? 'Fetch fire: the firebox or the burning wagon' : 'Fetch fire from the firebox';
    if (dark > 0) return `Relight the signal lamps: ${sim.lit} of 3`;
    return 'Keep the lamps lit to Far Harrow';
  };

  /** Says how to do the thing in reach, once each time it comes into reach. */
  const prompt = (input: InputState) => {
    const wantsFire = sim.work.kind === 'coal' && sim.coalFed >= 2 && sim.lantern < 0.9;
    const key = sim.work.kind === 'lamp' ? `lamp${sim.work.lamp}` : wantsFire ? 'fire' : sim.work.kind;
    if (key === prompted) return;
    prompted = key;
    if (key === 'coal' && toldFire && sim.pressure > 0.6) return;
    const hold = input.device === 'touch' ? 'Hold Use' : input.device === 'gamepad' ? 'Hold X' : 'Hold E';
    if (sim.work.kind === 'lamp') { if (sim.lantern >= sim.fireFor(sim.work.lamp)) tell(sim.lamps[sim.work.lamp] > 0 ? `${hold} to trim the lamp` : `${hold} to light the lamp`, 2.5); else tell('The lantern is too low for this lamp', 2.5); }
    else if (sim.work.kind === 'lever') tell(`${hold} to pull the coupling. Duck when the fire roars.`, 4, 2);
    else if (wantsFire) { toldFire = true; tell(`${hold} to take fire into your lantern`, 4); }
    else if (sim.work.kind === 'coal' && sim.pressure < 0.9) {
      const shovel = input.device === 'touch' ? 'Hold Shovel' : input.device === 'gamepad' ? 'Hold right trigger' : 'Hold left mouse or F';
      tell(`${shovel} to feed the fire`, sim.time < 1 ? 6 : 2.5);
    }
  };

  /** How well the night went, for a run that was won. */
  const rating = (): string => {
    const marks = (sim.oldDown ? 1 : 0) + (sim.grip >= 0.5 ? 1 : 0) + (sim.blown <= 4 ? 1 : 0);
    return marks === 3 ? 'Master' : marks === 2 ? 'Driver' : marks === 1 ? 'Fireman' : 'Stoker';
  };

  const finish = (how: Ending) => {
    done = true;
    const won = how === 'arrived';
    sound.play(won ? 'win' : 'lose');
    sound.work(0);
    // Four figures to a row on a phone on its side: labels and values are kept short enough for one line each.
    kit.hud.say('');
    endLayout = null;
    kit.end({
      won,
      title: ENDINGS[how].title,
      reason: ENDINGS[how].reason,
      results: [
        { label: 'Time', value: `${Math.floor(sim.time / 60)}:${String(Math.floor(sim.time % 60)).padStart(2, '0')}` },
        won ? { label: 'Rating', value: rating() } : { label: 'Distance', value: `${(sim.s / 1000).toFixed(1)}/${(STATION / 1000).toFixed(1)} km` },
        { label: 'Lamps', value: `${sim.lit}/3` },
        { label: 'Wagon', value: sim.wagonOn ? 'Coupled' : `${sim.cutAt >= 995 ? `${(sim.cutAt / 1000).toFixed(1)} km` : `${Math.round(sim.cutAt / 10) * 10} m`} early` },
        { label: 'Foes beaten', value: String(sim.wolvesDown + sim.owlsDown) },
        { label: 'Old Rime', value: sim.oldDown ? 'Broken' : sim.s < OLD_AT ? 'Unseen' : 'Escaped' },
      ],
    });
  };

  // ---- drawing, with a soft glow on everything bright --------------------------
  let composer: EffectComposer | null = null;
  let composedAt = '';
  /** The composer keeps the pixel ratio it was made at and multiplies by it: sizes are handed over with it taken out. */
  let composerRatio = 1;
  const sized = new THREE.Vector2();
  const render = (renderer: THREE.WebGLRenderer) => {
    tune();
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sized);
    if (!composer) {
      const target = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: SAMPLES[kit.quality] });
      composer = new EffectComposer(renderer, target);
      composerRatio = renderer.getPixelRatio();
      composer.setSize(sized.x / composerRatio, sized.y / composerRatio);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(guardPass());
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.55, 0.65, 1));
      composer.addPass(new OutputPass());
    }
    const samples = SAMPLES[kit.quality];
    if (composer.renderTarget1.samples !== samples) {
      for (const target of [composer.renderTarget1, composer.renderTarget2]) { target.samples = samples; target.dispose(); }
    }
    const key = `${sized.x}x${sized.y}`;
    if (key !== composedAt) { composedAt = key; composer.setSize(sized.x / composerRatio, sized.y / composerRatio); }
    composer.render();
  };

  /** The world as the title shows it: the train running on, two lamps burning and the third dark. */
  const toTitle = () => {
    sim = new Sim(1, 'clear');
    sim.lamps = [0.8, 0, 0.9];
    sim.lantern = 0.8;
    started = false;
    done = false;
    endLayout = null;
    terrain.setBeams([]);
    train.reset();
    glow.clear();
    smoke.clear();
    shake = 0; hurt = 0; stoked = 0; freeze = 0; punch = 0; danger = 0;
    fog.density = FOG;
    camera.fov = 58;
    camera.updateProjectionMatrix();
  };

  /** Whether the player has left the run for the title. The kit does not say so: it stops a run that has not ended, or its end screen goes. */
  const left = (): boolean => {
    if (!started) return false;
    if (!sim.ending) return true;
    const now = kit.hud.layout();
    if (endLayout && now.width === endLayout.width && now.height === endLayout.height) return now !== endLayout;
    endLayout = now;
    return false;
  };

  const intent: Intent = { x: 0, z: 0, jump: false, duck: false, use: false, shovel: false, flash: false };

  const game: Game = {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      runs += 1;
      sim = new Sim(runs * 97 + Math.floor(Math.random() * 1e6), levelOf(options.difficulty));
      terrain.setBeams(sim.beams);
      train.reset();
      glow.clear();
      smoke.clear();
      camYaw = 0;
      camPitch = 0.27;
      shake = 0; hurt = 0; stoked = 0; prompted = ''; lookIdle = 0;
      freeze = 0; punch = 0; danger = 0; sayFor = 0; toldFire = false; cheer = 0;
      told.clear();
      camera.fov = 58;
      camera.updateProjectionMatrix();
      fog.density = FOG * (1 + sim.storm * 1.35);
      started = true;
      done = false;
      sound.work(0);
      placeCamera(0, true);
    },
    update(dt: number, input: InputState) {
      if (done) return;
      device = input.device;
      camYaw -= input.look.x;
      camPitch = clamp(camPitch - input.look.y, 0.02, 1.2);
      lookIdle = Math.abs(input.look.x) > 0.0005 ? 0 : lookIdle + dt;
      // Running ahead with the view nearly along the train, it settles square to the roofs.
      if (lookIdle > 0.35 && input.move.y > 0.5) {
        const aft = Math.abs(turnTo(camYaw, Math.PI)) < Math.PI / 2 ? Math.PI : 0;
        const off = turnTo(camYaw, aft);
        if (Math.abs(off) < 0.65) camYaw += off * Math.min(1, dt * 2.2);
      }
      intent.x = -Math.sin(camYaw) * input.move.y + Math.cos(camYaw) * input.move.x;
      intent.z = -Math.cos(camYaw) * input.move.y - Math.sin(camYaw) * input.move.x;
      intent.jump = input.pressed('jump');
      intent.duck = input.held('secondary');
      intent.use = input.held('use');
      intent.shovel = input.held('primary');
      intent.flash = input.pressed('dash');
      // A blow holds the moment for a few frames.
      freeze = Math.max(0, freeze - dt);
      const step = freeze > 0 ? dt * 0.15 : dt;
      sim.step(step, intent);
      for (const event of sim.events) show(event);
      const near = sim.pack.wolves.filter((wolf) => wolf.state !== 'flung').length + sim.pack.owls.length;
      danger += (clamp((sim.pack.old ? 0.65 : 0) + near * 0.4, 0, 1) - danger) * Math.min(1, dt * 1.5);
      sound.work(sim.working ? Math.max(0.01, sim.effort) : 0);
      placeCamera(dt, false);
      animate(step, true);
      hear(dt);
      prompt(input);

      const hud = kit.hud;
      hud.objective(objective());
      hud.meter('pressure', 'Boiler pressure', sim.pressure);
      hud.meter('lantern', 'Lantern fire', sim.lantern);
      hud.meter('grip', 'Grip', sim.grip);
      const { old } = sim.pack;
      hud.meter('old', 'Old Rime', old && old.state !== 'chase' ? old.health / sim.weather.oldHealth : null);
      hud.counter('lamps', 'Lamps', `${sim.lit} / 3`);
      hud.counter('line', 'Far Harrow', `${(sim.toStation / 1000).toFixed(1)} km`);
      hud.counter('score', 'Score', String(Math.floor(sim.score)));
      drawOverlay(hud.canvas, hud.layout(), { camera, sim, beams: sim.beams, hurt, reducedMotion: kit.reducedMotion, player });
      if (sim.ending) finish(sim.ending);
    },
    idle(dt: number) {
      clearOverlay(kit.hud.canvas);
      if (left()) toTitle();
      if (!started) {
        // The title: the train runs on across the plateau, short of the gorge, seen from beside it.
        titleTurn += dt * (kit.reducedMotion ? 0 : 0.08);
        sim.s = (sim.s + sim.speed * dt) % 2200;
        // Beside the title card on a wide view the engine stands to the right of it; on a phone, above it.
        const upright = camera.aspect < 0.8;
        camera.position.set(upright ? 9 : 8.2 + Math.sin(titleTurn) * 0.8, upright ? 7 : 4.4, (upright ? -30 : -21) + Math.sin(titleTurn * 0.7) * 1.5);
        camera.lookAt(upright ? 0 : 5.6, upright ? -9 : 3.3, upright ? -6 : 4);
        camera.updateMatrixWorld();
      } else {
        // The end: the train rolls to a stand, or runs on without the player.
        const fell = sim.ending === 'fell' || sim.ending === 'grip';
        const target = fell ? 18 : 0;
        sim.speed += clamp(target - sim.speed, -4 * dt, 4 * dt);
        if (sim.ending !== 'arrived' && sim.ending !== 'dark') sim.s += sim.speed * dt;
        if (fell) sim.z += sim.speed * dt; else camYaw += dt * (kit.reducedMotion ? 0 : 0.1);
        placeCamera(dt, false);
        if (sim.ending === 'arrived') {
          cheer -= dt;
          if (cheer <= 0) { cheer = kit.reducedMotion ? 1.6 : 0.55; effects.welcome(4 + Math.random() * 3, 2, sim.z - 12 + Math.random() * 24); }
        }
      }
      danger *= Math.max(0, 1 - dt);
      animate(dt, false);
      hear(dt);
      sound.work(0);
    },
    snapshot() {
      return {
        score: Math.max(0, Math.floor(sim.score)),
        progress: sim.progress,
        health: sim.falling ? 0 : sim.grip,
        stats: {
          moveSpeed: RULES.runSpeed,
          jumpHeight: Number(((RULES.jumpSpeed * RULES.jumpSpeed) / (2 * RULES.gravity)).toFixed(2)),
          coalPerSwing: RULES.coal,
          boilerPressure: Number(sim.pressure.toFixed(3)),
          trainSpeed: Number(sim.speed.toFixed(1)),
          lampsLit: sim.lit,
          wagonCoupled: sim.wagonOn ? 1 : 0,
          roofPosition: Number(sim.z.toFixed(1)),
          lanternFire: Number(sim.lantern.toFixed(3)),
          flashCost: RULES.flashFire,
          flashReach: RULES.flashReach,
          wolvesNear: sim.pack.wolves.length,
          owlsNear: sim.pack.owls.length,
          storm: Number(sim.storm.toFixed(2)),
        },
      };
    },
  };
  tune();
  toTitle();
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Emberline',
  tagline: 'Keep the fire in. Bring the night train home.',
  briefing: 'Your train races across a frozen plateau with three dark lamps and a burning wagon. Shovel coal, refill your lantern at the firebox, and relight the roof lamps. Cut the wagon before the bridge and reach Far Harrow with all three burning as wolves hunt the light.',
  theme: { accent: '#ffb24a', ink: '#f6ecd9', surface: '#0b1220' },
  actions: { primary: 'Shovel', secondary: 'Duck', jump: 'Jump', use: 'Use', dash: 'Flash' },
  options: [
    { id: 'difficulty', label: 'Level', choices: [{ id: 'clear', label: 'Calm' }, { id: 'frost', label: 'Frost' }, { id: 'blizzard', label: 'Storm' }] },
  ],
  setup,
};
