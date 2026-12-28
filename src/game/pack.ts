// The things made of frost that hunt the light, as rules only.
//
// Rime wolves run beside the train, leap aboard and go for a burning lamp to smother it. They spring at
// an engineer who comes near: they come in low, so ducking does not help, but a jump clears them and a
// blow of the shovel throws them off. Rime owls come through the air at the lantern: they fly at head
// height, so ducking lets them by, and one that is struck gives its stolen fire back. Old Rime is the
// pack's leader: many blows, a longer spring, and he wakes from a lamp as soon as he is approached.
import { CARS, FIRST_CAR, footing, GUARD, LAMPS } from './layout';
import { clamp, turnTo } from './noise';
import type { Coming, Weather } from './night';

export type WolfState = 'chase' | 'leap' | 'prowl' | 'smother' | 'crouch' | 'spring' | 'recover' | 'flung';
export interface Wolf {
  id: number;
  old: boolean;
  state: WolfState;
  /** Seconds in this state. */
  t: number;
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  facing: number;
  /** Which side of the train it runs on. */
  side: number;
  boardZ: number;
  lamp: number;
  health: number;
  rest: number;
  /** The spring has already met the player, or been cleared. */
  spent: boolean;
  /** 1 right after a blow, falling to 0. */
  struck: number;
  pace: number;
}

export type OwlState = 'glide' | 'dive' | 'climb' | 'flung';
export interface Owl {
  id: number;
  state: OwlState;
  t: number;
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  side: number;
  /** The way along the train it comes from: 1 from the tail, -1 from the engine. */
  from: number;
  passes: number;
  met: boolean;
  /** Fire in its claws. */
  carries: boolean;
}

/** What the pack needs to know of the run, and what it may do to it. */
export interface Quarry {
  readonly x: number; readonly y: number; readonly z: number;
  readonly facing: number;
  readonly height: number;
  readonly sheltered: boolean;
  readonly falling: boolean;
  readonly wagonOn: boolean;
  readonly lamps: number[];
  readonly speed: number;
  readonly storm: number;
  bitten(old: boolean, push: number): void;
  robbed(): void;
  cleared(): void;
  slipped(): void;
  smother(lamp: number, by: number): void;
  sound(what: 'aboard' | 'oldaboard' | 'crouch' | 'dive', x: number, y: number, z: number): void;
}

export interface Blow { kind: 'wolf' | 'old' | 'oldgone' | 'owl'; x: number; y: number; z: number; carried: boolean }

export const PACK = {
  /** Most wolves about at once, not counting Old Rime. */
  most: 4,
  chase: 4.6,
  leap: 0.75,
  spring: 0.44,
  glide: 2.3,
  dive: 1.3,
  /** Height of an owl's flight over the player's feet: over a ducked back, into a standing head. */
  owlHeight: 1.36,
};

const TRACKSIDE = -0.95;

export class Pack {
  wolves: Wolf[] = [];
  owls: Owl[] = [];
  private nextId = 1;
  private readonly waits: Array<{ in: number; what: 'wolf' | 'old' | 'owl' }> = [];

  constructor(private readonly weather: Weather, private readonly rand: () => number) {}

  get old(): Wolf | null { return this.wolves.find((wolf) => wolf.old && wolf.state !== 'flung') ?? null; }

  summon(what: Coming): void {
    for (let i = 0; i < what.wolves; i += 1) this.waits.push({ in: i * 1.9, what: 'wolf' });
    for (let i = 0; i < what.owls; i += 1) this.waits.push({ in: i * 2.1 + (what.wolves > 0 ? 7 : 0), what: 'owl' });
    if (what.old) this.waits.push({ in: 0, what: 'old' });
  }

  /** Everything turns and runs. */
  scatter(): void {
    this.waits.length = 0;
    for (const wolf of this.wolves) if (wolf.state !== 'flung') this.fling(wolf, wolf.side, 0.7);
    for (const owl of this.owls) if (owl.state !== 'flung') { owl.state = 'climb'; owl.t = 0; owl.passes = 0; }
  }

