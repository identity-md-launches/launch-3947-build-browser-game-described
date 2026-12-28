// What the game draws over the view: a strip that shows the whole train (who is where, which lamps
// burn, where the next beam is) above the line still to run, markers on the places to go, the ring
// that fills while the player works, and the calls to duck and to brace.
//
// Everything is placed from kit.hud.layout(), read on every frame.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';
import { BEAM, BRIDGE, CARS, GUARD, LAMPS, STATION, TRAIN_END, type Beam } from './layout';
import { PACK } from './pack';
import { RULES, type Sim } from './sim';

export interface OverlayState {
  camera: THREE.PerspectiveCamera;
  sim: Sim;
  beams: Beam[];
  /** 1 right after a blow, falling to 0. */
  hurt: number;
  reducedMotion: boolean;
  /** Where the player is, for the calls drawn over them. */
  player: THREE.Vector3;
}

interface Box { l: number; t: number; r: number; b: number }

const INK = '#f6ecd9';
const MUTE = '#b9c4d8';
const PLATE = 'rgba(8, 13, 24, 0.72)';
const FLAME = '#ffb24a';
const FIRE = '#ff7a4a';
const COLD = '#a9b7cf';
const FROST = '#8fe0ff';
const FACE = 'ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif';
const SMALL = `600 12px ${FACE}`;
const CALL = `800 20px ${FACE}`;
const NOSE = -10.6;
const view = new THREE.Vector3();

export function clearOverlay(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
}

/** The strip's place: the room right of the objective where there is enough, or a row under it. */
function stripBox(layout: HudLayout): Box {
  const { width, inset, free } = layout;
  const left = (layout.objective ? layout.objective.right : inset.left) + 20;
  let right = width - inset.right - 20;
  for (const piece of [layout.pause, layout.counters]) {
    if (piece && piece.top + piece.bottom < layout.height && piece.left > left) right = Math.min(right, piece.left - 16);
  }
  if (layout.shape !== 'upright' && right - left >= 240) {
    const wide = Math.min(right - left, 430);
    return { l: right - wide, t: inset.top + 12, r: right, b: inset.top + 64 };
  }
  const edge = layout.shape === 'upright' ? 12 : 16;
  const wide = Math.min(free.right - free.left - edge * 2, 430);
  return { l: free.left + edge, t: free.top + 8, r: free.left + edge + wide, b: free.top + 60 };
}

function plate(ctx: CanvasRenderingContext2D, box: Box): void {
  ctx.fillStyle = PLATE;
  ctx.beginPath();
  ctx.roundRect(box.l, box.t, box.r - box.l, box.b - box.t, 8);
  ctx.fill();
}

const far = (metres: number): string => (metres >= 1000 ? `${(metres / 1000).toFixed(1)} km` : `${Math.ceil(metres / 10) * 10} m`);

function flameShape(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.quadraticCurveTo(x + size * 0.85, y, x, y + size * 0.55);
  ctx.quadraticCurveTo(x - size * 0.85, y, x, y - size);
  ctx.fill();
}

