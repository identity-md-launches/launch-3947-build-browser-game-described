// Emberline. A night train on a frozen plateau: keep the boiler up, relight the three signal lamps
// along the roofs, cut the burning wagon loose before the bridge, and reach the far station.
//
// The rules are in sim.ts and the shape of the train and the line in layout.ts. This file joins them
// to the kit: input to the rules, and what the rules report to the models, the sound and the read-outs.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { createSound } from './audio';
import { Effects } from './effects';
import { buildEngineer } from './engineer';
import { GUARD, LAMPS, WAGON } from './layout';
import { makeMaterials, nightEnvironment } from './materials';
import { clamp, turnTo } from './noise';
import { clearOverlay, drawOverlay } from './overlay';
import { Particles } from './particles';
import { RULES, Sim, type Ending, type Intent, type SimEvent } from './sim';
import { buildSky, FOG_COLOR, MOON } from './sky';
import { buildTerrain } from './terrain';
import { buildTrain } from './train';

const FOG = 0.0052;
const CAMERA_DISTANCE = 6.4;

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
  scene.fog = new THREE.FogExp2(FOG_COLOR.getHex(), FOG);
  scene.environment = nightEnvironment(kit);
  scene.environmentIntensity = 0.7;

  const materials = makeMaterials(kit);
  const terrain = buildTerrain(kit, materials);
  const train = buildTrain(kit, materials);
  const sky = buildSky(kit);
  const engineer = buildEngineer(materials);
  const glow = new Particles(kit.quality === 'low' ? 700 : 2200, 'glow');
  const smoke = new Particles(kit.quality === 'low' ? 260 : 800, 'smoke');
  const effects = new Effects(glow, smoke, kit.quality === 'low' ? 0.45 : 1);
  scene.add(terrain.group, train.group, sky.group, engineer.group, glow.points, smoke.points);

  scene.add(new THREE.HemisphereLight(0x6f8fc4, 0x2a3448, 0.6));
  const moon = new THREE.DirectionalLight(0xa9c4ff, 1.65);
  moon.castShadow = true;
  const shadowSize = kit.quality === 'high' ? 2048 : 1024;
  moon.shadow.mapSize.set(shadowSize, shadowSize);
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

  // ---- the run ---------------------------------------------------------------
  let runs = 0;
  let sim = new Sim(1, false);
  let clock = 0;
  let camYaw = 0;
  let camPitch = 0.27;
  let lookIdle = 0;
  let shake = 0;
  let hurt = 0;
  let stoked = 0;
  let footfall = 0;
  let prompted = '';
  let started = false;
  let done = false;
  let titleTurn = 0;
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
    const distance = CAMERA_DISTANCE * (camera.aspect < 0.8 ? 1.25 : 1);
    const flat = Math.cos(camPitch) * distance;
    camera.position.set(focus.x + Math.sin(camYaw) * flat, focus.y + Math.sin(camPitch) * distance, focus.z + Math.cos(camYaw) * flat);
    // Never through a roof.
    const low = Math.abs(camera.position.x) < 1.9 ? 4.75 : 1.2;
    if (camera.position.y < low && !(sim.inCab && Math.abs(turnTo(0, camYaw)) < 1.2)) camera.position.y = low;
    if (shake > 0.001) {
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
      shake *= Math.max(0, 1 - dt * 6);
    }
    // Upright, the lower half belongs to the touch buttons: hold the player above them.
    camera.lookAt(focus.x, focus.y + (camera.aspect < 0.8 ? -0.75 : 0.55), focus.z);
    camera.updateMatrixWorld();
  };

  const kick = (amount: number) => { if (!kit.reducedMotion) shake = Math.max(shake, amount); };

  /** Shows and sounds one thing the rules report. */
  const show = (event: SimEvent) => {
    const { x, y, z } = sim;
    switch (event.type) {
      case 'lit': {
        const lamp = LAMPS[event.lamp];
        const left = LAMPS.length - sim.lit;
        sound.play('lit');
        effects.lampLit(lamp.x, lamp.y, lamp.z);
        kit.hud.say(left > 0 ? `Lamp lit. ${left} still dark.` : sim.wagonOn ? 'All three lamps burn. Now the wagon.' : 'All three lamps burn. Keep them lit.', 3.5);
        break;
      }
      case 'blown': {
        const lamp = LAMPS[event.lamp];
        sound.play('blown');
        effects.lampOut(lamp.x, lamp.y, lamp.z);
        kit.hud.say('The wind has put a lamp out.', 3.5);
        break;
      }
      case 'fed': sound.play('fed'); stoked = 1; effects.stoke(); break;
      case 'valve':
        sound.play('valve');
        effects.valve();
        kit.hud.say('Full pressure. The boiler will hold for a while.', 3);
        break;
      case 'land': sound.play('land'); effects.landing(x, y, z); break;
      case 'mantle': sound.play('mantle'); kick(0.05); break;
      case 'caught': sound.play('mantle'); hurt = 0.6; kick(0.2); kit.hud.say('You caught the edge. Your grip will not take many of those.', 3); break;
      case 'gust': sound.play('gust'); kick(0.08); break;
      case 'dodged': sound.play('dodged'); kick(0.05); break;
      case 'beamhit':
        sound.play('beamhit');
        hurt = 1;
        kick(0.45);
        effects.struck(x, y, z);
        kit.hud.say('Struck by a beam. Duck when the bell sounds.', 3);
        break;
      case 'flarewarn': if (z > GUARD.z0) sound.play('flarewarn'); break;
      case 'flare': if (z > GUARD.z0 - 14) { sound.play('flare'); kick(0.07); } break;
      case 'burnt':
        sound.play('burnt');
        hurt = 1;
        kick(0.3);
        effects.scorched(x, y, z);
        kit.hud.say('The fire caught you. Duck when it roars.', 3);
        break;
      case 'uncoupled':
        sound.play('uncoupled');
        kick(0.3);
        effects.cutLoose();
        kit.hud.say(sim.lit === 3 ? 'The wagon is away. Hold the lamps to Far Harrow.' : 'The wagon is away. Now the lamps.', 4);
        break;
      case 'whistle':
        sound.play('whistle');
        if (sim.wagonOn) kit.hud.say('The bridge is close. Pull the coupling at the tail.', 4.5);
        break;
      case 'bridge': kit.hud.say('Over the gorge. The girders are low.', 3); break;
      case 'station':
        sound.play('whistle');
        kit.hud.say(sim.lit === 3 ? 'Far Harrow ahead. Three lamps burning.' : 'Far Harrow ahead, and a lamp is out.', 4.5);
        break;
      case 'noshovel': sound.play('noshovel'); kit.hud.say('The coal is in the cab, behind the engine.', 2.2); break;
      default: sound.play(event.type);
    }
  };

  /** Everything that is drawn, from the state the rules are in. */
  const animate = (dt: number, playing: boolean) => {
    clock += dt;
    hurt = Math.max(0, hurt - dt * 2.2);
    stoked = Math.max(0, stoked - dt * 2);
    player.set(sim.x, sim.y, sim.z);
    engineer.group.position.copy(player);
    engineer.group.rotation.y = sim.facing;
    const pace = playing ? Math.min(1, Math.hypot(sim.vx, sim.vz) / RULES.runSpeed) : 0;
    engineer.update(dt, {
      time: clock, speed: pace, grounded: sim.grounded, climb: sim.vy, ducked: sim.ducked, falling: sim.falling, stunned: sim.stun > 0.1,
      working: sim.working && sim.work.kind === 'lamp' ? 'lamp' : sim.working && sim.work.kind === 'lever' ? 'lever' : 'none',
      swing: sim.swing > 0 ? 1 - sim.swing / RULES.swingTime : 0, inCab: sim.inCab && pace < 0.45,
      gust: sim.sheltered ? 0 : sim.gust * sim.gustSide, facing: sim.facing,
    });
    engineer.group.updateMatrixWorld(true);
    engineer.lantern.getWorldPosition(lanternAt);
    lanternLight.position.set(lanternAt.x + Math.sin(sim.facing) * 0.5, lanternAt.y + 0.6, lanternAt.z + Math.cos(sim.facing) * 0.5);
    lanternLight.intensity = 6 * (0.93 + Math.sin(clock * 15) * 0.07);
    if (sim.grounded && !sim.falling && pace > 0.25) {
      footfall += dt * (2.6 + pace * 9.5);
      if (footfall > Math.PI) { footfall -= Math.PI; sound.play('step'); }
    }
    train.update(dt, clock, {
      speed: sim.speed, pressure: sim.pressure, lamps: sim.lamps, wagonOn: sim.wagonOn, flare: sim.flare, flareWarn: sim.flareWarn, stoked,
      openCab: camera.position.z < 1.6 && sim.z < 9 && started, overBridge: terrain.gorge > 0.1, still: kit.reducedMotion,
    });
    terrain.update(sim.s, clock);
    sky.update(dt, clock, camera, sim.speed, 1.2 + sim.gust * sim.gustSide * 15);
    moon.target.position.set(0, 2, clamp(sim.z, -4, 96));
    moon.position.copy(moon.target.position).addScaledVector(MOON, 55);
    effects.run(dt, sim, train.adrift, started && sim.toStation < 170);
    kit.renderer.getDrawingBufferSize(size);
    glow.update(dt, size.y, camera.fov, FOG);
    smoke.update(dt, size.y, camera.fov, FOG);
  };

  const hear = (dt: number) => sound.update(dt, {
    speed: sim.speed, pressure: sim.pressure, cab: clamp(1 - (sim.z - 2) / 40, 0, 1),
    fire: sim.wagonOn ? clamp(1 - (WAGON.z0 - sim.z) / 45, 0, 1) : clamp(0.6 - train.adrift / 90, 0, 1),
    gust: sim.sheltered ? sim.gust * 0.4 : sim.gust, hope: sim.lit / 3, bridge: terrain.gorge > 0.1,
  });

  const objective = (): string => {
    if (sim.time < 14 && sim.coalFed < 2) return 'Shovel coal into the firebox';
    if (sim.pressure < 0.24) return 'Pressure is failing: back to the cab';
    const dark = LAMPS.length - sim.lit;
    if (sim.wagonOn && (dark === 0 || sim.toBridge < 900)) return 'Uncouple the burning wagon at the tail';
    if (dark > 0) return `Relight the signal lamps: ${sim.lit} of 3`;
    return 'Keep the lamps lit to Far Harrow';
  };

  /** Says how to do the thing in reach, once each time it comes into reach. */
  const prompt = (input: InputState) => {
    const key = sim.work.kind === 'lamp' ? `lamp${sim.work.lamp}` : sim.work.kind;
    if (key === prompted) return;
    prompted = key;
    const hold = input.device === 'touch' ? 'Hold Use' : input.device === 'gamepad' ? 'Hold X' : 'Hold E';
    if (sim.work.kind === 'lamp') kit.hud.say(sim.lamps[sim.work.lamp] > 0 ? `${hold} to trim the lamp` : `${hold} to light the lamp`, 2.5);
    else if (sim.work.kind === 'lever') kit.hud.say(`${hold} to pull the coupling. Duck from the fire.`, 3);
    else if (sim.work.kind === 'coal' && sim.pressure < 0.9) {
      const shovel = input.device === 'touch' ? 'Hold Shovel' : input.device === 'gamepad' ? 'Hold right trigger' : 'Hold left mouse or F';
      kit.hud.say(`${shovel} to feed the fire`, sim.time < 1 ? 6 : 2.5);
    }
  };

  const finish = (how: Ending) => {
    done = true;
    const won = how === 'arrived';
    sound.play(won ? 'win' : 'lose');
    sound.work(0);
    kit.end({
      won,
      title: ENDINGS[how].title,
      reason: ENDINGS[how].reason,
      results: [
        { label: 'Time', value: `${Math.floor(sim.time / 60)}:${String(Math.floor(sim.time % 60)).padStart(2, '0')}` },
        { label: 'Line run', value: `${(sim.s / 1000).toFixed(1)} km` },
        { label: 'Lamps burning', value: `${sim.lit} of 3` },
        { label: 'Burning wagon', value: sim.wagonOn ? 'Still coupled' : 'Cut loose' },
        { label: 'Coal shovelled', value: String(sim.coalFed) },
        { label: 'Beams ducked', value: String(sim.dodged) },
      ],
    });
  };

  // ---- drawing, with a soft glow on everything bright --------------------------
  let composer: EffectComposer | null = null;
  let composedAt = '';
  const sized = new THREE.Vector2();
  const render = (renderer: THREE.WebGLRenderer) => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sized);
    if (!composer) {
      const target = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
      composer = new EffectComposer(renderer, target);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.55, 0.65, 1));
      composer.addPass(new OutputPass());
    }
    const key = `${sized.x}x${sized.y}`;
    if (key !== composedAt) { composedAt = key; composer.setSize(sized.x, sized.y); }
    composer.render();
  };

  const intent: Intent = { x: 0, z: 0, jump: false, duck: false, use: false, shovel: false };

  const game: Game = {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      runs += 1;
      sim = new Sim(runs * 97 + Math.floor(Math.random() * 1e6), options.weather === 'blizzard');
      terrain.setBeams(sim.beams);
      train.reset();
      glow.clear();
      smoke.clear();
      camYaw = 0;
      camPitch = 0.27;
      shake = 0; hurt = 0; stoked = 0; prompted = ''; lookIdle = 0;
      started = true;
      done = false;
      sound.work(0);
      placeCamera(0, true);
    },
    update(dt: number, input: InputState) {
      if (done) return;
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
      sim.step(dt, intent);
      for (const event of sim.events) {
        // A held button asks again on every frame; the player is told once.
        if (event.type === 'noshovel' && !input.pressed('primary')) continue;
        show(event);
      }
      sound.work(sim.working ? Math.max(0.01, sim.effort) : 0);
      placeCamera(dt, false);
      animate(dt, true);
      hear(dt);
      prompt(input);

      const hud = kit.hud;
      hud.objective(objective());
      hud.meter('pressure', 'Boiler pressure', sim.pressure);
      hud.meter('grip', 'Grip', sim.grip);
      hud.counter('lamps', 'Lamps', `${sim.lit} / 3`);
      hud.counter('score', 'Score', String(Math.floor(sim.score)));
      drawOverlay(hud.canvas, hud.layout(), { camera, sim, beams: sim.beams, hurt, reducedMotion: kit.reducedMotion, player });
      if (sim.ending) finish(sim.ending);
    },
    idle(dt: number) {
      clearOverlay(kit.hud.canvas);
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
      }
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
        },
      };
    },
  };
  // On the title two lamps still burn and the third is dark.
  sim.lamps = [0.8, 0, 0.9];
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Emberline',
  tagline: 'Keep the fire in. Bring the night train home.',
  briefing: 'You drive the night train across a frozen plateau. Shovel coal to hold the boiler pressure, run the roofs to relight three signal lamps, and uncouple the burning wagon before the bridge. Reach Far Harrow with all three lamps lit.',
  theme: { accent: '#ffb24a', ink: '#f6ecd9', surface: '#0b1220' },
  actions: { primary: 'Shovel', secondary: 'Duck', jump: 'Jump', use: 'Use' },
  options: [
    { id: 'weather', label: 'Weather', choices: [{ id: 'clear', label: 'Hard frost' }, { id: 'blizzard', label: 'Blizzard' }] },
  ],
  setup,
};