  step(dt: number, q: Quarry): void {
    for (const wait of this.waits) {
      wait.in -= dt;
      if (wait.in > 0) continue;
      if (wait.what === 'owl') this.addOwl(q); else this.addWolf(q, wait.what === 'old');
    }
    for (let i = this.waits.length - 1; i >= 0; i -= 1) if (this.waits[i].in <= 0) this.waits.splice(i, 1);
    for (const wolf of this.wolves) this.stepWolf(wolf, dt, q);
    for (const owl of this.owls) this.stepOwl(owl, dt, q);
    this.wolves = this.wolves.filter((wolf) => !(wolf.state === 'flung' && wolf.t > 1.5));
    this.owls = this.owls.filter((owl) => !(owl.state === 'flung' && owl.t > 1.3) && !(owl.state === 'climb' && owl.t > 2 && owl.passes <= 0));
  }

  // ---- wolves ----------------------------------------------------------------
  private addWolf(q: Quarry, old: boolean): void {
    // Never more than four and their leader, whose place is always kept for him.
    if (this.wolves.filter((wolf) => wolf.old === old).length >= (old ? 1 : PACK.most)) return;
    // They board where the train is lowest, and never on top of the player.
    const places = [CARS[2], CARS[4], CARS[0]].map((car) => (car.z0 + car.z1) / 2 + (this.rand() - 0.5) * 5);
    const open = places.filter((z) => Math.abs(z - q.z) > 10);
    const boardZ = old ? (Math.abs(places[0] - q.z) > 10 ? places[0] : places[1]) : open[Math.floor(this.rand() * open.length)] ?? places[0];
    const side = this.rand() < 0.5 ? -1 : 1;
    this.wolves.push({
      id: this.nextId, old, state: 'chase', t: 0, x: side * 9, y: TRACKSIDE, z: boardZ + 52, vx: 0, vy: 0, vz: 0, facing: Math.PI, side, boardZ,
      lamp: -1, health: old ? this.weather.oldHealth : 1, rest: 0.4, spent: false, struck: 0, pace: (old ? 3.7 : 4.3) + this.rand() * 0.6,
    });
    this.nextId += 1;
  }

  private turn(wolf: Wolf, dx: number, dz: number, dt: number): void {
    if (Math.abs(dx) + Math.abs(dz) < 0.01) return;
    wolf.facing += turnTo(wolf.facing, Math.atan2(dx, dz)) * Math.min(1, dt * 12);
  }

  private become(wolf: Wolf, state: WolfState): void { wolf.state = state; wolf.t = 0; }

  private fling(wolf: Wolf, side: number, force: number): void {
    this.become(wolf, 'flung');
    wolf.vx = side * 8 * force;
    wolf.vy = 5.5 * force;
    wolf.vz = 3;
    wolf.struck = 1;
  }