function drawStrip(ctx: CanvasRenderingContext2D, box: Box, state: OverlayState): void {
  const { sim } = state;
  plate(ctx, box);
  const l = box.l + 12;
  const r = box.r - 12;
  const top = box.t + 19;
  // The engine is on the right, so the strip runs the way the train does.
  const span = TRAIN_END - NOSE;
  const at = (z: number): number => r - ((z - NOSE) / span) * (r - l);
  const bar = (z0: number, z1: number, y: number, h: number) => ctx.fillRect(at(z1), y, at(z0) - at(z1), h);
  ctx.fillStyle = '#8f9db6';
  bar(NOSE, -0.5, top + 1, 7);
  bar(0.6, CARS[0].z0 - 1.2, top - 1, 9);
  ctx.fillRect(at(-7.6), top - 5, 3, 7);
  // The fire in the cab, as high as the pressure.
  ctx.fillStyle = sim.pressure < 0.25 ? FIRE : FLAME;
  bar(-0.4, 2.6, top + 8 - 9 * sim.pressure, 9 * sim.pressure);
  for (const car of CARS) {
    if (car.kind === 'burning' && !sim.wagonOn) continue;
    ctx.fillStyle = car.kind === 'burning' ? FIRE : '#5d6b86';
    const low = car.kind === 'timber' ? 3 : car.kind === 'tank' ? 1 : 0;
    bar(car.z0, car.z1, top - 1 + low, 9 - low);
  }
  if (sim.wagonOn) {
    ctx.fillStyle = '#ffd08a';
    flameShape(ctx, at((CARS[6].z0 + CARS[6].z1) / 2), top - 3, 6);
  }
  LAMPS.forEach((lamp, i) => {
    const x = at(lamp.z);
    const flame = sim.lamps[i];
    if (flame > 0) {
      // A flame that shrinks as the lamp burns down.
      ctx.fillStyle = flame < 0.3 ? FIRE : FLAME;
      flameShape(ctx, x, top - 6, 4 + flame * 4);
    } else {
      ctx.strokeStyle = COLD;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(x, top - 8, 3.6, 0, Math.PI * 2);
      ctx.moveTo(x - 4, top - 4);
      ctx.lineTo(x + 4, top - 12);
      ctx.stroke();
    }
  });
  // Beams passing over the train.
  ctx.fillStyle = '#ff5b45';
  for (const beam of state.beams) {
    const z = sim.s - beam.at;
    if (z > NOSE && z < TRAIN_END) ctx.fillRect(at(z) - 1, top - 11, 2.5, 20);
  }
  // The pack: a pair of ears for a wolf, a wing mark for an owl.
  ctx.fillStyle = FROST;
  for (const wolf of sim.pack.wolves) {
    if (wolf.state === 'flung') continue;
    const x = at(Math.max(NOSE, Math.min(TRAIN_END, wolf.z)));
    const y = wolf.state === 'chase' ? top + 13 : top;
    const big = wolf.old ? 1.6 : 1;
    ctx.beginPath();
    ctx.moveTo(x - 5 * big, y - 7 * big); ctx.lineTo(x - 1.5 * big, y - 3 * big); ctx.lineTo(x + 1.5 * big, y - 3 * big); ctx.lineTo(x + 5 * big, y - 7 * big);
    ctx.lineTo(x + 3.5 * big, y + 2); ctx.lineTo(x - 3.5 * big, y + 2);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = FROST;
  ctx.lineWidth = 2;
  for (const owl of sim.pack.owls) {
    if (owl.state === 'flung' || owl.z < NOSE || owl.z > TRAIN_END) continue;
    const x = at(owl.z);
    ctx.beginPath();
    ctx.moveTo(x - 6, top - 14); ctx.quadraticCurveTo(x - 3, top - 17, x, top - 12); ctx.quadraticCurveTo(x + 3, top - 17, x + 6, top - 14);
    ctx.stroke();
  }
  // The player.
  const px = at(Math.min(TRAIN_END, sim.z));
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.moveTo(px, top + 1);
  ctx.lineTo(px - 5, top + 13);
  ctx.lineTo(px + 5, top + 13);
  ctx.closePath();
  ctx.fill();

  // The line still to run, with the bridge on it.
  const y = box.b - 11;
  ctx.font = SMALL;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'right';
  ctx.fillStyle = sim.wagonOn && sim.toBridge < 900 ? '#ffb199' : INK;
  ctx.fillText(sim.toBridge > 0 ? `Bridge ${far(sim.toBridge)}` : `Station ${far(sim.toStation)}`, r, y);
  const end = r - 104;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.fillRect(l, y - 1.5, end - l, 3);
  ctx.fillStyle = INK;
  ctx.fillRect(l, y - 1.5, (end - l) * Math.min(1, sim.s / STATION), 3);
  ctx.strokeStyle = sim.wagonOn ? FIRE : MUTE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(l + (end - l) * (BRIDGE / STATION), y + 4, 5, Math.PI, 0);
  ctx.stroke();
}

export function drawOverlay(canvas: HTMLCanvasElement, layout: HudLayout, state: OverlayState): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const { sim, camera } = state;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  const weak = Math.max(0, 0.45 - sim.grip) / 0.45;
  const red = Math.min(0.6, weak * 0.35 + (state.reducedMotion ? 0 : state.hurt * 0.4));
  const corner = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.4, w / 2, h / 2, Math.hypot(w, h) * 0.56);
  corner.addColorStop(0, 'rgba(4, 7, 14, 0)');
  corner.addColorStop(1, `rgba(${Math.round(4 + red * 220)}, ${Math.round(7 + red * 20)}, 14, ${(0.42 + red * 0.4).toFixed(3)})`);
  ctx.fillStyle = corner;
  ctx.fillRect(0, 0, w, h);

  const strip = stripBox(layout);
  drawStrip(ctx, strip, state);

  // The room for everything else: the kit's free area, below the strip.
  const free = layout.free;
  const field: Box = { l: free.left + 14, t: Math.max(free.top, strip.b) + 10, r: free.right - 14, b: free.bottom - 8 };
  if (field.b - field.t < 44 || field.r - field.l < 120) return;
  const taken: Box[] = [];
  const clear = (box: Box): boolean => box.l >= field.l && box.r <= field.r && box.t >= field.t && box.b <= field.b
    && taken.every((o) => box.r < o.l || box.l > o.r || box.b < o.t || box.t > o.b);

  // Calls: the thing to do this second.
  const beam = sim.beamIn < 1.9 && !sim.sheltered && sim.y + RULES.standing > BEAM;
  const flare = (sim.flareWarn > 0 || sim.flare > 0) && sim.z > GUARD.z1 - 5;
  const gust = (sim.gustWarn > 0 || sim.gust > 0.15) && !sim.sheltered;
  const wolf = sim.pack.wolves.find((w) => (w.state === 'crouch' || (w.state === 'spring' && !w.spent)) && Math.abs(w.z - sim.z) < 7);
  const owl = sim.pack.owls.find((o) => o.state === 'dive' && !o.met);
  let words = '';
  /** How much of the time to act is left, 0 to 1, or -1 for a call without a clock. */
  let left = -1;
  let color = INK;
  if (beam) { words = 'Duck: low beam'; color = '#ff9d8c'; left = sim.beamIn / 1.9; }
  else if (owl) { words = 'Duck or strike: owl'; color = FROST; left = 1 - owl.t / PACK.dive; }
  else if (flare) { words = 'Duck: fire'; color = '#ffb27a'; if (sim.flareWarn > 0) left = sim.flareWarn / 1.1; }
  else if (wolf) { words = 'Strike or jump: wolf'; color = FROST; left = wolf.state === 'crouch' ? 1 - wolf.t / sim.weather.crouch : 0; }
  else if (gust) {
    // Which way to push depends on which way the player looks along the train.
    camera.getWorldDirection(view);
    const right = sim.gustSide * (view.z < 0 ? 1 : -1) > 0;
    words = right ? 'Gust: hold left' : 'Gust: hold right';
    color = '#cfe0ff';
  }
  if (words) {
    ctx.font = CALL;
    const wide = ctx.measureText(words).width + 28;
    // Over the player's head where there is room, held inside the free area.
    view.set(state.player.x, state.player.y + 2.5, state.player.z).project(camera);
    const cx = Math.max(field.l + wide / 2, Math.min(field.r - wide / 2, w / 2 + (view.z < 1 ? view.x : 0) * (w / 2)));
    const cy = Math.max(field.t + 20, Math.min(field.t + 20 + (field.b - field.t) * 0.3, h / 2 - view.y * (h / 2)));
    const box = { l: cx - wide / 2, t: cy - 18, r: cx + wide / 2, b: cy + 18 };
    plate(ctx, box);
    ctx.fillStyle = color;
    // The bar runs out: act before it is gone.
    if (left >= 0) ctx.fillRect(box.l + 8, box.b - 5, (wide - 16) * Math.max(0, Math.min(1, left)), 2.5);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(words, cx, cy);
    taken.push({ l: box.l - 6, t: box.t - 6, r: box.r + 6, b: box.b + 6 });
  }

  // The ring that fills while the player works.
  if ((sim.work.kind === 'lamp' || sim.work.kind === 'lever' || sim.filling) && sim.effort > 0) {
    const lamp = sim.work.kind === 'lamp' ? LAMPS[sim.work.lamp] : null;
    if (sim.filling) view.set(0, 3.7, 1.6).project(camera); else view.set(lamp ? lamp.x : -0.5, 5.75, lamp ? lamp.z : GUARD.z1 - 0.4).project(camera);
    if (view.z < 1) {
      const x = Math.max(field.l + 24, Math.min(field.r - 24, w / 2 + view.x * (w / 2)));
      let y = Math.max(field.t + 24, Math.min(field.b - 24, h / 2 - view.y * (h / 2)));
      // A call comes first: the ring steps down from under it.
      const call = taken[0];
      if (call && x + 24 > call.l && x - 24 < call.r && y + 24 > call.t && y - 24 < call.b) y = Math.min(field.b - 24, call.b + 26);
      taken.push({ l: x - 24, t: y - 24, r: x + 24, b: y + 24 });
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(8, 13, 24, 0.8)';
      ctx.beginPath();
      ctx.arc(x, y, 19, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = FLAME;
      ctx.beginPath();
      ctx.arc(x, y, 19, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, sim.effort));
      ctx.stroke();
    }
  }

  // Markers on the places to go.
  const markers: Array<{ x: number; y: number; z: number; color: string; name: string }> = [];
  // Only the nearest lamp that needs a hand: the strip above shows the rest.
  const nearest = LAMPS.map((lamp, i) => ({ i, away: Math.abs(lamp.z - sim.z) + (sim.lamps[i] <= 0 ? 0 : 200) })).filter(({ i }) => sim.lamps[i] < 0.3 && !sim.pack.wolves.some((w) => w.state === 'smother' && w.lamp === i)).sort((a, b) => a.away - b.away);
  nearest.slice(0, 1).forEach(({ i }) => {
    const lamp = LAMPS[i];
    if (sim.lamps[i] <= 0) markers.push({ x: lamp.x, y: lamp.y + 1.75, z: lamp.z, color: FLAME, name: 'Lamp' });
    else markers.push({ x: lamp.x, y: lamp.y + 1.75, z: lamp.z, color: FIRE, name: 'Lamp low' });
  });
  sim.pack.wolves.filter((w) => w.state === 'smother' || (w.old && w.state !== 'flung' && w.state !== 'chase')).slice(0, 2).forEach((w) => {
    markers.push({ x: w.x, y: w.y + (w.old ? 2.3 : 1.7), z: w.z, color: FROST, name: w.state === 'smother' ? 'Lamp under attack' : 'Old Rime' });
  });
  if (sim.wagonOn) markers.push({ x: -0.55, y: 5.7, z: GUARD.z1 - 0.3, color: FIRE, name: 'Coupling' });
  if (sim.pressure < 0.4) markers.push({ x: 0, y: 4.2, z: 2.2, color: sim.pressure < 0.25 ? FIRE : INK, name: 'Coal' });
  else if (sim.lantern < RULES.lampFire && sim.lit < LAMPS.length && !sim.inCab) markers.push({ x: 0, y: 4.2, z: 2.2, color: FLAME, name: 'Fire' });
  ctx.font = SMALL;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const tan = Math.tan((camera.fov * Math.PI) / 360);
  const spots = markers.map((marker) => {
    view.set(marker.x, marker.y, marker.z).applyMatrix4(camera.matrixWorldInverse);
    const depth = -view.z;
    const reach = Math.max(0.1, depth) * tan;
    return { marker, depth, sx: w / 2 + (view.x / (reach * camera.aspect)) * (w / 2), sy: h / 2 - (view.y / reach) * (h / 2), right: view.x > 0, away: Math.abs(marker.z - sim.z) };
  }).sort((a, b) => a.away - b.away);
  for (const { marker, depth, sx, sy, right, away } of spots) {
    if (away < 3.2) continue;
    const label = `${marker.name} ${Math.round(away)} m`;
    const half = ctx.measureText(label).width / 2 + 8;
    let x = Math.max(field.l + half, Math.min(field.r - half, sx));
    let y = Math.max(field.t + 10, Math.min(field.b - 26, sy));
    const behind = depth < 0.5;
    if (behind) {
      x = right ? field.r - half : field.l + half;
      y = field.t + (field.b - field.t) * 0.62;
    }
    // The nearest free row, up or down from where it belongs.
    let found: Box | null = null;
    for (let step = 0; step < 16 && !found; step += 1) {
      for (const sign of step === 0 ? [1] : [-1, 1]) {
        const cy = y + sign * step * 12;
        const box = { l: x - half, t: cy - 9, r: x + half, b: cy + 25 };
        if (clear(box)) { found = box; y = cy; break; }
      }
    }
    if (!found) continue;
    taken.push(found);
    ctx.fillStyle = marker.color;
    ctx.beginPath();
    if (behind) {
      const s = right ? 1 : -1;
      ctx.moveTo(x + 9 * s, y); ctx.lineTo(x - 5 * s, y - 7); ctx.lineTo(x - 5 * s, y + 7);
    } else {
      ctx.moveTo(x, y + 7); ctx.lineTo(x - 7, y - 5); ctx.lineTo(x + 7, y - 5);
    }
    ctx.closePath();
    ctx.fill();
    plate(ctx, { l: x - half, t: y + 9, r: x + half, b: y + 25 });
    ctx.fillStyle = INK;
    ctx.fillText(label, x, y + 17.5);
  }
}
