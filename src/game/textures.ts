// Every texture in the game is painted here, in code, when the game starts.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { fbmField, makeRng } from './noise';

export interface Skin { map: THREE.CanvasTexture; bump: THREE.CanvasTexture }

function finish(canvas: HTMLCanvasElement, repeat: boolean, colour: boolean): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  if (repeat) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
  }
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

const context = (canvas: HTMLCanvasElement): CanvasRenderingContext2D => canvas.getContext('2d') as CanvasRenderingContext2D;

/** Paints a colour and a height for every pixel. The painter writes r, g, b, height (0 to 1) into `out`. */
function paint(kit: Kit, size: number, painter: (x: number, y: number, i: number, out: number[]) => void): Skin {
  const canvas = kit.canvas2d(size, size);
  const relief = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const rtx = context(relief);
  const image = ctx.createImageData(size, size);
  const heights = rtx.createImageData(size, size);
  const out = [0, 0, 0, 0];
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const i = y * size + x;
      painter(x, y, i, out);
      for (let c = 0; c < 3; c += 1) {
        image.data[i * 4 + c] = Math.min(255, Math.max(0, out[c] * 255));
        heights.data[i * 4 + c] = Math.min(255, Math.max(0, out[3] * 255));
      }
      image.data[i * 4 + 3] = 255;
      heights.data[i * 4 + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  rtx.putImageData(heights, 0, 0);
  return { map: finish(canvas, true, true), bump: finish(relief, true, false) };
}

/** Wind-packed snow: long soft ripples and a fine crust. */
export function snowSkin(kit: Kit): Skin {
  const size = 256;
  const body = fbmField(size, 4, 5, 11);
  const crust = fbmField(size, 48, 2, 12);
  return paint(kit, size, (x, y, i, out) => {
    const ripple = 0.5 + 0.5 * Math.sin((y / size) * Math.PI * 6 + body[i] * 26);
    const h = body[i] * 0.72 + ripple * 0.1 + crust[i] * 0.18;
    const v = 0.76 + h * 0.24;
    out[0] = v * 0.93; out[1] = v * 0.965; out[2] = v; out[3] = h;
  });
}

/** Plate metal in neutral grey, tinted by its material: scratches, soot, and rivets along the seams. */
export function plateSkin(kit: Kit): Skin {
  const size = 256;
  const body = fbmField(size, 5, 5, 31);
  const wear = fbmField(size, 7, 4, 32);
  return paint(kit, size, (x, y, i, out) => {
    const sx = x % 128;
    const sy = y % 128;
    const seam = Math.min(sx, 128 - sx, sy, 128 - sy) < 1.5 ? 1 : 0;
    const rx = (x % 16) - 8;
    const nearSeam = Math.min(Math.abs(sy - 7), Math.abs(sy - 121));
    const rivet = nearSeam < 4 && rx * rx + nearSeam * nearSeam < 7 ? 1 : 0;
    const bare = Math.min(1, Math.max(0, (wear[i] - 0.6) * 7));
    const v = (0.7 + body[i] * 0.42) * (1 - seam * 0.45) + rivet * 0.12;
    out[0] = v * (1 - bare * 0.12); out[1] = v * (1 - bare * 0.3); out[2] = v * (1 - bare * 0.4);
    out[3] = 0.5 + rivet * 0.4 - seam * 0.4 + body[i] * 0.12 - bare * 0.1;
  });
}

/** Planks: grain along v, a dark joint between boards. */
export function plankSkin(kit: Kit): Skin {
  const size = 256;
  const grain = fbmField(size, 4, 5, 51);
  const board = 32;
  const rand = makeRng(52);
  const tones: number[] = [];
  for (let i = 0; i < 8; i += 1) tones.push(0.75 + rand() * 0.4);
  return paint(kit, size, (x, y, i, out) => {
    const b = Math.floor(x / board);
    const inBoard = x % board;
    const joint = inBoard < 2 ? 1 : 0;
    const streak = grain[((Math.floor(y / 7) + b * 40) % size) * size + ((x * 5) % size)];
    const v = tones[b] * (0.62 + streak * 0.6) * (1 - joint * 0.7);
    out[0] = v * 0.62; out[1] = v * 0.46; out[2] = v * 0.34; out[3] = 0.65 + streak * 0.3 - joint * 0.6;
  });
}

/** Tarred roof canvas with snow lying in patches, laps every two metres. */
export function roofSkin(kit: Kit): Skin {
  const size = 512;
  const lie = fbmField(size, 5, 5, 71);
  const fine = fbmField(size, 40, 3, 72);
  return paint(kit, size, (x, y, i, out) => {
    const lap = y % 128 < 5 ? 1 : 0;
    const snow = Math.min(1, Math.max(0, (lie[i] + fine[i] * 0.18 - 0.56) * 9));
    const v = 0.17 + fine[i] * 0.16 + lap * 0.07;
    out[0] = v + (0.8 - v) * snow; out[1] = v * 1.02 + (0.87 - v) * snow; out[2] = v * 1.1 + (0.96 - v) * snow;
    out[3] = 0.3 + fine[i] * 0.25 + lap * 0.2 + snow * 0.35;
  });
}

/** Woven cloth in neutral grey. */
export function clothSkin(kit: Kit): Skin {
  const size = 128;
  const body = fbmField(size, 4, 4, 91);
  return paint(kit, size, (x, y, i, out) => {
    const weave = ((x >> 1) + (y >> 1)) % 2 === 0 ? 1 : 0;
    const v = 0.72 + body[i] * 0.4 - weave * 0.1;
    out[0] = v; out[1] = v; out[2] = v; out[3] = 0.4 + weave * 0.35 + body[i] * 0.25;
  });
}

/** Broken rock and frozen earth. */
export function rockSkin(kit: Kit): Skin {
  const size = 256;
  const body = fbmField(size, 4, 6, 111);
  const cut = fbmField(size, 9, 4, 112);
  return paint(kit, size, (_x, _y, i, out) => {
    const crack = Math.max(0, 1 - Math.abs(cut[i] - 0.5) * 22);
    const v = 0.24 + body[i] * 0.5 - crack * 0.16;
    out[0] = v * 0.92; out[1] = v * 0.96; out[2] = v * 1.08; out[3] = body[i] - crack * 0.4;
  });
}

export interface CoachSkin extends Skin { glow: THREE.CanvasTexture }

/** The side of a carriage, 13 m by 2.3 m: panels, beading, a name, and lit windows on their own glow map. */
export function coachSkin(kit: Kit, paintwork: string, lining: string, name: string, windows: 'many' | 'few' | 'none', seed: number): CoachSkin {
  const w = 1024;
  const h = 192;
  const canvas = kit.canvas2d(w, h);
  const relief = kit.canvas2d(w, h);
  const light = kit.canvas2d(w, h);
  const ctx = context(canvas);
  const rtx = context(relief);
  const ltx = context(light);
  const rand = makeRng(seed);
  ctx.fillStyle = paintwork;
  ctx.fillRect(0, 0, w, h);
  rtx.fillStyle = '#808080';
  rtx.fillRect(0, 0, w, h);
  ltx.fillStyle = '#000';
  ltx.fillRect(0, 0, w, h);
  // Boards, then years of weather.
  for (let x = 0; x < w; x += 16) {
    ctx.fillStyle = `rgba(0, 0, 0, ${0.04 + rand() * 0.12})`;
    ctx.fillRect(x, 0, 16, h);
    rtx.fillStyle = '#5a5a5a';
    rtx.fillRect(x, 0, 2, h);
  }
  for (let i = 0; i < 200; i += 1) {
    const x = rand() * w;
    const len = 10 + rand() * 60;
    ctx.fillStyle = `rgba(20, 14, 10, ${0.05 + rand() * 0.12})`;
    ctx.fillRect(x, h - len, 2 + rand() * 6, len);
  }
  ctx.strokeStyle = lining;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(8, 10, w - 16, h - 24);
  ctx.strokeRect(8, 112, w - 16, h - 126);
  if (windows !== 'none') {
    const count = windows === 'many' ? 11 : 4;
    const pitch = (w - 60) / count;
    for (let i = 0; i < count; i += 1) {
      const ww = windows === 'many' ? 56 : 44;
      const x = 30 + pitch * (i + 0.5) - ww / 2;
      const lit = rand() < 0.82;
      for (const c of [ctx, rtx]) { c.fillStyle = c === ctx ? '#2a1a10' : '#c8c8c8'; c.fillRect(x - 6, 24, ww + 12, 78); }
      rtx.fillStyle = '#404040';
      rtx.fillRect(x, 30, ww, 66);
      const pane = ctx.createLinearGradient(0, 30, 0, 96);
      pane.addColorStop(0, lit ? '#ffd58a' : '#1b2431');
      pane.addColorStop(1, lit ? '#d8792c' : '#0d131d');
      ctx.fillStyle = pane;
      ctx.fillRect(x, 30, ww, 66);
      if (lit) {
        ltx.fillStyle = pane;
        ltx.fillRect(x, 30, ww, 66);
        // Curtains, and now and then somebody at the glass.
        for (const c of [ctx, ltx]) {
          c.fillStyle = c === ctx ? '#7a2c1e' : '#341009';
          c.fillRect(x, 30, 9, 66);
          c.fillRect(x + ww - 9, 30, 9, 66);
          if (rand() < 0.3) {
            c.fillStyle = '#1a0e08';
            c.beginPath();
            c.arc(x + ww / 2, 66, 9, 0, Math.PI * 2);
            c.fill();
            c.fillRect(x + ww / 2 - 14, 74, 28, 22);
          }
        }
      }
      for (const c of [ctx, ltx]) { c.fillStyle = '#20130b'; c.fillRect(x, 50, ww, 3); }
    }
  }
  if (name) {
    ctx.fillStyle = lining;
    ctx.font = '700 30px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(name, w / 2, windows === 'none' ? 66 : 143);
  }
  return { map: finish(canvas, false, true), bump: finish(relief, false, false), glow: finish(light, false, true) };
}

/** Soft round glow, white to clear. */
export function glowTexture(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.25, 'rgba(255, 255, 255, 0.5)');
  gradient.addColorStop(0.6, 'rgba(255, 255, 255, 0.12)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return finish(canvas, false, true);
}

/** The name board at the far station. */
export function boardTexture(kit: Kit, words: string): THREE.CanvasTexture {
  const canvas = kit.canvas2d(512, 96);
  const ctx = context(canvas);
  ctx.fillStyle = '#efe4c8';
  ctx.fillRect(0, 0, 512, 96);
  ctx.strokeStyle = '#1c2230';
  ctx.lineWidth = 6;
  ctx.strokeRect(9, 9, 494, 78);
  ctx.fillStyle = '#1c2230';
  ctx.font = '700 50px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(words, 256, 50);
  return finish(canvas, false, true);
}

/** A lit window with glazing bars and the room behind it: brighter low down, where the lamp stands. */
export function paneTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(96, 128);
  const ctx = context(canvas);
  const room = ctx.createRadialGradient(48, 84, 6, 48, 74, 84);
  room.addColorStop(0, '#fff0c4');
  room.addColorStop(0.4, '#ffbe62');
  room.addColorStop(1, '#a8521a');
  ctx.fillStyle = room;
  ctx.fillRect(0, 0, 96, 128);
  // Frost in the corners, then the bars.
  for (const [x, y] of [[0, 0], [96, 0], [0, 128], [96, 128]]) {
    const rime = ctx.createRadialGradient(x, y, 0, x, y, 34);
    rime.addColorStop(0, 'rgba(120, 150, 190, 0.8)');
    rime.addColorStop(1, 'rgba(120, 150, 190, 0)');
    ctx.fillStyle = rime;
    ctx.fillRect(0, 0, 96, 128);
  }
  ctx.fillStyle = '#1d120a';
  for (const x of [0, 45, 90]) ctx.fillRect(x, 0, 6, 128);
  for (const y of [0, 40, 82, 122]) ctx.fillRect(0, y, 96, 6);
  return finish(canvas, true, true);
}

/** The face of the station clock. */
export function clockTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(256, 256);
  const ctx = context(canvas);
  ctx.fillStyle = '#f4e6c2';
  ctx.fillRect(0, 0, 256, 256);
  ctx.translate(128, 128);
  ctx.fillStyle = '#1a1510';
  for (let i = 0; i < 60; i += 1) {
    ctx.save();
    ctx.rotate((i / 60) * Math.PI * 2);
    if (i % 5 === 0) ctx.fillRect(-4, -118, 8, 26); else ctx.fillRect(-1.5, -118, 3, 10);
    ctx.restore();
  }
  return finish(canvas, false, true);
}