  private stepWolf(wolf: Wolf, dt: number, q: Quarry): void {
    wolf.t += dt;
    wolf.struck = Math.max(0, wolf.struck - dt * 3);
    wolf.rest = Math.max(0, wolf.rest - dt);
    if (wolf.state === 'flung') {
      wolf.vy -= 16 * dt;
      wolf.vz += (q.speed - wolf.vz) * Math.min(1, dt * 1.6);
      wolf.x += wolf.vx * dt; wolf.y += wolf.vy * dt; wolf.z += wolf.vz * dt;
      return;
    }
    if (wolf.state === 'chase') {
      const left = Math.max(0.25, PACK.chase - wolf.t);
      wolf.z += clamp((wolf.boardZ - wolf.z) / left, -24, 24) * dt * 1.25;
      wolf.x += (wolf.side * 5.2 - wolf.x) * Math.min(1, dt * 0.9);
      if (wolf.t >= PACK.chase) { wolf.vx = wolf.x; wolf.vz = wolf.z; this.become(wolf, 'leap'); }
      return;
    }
    if (wolf.state === 'leap') {
      const t = Math.min(1, wolf.t / PACK.leap);
      const to = footing(0, wolf.boardZ, true) ?? 3;
      wolf.x = wolf.vx + (wolf.side * 0.35 - wolf.vx) * t;
      wolf.z = wolf.vz + (wolf.boardZ - wolf.vz) * t;
      wolf.y = TRACKSIDE + (to - TRACKSIDE) * t + Math.sin(t * Math.PI) * 1.7;
      this.turn(wolf, -wolf.side, -0.4, dt);
      if (t >= 1) { this.become(wolf, 'prowl'); q.sound(wolf.old ? 'oldaboard' : 'aboard', wolf.x, wolf.y, wolf.z); }
      return;
    }
    const dx = q.x - wolf.x;
    const dz = q.z - wolf.z;
    const near = Math.abs(dz);
    const reachable = !q.sheltered && !q.falling && q.z > FIRST_CAR - 1.4;
    if (wolf.state === 'recover') {
      wolf.z += wolf.vz * dt;
      wolf.vz *= Math.max(0, 1 - dt * 5);
      this.settle(wolf, dt, q);
      if (wolf.t > (wolf.old ? 0.9 : 0.8)) { wolf.rest = wolf.old ? 0.35 : 0.9; this.become(wolf, 'prowl'); }
      return;
    }
    if (wolf.state === 'crouch') {
      this.turn(wolf, dx, dz, dt);
      if (wolf.t >= this.weather.crouch) {
        // The spring goes to where the player is now, and a little beyond.
        const far = clamp(near + 1.1, 2.2, wolf.old ? 6.2 : 4.6) * (dz >= 0 ? 1 : -1);
        wolf.vz = far / PACK.spring;
        wolf.vx = clamp(dx, -1.4, 1.4) / PACK.spring;
        wolf.spent = false;
        this.become(wolf, 'spring');
      }
      return;
    }
    if (wolf.state === 'spring') {
      const before = wolf.z;
      wolf.x += wolf.vx * dt;
      wolf.z += wolf.vz * dt;
      this.settle(wolf, dt, q);
      if (!wolf.spent && reachable) {
        const met = Math.abs(dz) < 0.85 || (before - q.z) * (wolf.z - q.z) < 0;
        if (met && Math.abs(q.x - wolf.x) < 1) {
          wolf.spent = true;
          if (q.y > wolf.y + 0.55) q.cleared(); else q.bitten(wolf.old, Math.sign(wolf.vz) * 5.4);
        }
      }
      if (wolf.t >= PACK.spring) { wolf.vz *= 0.25; this.become(wolf, 'recover'); }
      return;
    }
    if (wolf.state === 'smother') {
      const lamp = LAMPS[wolf.lamp];
      this.turn(wolf, lamp.x - wolf.x, lamp.z - wolf.z, dt);
      this.settle(wolf, dt, q);
      if (q.lamps[wolf.lamp] <= 0) { this.become(wolf, 'prowl'); return; }
      q.smother(wolf.lamp, dt * (wolf.old ? 0.24 : 0.17));
      if (wolf.old && reachable && near < 5) this.become(wolf, 'prowl');
      return;
    }
    // Prowling: the player if they are close, else the nearest light, else the player.
    let light = -1;
    let away = 999;
    for (let i = 0; i < LAMPS.length; i += 1) {
      if (q.lamps[i] <= 0) continue;
      const d = Math.abs(LAMPS[i].z - wolf.z);
      if (d < away) { away = d; light = i; }
    }
    const hunts = reachable && (near < (wolf.old ? 7.5 : 5.2) || light < 0);
    let toX = 0;
    let toZ = wolf.z;
    if (hunts) {
      toX = q.x;
      toZ = q.z - Math.sign(dz) * 2.6;
      this.turn(wolf, dx, dz, dt);
      if (near < (wolf.old ? 4.8 : 3.7) && Math.abs(q.y - wolf.y) < 1.3 && wolf.rest <= 0 && footing(wolf.x, wolf.z, q.wagonOn) !== null) {
        this.become(wolf, 'crouch');
        q.sound('crouch', wolf.x, wolf.y, wolf.z);
        return;
      }
    } else if (light >= 0) {
      const lamp = LAMPS[light];
      toX = lamp.x * 0.62;
      toZ = lamp.z + (wolf.z > lamp.z ? 0.55 : -0.55);
      if (Math.abs(wolf.z - lamp.z) < 0.75) { wolf.lamp = light; this.become(wolf, 'smother'); return; }
    }
    const go = clamp(toZ - wolf.z, -1, 1) * wolf.pace * (1 + q.storm * 0.18);
    wolf.vz = go;
    wolf.z += go * dt;
    wolf.x += clamp(toX - wolf.x, -1, 1) * 2.4 * dt;
    if (!hunts) this.turn(wolf, (toX - wolf.x) * 0.4, toZ - wolf.z, dt);
    this.settle(wolf, dt, q);
  }

  /** Keeps a wolf on the train: over the roofs, across the gaps, away from the cab and the burning wagon. */
  private settle(wolf: Wolf, dt: number, q: Quarry): void {
    wolf.z = clamp(wolf.z, FIRST_CAR + 0.5, GUARD.z1 - (q.wagonOn ? 4.6 : 0.6));
    const car = CARS.find((c) => wolf.z >= c.z0 && wolf.z <= c.z1);
    if (car) wolf.x = clamp(wolf.x, -car.half + 0.3, car.half - 0.3);
    const floor = footing(wolf.x, wolf.z, q.wagonOn);
    const hop = wolf.state === 'spring' ? Math.sin(Math.min(1, wolf.t / PACK.spring) * Math.PI) * 0.45 : 0;
    if (floor === null) wolf.y += (4.35 - wolf.y) * Math.min(1, dt * 9);
    else wolf.y += (floor + hop - wolf.y) * Math.min(1, dt * 18);
  }

  // ---- owls --------------------------------------------------------------------
  private addOwl(q: Quarry): void {
    if (this.owls.length >= 4) return;
    const side = this.rand() < 0.5 ? -1 : 1;
    // They come at the player's face, so the player can see them come.
    const from = Math.cos(q.facing) >= 0 ? 1 : -1;
    this.owls.push({ id: this.nextId, state: 'glide', t: 0, x: side * 15, y: q.y + 9, z: q.z + from * 40, vx: 0, vy: 0, vz: 0, side, from, passes: this.weather.passes, met: false, carries: false });
    this.nextId += 1;
  }

  private stepOwl(owl: Owl, dt: number, q: Quarry): void {
    owl.t += dt;
    if (owl.state === 'flung') {
      owl.vy -= 13 * dt;
      owl.vz += (q.speed - owl.vz) * Math.min(1, dt * 2);
      owl.x += owl.vx * dt; owl.y += owl.vy * dt; owl.z += owl.vz * dt;
      return;
    }
    if (owl.state === 'glide') {
      if (owl.t < PACK.glide * 0.6) owl.from = Math.cos(q.facing) >= 0 ? 1 : -1;
      const toX = q.x + owl.side * 3.2;
      const toY = q.y + 4;
      const toZ = q.z + owl.from * 18;
      const pull = Math.min(1, dt * 1.9);
      owl.vx = (toX - owl.x) * 1.9; owl.vz = (toZ - owl.z) * 1.9; owl.vy = (toY - owl.y) * 1.9;
      owl.x += (toX - owl.x) * pull; owl.y += (toY - owl.y) * pull; owl.z += (toZ - owl.z) * pull;
      if (owl.t >= PACK.glide) {
        if (q.sheltered || q.falling) { if (owl.t > PACK.glide + 5) { owl.state = 'climb'; owl.t = 0; owl.passes = 0; } return; }
        owl.state = 'dive'; owl.t = 0; owl.met = false;
        q.sound('dive', owl.x, owl.y, owl.z);
      }
      return;
    }
    if (owl.state === 'dive') {
      const left = PACK.dive - owl.t;
      if (left > 0.04) {
        const aim = left > 0.3 ? Math.min(1, dt * 7) : 0;
        owl.vx += ((q.x - owl.x) / left - owl.vx) * aim;
        owl.vy += ((q.y + PACK.owlHeight - owl.y) / left - owl.vy) * Math.min(1, dt * 9);
        owl.vz = (q.z - owl.z) / left;
      }
      const before = owl.z;
      owl.x += owl.vx * dt; owl.y += owl.vy * dt; owl.z += owl.vz * dt;
      const passed = (before - q.z) * (owl.z - q.z) <= 0 || Math.abs(owl.z - q.z) < 0.6;
      if (!owl.met && passed) {
        owl.met = true;
        const over = owl.y - q.y;
        if (!q.sheltered && !q.falling && Math.abs(owl.x - q.x) < 0.9 && over > -0.2 && over < q.height) { owl.carries = true; q.robbed(); }
        else if (!q.sheltered && !q.falling && q.height < 1) q.slipped();
      }
      if (owl.met || left <= 0) {
        owl.state = 'climb'; owl.t = 0; owl.passes -= 1;
        owl.vz = -owl.from * 13; owl.vy = 4.5; owl.vx = owl.side * -3;
      }
      return;
    }
    owl.vy += 2 * dt;
    owl.x += owl.vx * dt; owl.y += owl.vy * dt; owl.z += owl.vz * dt;
    if (owl.t > 1.6 && owl.passes > 0) {
      owl.state = 'glide'; owl.t = 0.4; owl.side = -owl.side; owl.carries = false;
    }
  }

  // ---- what the player does to them ----------------------------------------------
  /** The nearest creature worth turning to. */
  nearest(x: number, y: number, z: number, within: number): { x: number; z: number } | null {
    let best: { x: number; z: number } | null = null;
    let least = within;
    for (const beast of [...this.wolves.filter((w) => w.state !== 'chase' && w.state !== 'flung'), ...this.owls.filter((o) => o.state === 'dive')]) {
      const d = Math.hypot(beast.x - x, (beast.y - y) * 0.6, beast.z - z);
      if (d < least) { least = d; best = beast; }
    }
    return best;
  }

  /** One swing of the shovel. `done` holds the creatures this swing has already met. */
  strike(x: number, y: number, z: number, facing: number, done: Set<number>): Blow[] {
    const blows: Blow[] = [];
    const inFront = (bx: number, bz: number, reach: number): boolean => {
      const d = Math.hypot(bx - x, bz - z);
      return d < reach && (d < 1.1 || Math.abs(turnTo(facing, Math.atan2(bx - x, bz - z))) < 1.5);
    };
    for (const wolf of this.wolves) {
      if (wolf.state === 'chase' || wolf.state === 'flung' || done.has(wolf.id) || Math.abs(wolf.y - y) > 1.7 || !inFront(wolf.x, wolf.z, wolf.old ? 2.9 : 2.6)) continue;
      done.add(wolf.id);
      blows.push(this.wound(wolf, 1, x, z));
    }
    for (const owl of this.owls) {
      if (owl.state !== 'dive' || done.has(owl.id) || !inFront(owl.x, owl.z, 3.6) || owl.y - y > 3) continue;
      done.add(owl.id);
      this.drop(owl, x);
      blows.push({ kind: 'owl', x: owl.x, y: owl.y, z: owl.z, carried: owl.carries });
    }
    return blows;
  }

  private drop(owl: Owl, x: number): void {
    owl.state = 'flung'; owl.t = 0; owl.vy = 4; owl.vx = (owl.x >= x ? 1 : -1) * 6; owl.vz = 2;
  }

  private wound(wolf: Wolf, by: number, x: number, z: number): Blow {
    wolf.health -= by;
    wolf.struck = 1;
    if (wolf.health <= 0) {
      this.fling(wolf, Math.abs(wolf.x - x) > 0.15 ? Math.sign(wolf.x - x) : wolf.side, 1);
      return { kind: wolf.old ? 'oldgone' : 'wolf', x: wolf.x, y: wolf.y, z: wolf.z, carried: false };
    }
    this.become(wolf, 'recover');
    wolf.vz = (wolf.z >= z ? 1 : -1) * 11;
    return { kind: 'old', x: wolf.x, y: wolf.y, z: wolf.z, carried: false };
  }

  /** The lantern thrown open: everything near is driven off, and Old Rime is hurt and staggers. */
  dazzle(x: number, y: number, z: number, reach: number): Blow[] {
    const blows: Blow[] = [];
    for (const wolf of this.wolves) {
      if (wolf.state === 'chase' || wolf.state === 'flung' || Math.hypot(wolf.x - x, wolf.z - z) > reach) continue;
      blows.push(this.wound(wolf, 1, x, z));
    }
    for (const owl of this.owls) {
      if (owl.state === 'flung' || owl.state === 'climb' || Math.hypot(owl.x - x, owl.z - z) > reach + 5) continue;
      this.drop(owl, x);
      blows.push({ kind: 'owl', x: owl.x, y: owl.y, z: owl.z, carried: false });
    }
    return blows;
  }

  /** Burning coal on a roof is no place for a wolf. */
  burnAt(x: number, z: number, reach: number): Blow[] {
    const blows: Blow[] = [];
    for (const wolf of this.wolves) {
      if (wolf.old || (wolf.state !== 'prowl' && wolf.state !== 'smother') || Math.hypot(wolf.x - x, wolf.z - z) > reach) continue;
      blows.push(this.wound(wolf, 1, x, z));
    }
    return blows;
  }
}
