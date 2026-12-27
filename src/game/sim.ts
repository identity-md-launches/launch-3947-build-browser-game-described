// The rules of a run, and nothing else: no drawing, no sound, no input device. index.ts gives it what
// the player wants, steps it, and shows what it reports.
import { BEAM, BRIDGE, CAB_BACK, CAB_FLOOR, CAB_FRONT, CAR_GAP, CARS, footing, GUARD, LAMPS, LEVER, layBeams, STATION, TENDER_END, WAGON, type Beam } from './layout';
import { clamp, makeRng } from './noise';

export const RULES = {
  runSpeed: 6.6,
  duckSpeed: 2.3,
  jumpSpeed: 7.4,
  gravity: 18,
  swingTime: 0.68,
  lampTime: 2,
  leverTime: 3.2,
  standing: 1.72,
  ducking: 0.85,
  /** Pressure from one shovel of coal. */
  coal: 0.085,
};

export interface Intent {
  /** Where the player wants to go, in the scene, length 0 to 1. */
  x: number;
  z: number;
  jump: boolean;
  duck: boolean;
  use: boolean;
  shovel: boolean;
}

export type SimEvent =
  | { type: 'jump' | 'land' | 'mantle' | 'scoop' | 'fed' | 'noshovel' | 'valve' | 'gustwarn' | 'gust' | 'beamwarn' | 'dodged' | 'beamhit' | 'flarewarn' | 'flare' | 'burnt' | 'uncoupled' | 'slip' | 'caught' | 'whistle' | 'bridge' | 'station' }
  | { type: 'lit' | 'blown'; lamp: number };

export type Ending = 'arrived' | 'dark' | 'fell' | 'grip' | 'pressure' | 'bridge';
/** What the player could work on from where they stand. */
export type Work = { kind: 'none' } | { kind: 'coal' } | { kind: 'lamp'; lamp: number } | { kind: 'lever' };

const NOTHING: Work = { kind: 'none' };
const STEP = 0.42;
const REACH = 0.95;

export class Sim {
  // The engineer.
  x = 0; y = CAB_FLOOR; z = 2.7;
  vx = 0; vy = 0; vz = 0;
  facing = Math.PI;
  grounded = true;
  ducked = false;
  falling = false;
  stun = 0;
  grip = 1;
  // The engine and the line.
  pressure = 0.62;
  speed = 21;
  s = 0;
  time = 0;
  // Work.
  swing = 0;
  work: Work = NOTHING;
  working = false;
  effort = 0;
  lamps: number[] = [0, 0, 0];
  wagonOn = true;
  // Weather, beams and fire.
  gust = 0;
  gustSide = 1;
  gustWarn = 0;
  beams: Beam[] = [];
  beamIn = 99;
  flareWarn = 0;
  flare = 0;
  // The tally.
  score = 0;
  progress = 0;
  coalFed = 0;
  relit = 0;
  dodged = 0;
  hits = 0;
  ending: Ending | null = null;
  events: SimEvent[] = [];

  private hard: boolean;
  private rand: () => number;
  private coyote = 0;
  private jumpWanted = 0;
  private gustIn = 16;
  private gustLeft = 0;
  private nextBeam = 0;
  private warnedBeam = -1;
  private flareIn = 4;
  private fallFor = 0;
  private valve = 0;
  private everLit = [false, false, false];
  private saidBridge = false;
  private saidStation = false;

  constructor(seed: number, hard: boolean) {
    this.hard = hard;
    this.rand = makeRng(seed);
    this.beams = layBeams(this.rand, hard ? 0.78 : 1);
  }

  get lit(): number { return this.lamps.filter((flame) => flame > 0).length; }
  get inCab(): boolean { return this.z < CAB_BACK + 0.5; }
  get sheltered(): boolean { return this.z < TENDER_END - 1; }
  get toBridge(): number { return Math.max(0, BRIDGE - this.s); }
  get toStation(): number { return Math.max(0, STATION - this.s); }
  get height(): number { return this.ducked ? RULES.ducking : RULES.standing; }

  private say(event: SimEvent): void { this.events.push(event); }

  private hurt(amount: number): void {
    this.grip = Math.max(0, this.grip - amount * (this.hard ? 1.25 : 1));
    this.stun = 0.55;
    this.effort = 0;
    this.hits += 1;
  }

  step(dt: number, want: Intent): void {
    this.events.length = 0;
    if (this.ending) return;
    this.time += dt;
    this.runEngine(dt);
    this.weather(dt);
    const zBefore = this.z;
    this.walk(dt, want);
    this.passBeams(dt, zBefore);
    this.burn(dt);
    this.labour(dt, want);
    const parts = 0.55 * (this.s / STATION) + 0.1 * this.everLit.filter(Boolean).length + (this.wagonOn ? 0 : 0.14);
    this.progress = Math.max(this.progress, Math.min(0.99, parts));
    this.judge();
  }

  // ---- the engine ----------------------------------------------------------
  private runEngine(dt: number): void {
    const climb = 1 + 0.45 * (this.s / STATION);
    this.pressure = Math.max(0, this.pressure - 0.0086 * climb * (this.hard ? 1.2 : 1) * dt);
    const before = this.s;
    let target = 15.5 + this.pressure * 9;
    if (this.toStation < 260) target = Math.min(target, Math.sqrt(2 * 1.35 * this.toStation) + 0.4);
    this.speed += clamp(target - this.speed, -3 * dt, 1.4 * dt);
    this.s += this.speed * dt;
    this.score += (this.s - before) * 0.2;
    if (!this.saidBridge && this.toBridge < 700) { this.saidBridge = true; this.say({ type: 'whistle' }); }
    if (before < BRIDGE && this.s >= BRIDGE) this.say({ type: 'bridge' });
    if (!this.saidStation && this.toStation < 700) { this.saidStation = true; this.say({ type: 'station' }); }
    this.valve = Math.max(0, this.valve - dt);
    // Lamp flames burn low in the wind of the train's own running.
    for (let i = 0; i < this.lamps.length; i += 1) {
      if (this.lamps[i] <= 0) continue;
      this.dimLamp(i, (dt / 175) * (this.hard ? 1.25 : 1));
    }
  }

  private dimLamp(i: number, by: number): void {
    // The brakes are on for the last stretch: a flame that made it this far lasts to the platform.
    if (this.toStation < 200) return;
    this.lamps[i] = Math.max(0, this.lamps[i] - by);
    if (this.lamps[i] <= 0) this.say({ type: 'blown', lamp: i });
  }

  // ---- gusts ---------------------------------------------------------------
  private weather(dt: number): void {
    if (this.gustLeft > 0) {
      this.gustLeft -= dt;
      this.gust = Math.min(1, this.gust + dt * 3);
      if (this.gustLeft <= 0) this.gustIn = (this.hard ? 9 : 12) + this.rand() * 7 - Math.min(4, this.time / 60);
      return;
    }
    this.gust = Math.max(0, this.gust - dt * 2);
    if (this.gustWarn > 0) {
      this.gustWarn -= dt;
      if (this.gustWarn <= 0) {
        this.gustWarn = 0;
        this.gustLeft = 2.3;
        this.say({ type: 'gust' });
        for (let i = 0; i < this.lamps.length; i += 1) if (this.lamps[i] > 0) this.dimLamp(i, 0.05);
      }
      return;
    }
    this.gustIn -= dt;
    if (this.gustIn <= 0 && this.toStation > 250) {
      this.gustWarn = 1.5;
      this.gustSide = this.rand() < 0.5 ? -1 : 1;
      this.say({ type: 'gustwarn' });
    }
  }

  // ---- moving on the train -------------------------------------------------
  private walk(dt: number, want: Intent): void {
    this.stun = Math.max(0, this.stun - dt);
    this.jumpWanted = want.jump ? 0.12 : Math.max(0, this.jumpWanted - dt);
    if (this.falling) {
      this.fallFor += dt;
      this.vy -= RULES.gravity * dt;
      this.y += this.vy * dt;
      this.x += this.vx * dt;
      // Clear of the train the ground takes hold: the player is left behind with the country.
      this.vz += (this.speed - this.vz) * Math.min(1, dt * 2.5);
      this.z += this.vz * dt;
      return;
    }
    this.ducked = want.duck && this.grounded;
    const free = this.stun <= 0;
    const pace = (this.ducked ? RULES.duckSpeed : RULES.runSpeed) * (this.swing > 0 || this.working ? 0.12 : 1);
    let goX = free ? want.x * pace : 0;
    const goZ = free ? want.z * pace : 0;
    const under = footing(this.x, this.z, this.wagonOn);
    // Careful feet: near an edge a step outwards is a short one, unless the player is in the air.
    if (this.grounded && under !== null && !this.sheltered) {
      const edge = footing(this.x + Math.sign(goX || 1) * 0.36, this.z, this.wagonOn);
      if (edge === null && goX !== 0) goX *= 0.3;
    }
    if (!this.sheltered) goX += this.gust * this.gustSide * (this.ducked ? 0.25 : 2.9) * (this.hard ? 1.15 : 1);
    const ease = 1 - Math.exp(-dt * (this.grounded ? 13 : 5));
    this.vx += (goX - this.vx) * ease;
    this.vz += (goZ - this.vz) * ease;

    if (this.jumpWanted > 0 && free && !this.ducked && (this.grounded || this.coyote > 0)) {
      this.vy = RULES.jumpSpeed;
      this.grounded = false;
      this.coyote = 0;
      this.jumpWanted = 0;
      this.say({ type: 'jump' });
    }

    this.moveAxis(this.vx * dt, 0);
    this.moveAxis(0, this.vz * dt);
    if (this.z < CAB_FRONT) { this.z = CAB_FRONT; this.vz = Math.max(0, this.vz); }
    if (this.sheltered) {
      const wall = this.z < CAB_BACK ? 1.05 : 1.15;
      if (Math.abs(this.x) > wall) { this.x = Math.sign(this.x) * wall; this.vx = 0; }
    }

    const floor = footing(this.x, this.z, this.wagonOn);
    if (this.grounded) {
      if (floor === null || floor < this.y - STEP) { this.grounded = false; this.coyote = 0.13; this.vy = 0; }
      else this.y += (floor - this.y) * Math.min(1, dt * 22);
    } else {
      this.coyote = Math.max(0, this.coyote - dt);
      this.vy -= RULES.gravity * dt;
      this.y += this.vy * dt;
      if (floor !== null && this.vy <= 0 && this.y <= floor) {
        const hard = this.vy < -6;
        this.y = floor;
        this.vy = 0;
        this.grounded = true;
        if (hard) this.stun = Math.max(this.stun, 0.08);
        this.say({ type: 'land' });
      }
    }
    const moving = Math.hypot(goX, goZ);
    if (moving > 0.6 && free && !this.working) {
      const aim = Math.atan2(want.x, want.z);
      let turn = (aim - this.facing) % (Math.PI * 2);
      if (turn > Math.PI) turn -= Math.PI * 2;
      if (turn < -Math.PI) turn += Math.PI * 2;
      if (Math.hypot(want.x, want.z) > 0.1) this.facing += turn * Math.min(1, dt * 13);
    }
    if (this.y < 2.3 && this.vy < 0 && !this.grounded && !this.sheltered && this.catchEdge()) return;
    if (this.y < 2.0 && !this.sheltered && (floor === null || floor > this.y + REACH)) this.letGo();
  }

  /** One axis of a step. A wall stops it; a ledge within reach of someone in the air is climbed. */
  private moveAxis(dx: number, dz: number): void {
    if (dx === 0 && dz === 0) return;
    const nx = this.x + dx;
    const nz = this.z + dz;
    const next = footing(nx, nz, this.wagonOn);
    // Lying low is holding on: nobody crawls or is blown off an edge while ducked.
    if (this.ducked && this.grounded && (next === null || next < this.y - STEP)) { if (dx !== 0) this.vx = 0; else this.vz = 0; return; }
    if (next !== null && next > this.y + (this.grounded ? STEP : 0.05)) {
      const here = footing(this.x, this.z, this.wagonOn);
      const inside = here !== null && here > this.y + STEP;
      if (!this.grounded && !inside && next - this.y < REACH && this.vy < 4) {
        this.y = next;
        this.vy = 0;
        this.grounded = true;
        this.vx *= 0.35;
        this.vz *= 0.35;
        this.x = nx;
        this.z = nz;
        this.say({ type: 'mantle' });
        return;
      }
      if (!inside && next > this.y + STEP) { if (dx !== 0) this.vx = 0; else this.vz = 0; return; }
      if (!this.grounded && !inside) { if (dx !== 0) this.vx = 0; else this.vz = 0; return; }
    }
    this.x = nx;
    this.z = nz;
  }

  /** Going down between two carriages, a player with grip to spare gets a hand to the nearer roof. */
  private catchEdge(): boolean {
    const cost = this.hard ? 0.36 : 0.28;
    if (this.grip <= cost || Math.abs(this.x) > 1.3) return false;
    let edge = 0;
    let away = CAR_GAP;
    for (const car of CARS) {
      if (car.kind === 'burning' && !this.wagonOn) continue;
      for (const [z, inside] of [[car.z0, 0.4], [car.z1, -0.4]]) {
        const d = Math.abs(z - this.z);
        if (d < away) { away = d; edge = z + inside; }
      }
    }
    if (edge === 0) return false;
    this.x = clamp(this.x, -0.7, 0.7);
    this.z = edge;
    this.y = footing(this.x, edge, this.wagonOn) ?? this.y;
    this.vx = 0; this.vy = 0; this.vz = 0;
    this.grounded = true;
    this.grip -= cost;
    this.stun = 0.5;
    this.say({ type: 'caught' });
    return true;
  }

  private letGo(): void {
    if (this.falling) return;
    this.falling = true;
    this.grounded = false;
    this.ducked = false;
    this.working = false;
    this.say({ type: 'slip' });
  }

  // ---- low beams -----------------------------------------------------------
  private passBeams(dt: number, zBefore: number): void {
    const run = this.speed * dt;
    this.beamIn = 99;
    while (this.nextBeam < this.beams.length && this.s - this.beams[this.nextBeam].at > WAGON.z1 + 20) this.nextBeam += 1;
    for (let i = this.nextBeam; i < this.beams.length; i += 1) {
      const now = this.s - this.beams[i].at;
      const before = now - run;
      if (before > this.z) continue;
      if (before <= zBefore && now > this.z && !this.falling) {
        const head = this.y + this.height;
        if (head > BEAM && !this.sheltered) {
          this.hurt(0.34);
          this.ducked = false;
          this.vz = 5.5;
          this.vx = (this.x >= 0 ? -1 : 1) * 0.8;
          this.vy = 2;
          this.grounded = false;
          this.say({ type: 'beamhit' });
        } else if (this.ducked) {
          this.dodged += 1;
          this.score += 40;
          this.say({ type: 'dodged' });
        }
        continue;
      }
      if (now > this.z) continue;
      const seconds = (this.z - now) / Math.max(1, this.speed);
      if (seconds < this.beamIn) this.beamIn = seconds;
      if (seconds < 2 && this.warnedBeam < i && !this.sheltered) {
        const fresh = this.warnedBeam < 0 || this.beams[i].at - this.beams[this.warnedBeam].at > 12;
        this.warnedBeam = i;
        if (fresh) this.say({ type: 'beamwarn' });
      }
      break;
    }
  }

  // ---- the burning wagon ---------------------------------------------------
  private burn(dt: number): void {
    if (!this.wagonOn) { this.flare = 0; this.flareWarn = 0; return; }
    if (this.flare > 0) {
      this.flare = Math.max(0, this.flare - dt);
      if (this.z > GUARD.z1 - 3.4 && this.stun <= 0 && !this.ducked && !this.falling) {
        this.hurt(0.26);
        this.vz = -6;
        this.vy = 2.5;
        this.grounded = false;
        this.say({ type: 'burnt' });
      }
      if (this.flare <= 0) this.flareIn = (this.hard ? 3.1 : 4) + this.rand() * 1.6;
    } else if (this.flareWarn > 0) {
      this.flareWarn -= dt;
      if (this.flareWarn <= 0) { this.flareWarn = 0; this.flare = 1.3; this.say({ type: 'flare' }); }
    } else {
      this.flareIn -= dt;
      if (this.flareIn <= 0) { this.flareWarn = 1.1; this.say({ type: 'flarewarn' }); }
    }
    // Standing on the wagon itself is standing in the fire.
    if (this.z > WAGON.z0 && this.grounded && this.stun <= 0) {
      this.hurt(0.2);
      this.vz = -7;
      this.vy = 3.5;
      this.grounded = false;
      this.say({ type: 'burnt' });
    }
  }

  // ---- work: coal, lamps, the coupling -------------------------------------
  private reachable(): Work {
    if (this.falling || !this.grounded) return NOTHING;
    if (this.inCab) return { kind: 'coal' };
    for (let i = 0; i < LAMPS.length; i += 1) {
      // A lamp that burns well needs nothing; one burning low can be trimmed.
      if (this.lamps[i] < 0.72 && Math.hypot(this.x - LAMPS[i].x, this.z - LAMPS[i].z) < 2.1) return { kind: 'lamp', lamp: i };
    }
    if (this.wagonOn && Math.hypot(this.x - LEVER.x, this.z - LEVER.z) < 1.9 && this.z < GUARD.z1) return { kind: 'lever' };
    return NOTHING;
  }

  private labour(dt: number, want: Intent): void {
    // Shovelling.
    if (this.swing > 0) {
      const before = this.swing;
      this.swing = Math.max(0, this.swing - dt);
      const thrown = RULES.swingTime * 0.42;
      if (before > thrown && this.swing <= thrown) {
        const was = this.pressure;
        this.pressure = Math.min(1, this.pressure + RULES.coal);
        this.coalFed += 1;
        this.score += was < 0.97 ? 10 : 0;
        this.say({ type: 'fed' });
        if (this.pressure >= 1 && this.valve <= 0) { this.valve = 3; this.say({ type: 'valve' }); }
      }
    }
    const spot = this.reachable();
    const same = spot.kind === this.work.kind && (spot.kind !== 'lamp' || (this.work.kind === 'lamp' && this.work.lamp === spot.lamp));
    if (!same) this.effort = 0;
    this.work = spot;
    const wantsCoal = want.shovel || (want.use && spot.kind === 'coal');
    if (wantsCoal && this.swing <= 0 && this.stun <= 0) {
      if (spot.kind === 'coal') { this.swing = RULES.swingTime; this.facing = Math.PI; this.say({ type: 'scoop' }); }
      else if (want.shovel && this.grounded) this.say({ type: 'noshovel' });
    }
    this.working = false;
    if (spot.kind === 'lamp' || spot.kind === 'lever') {
      if (want.use && !this.ducked && this.stun <= 0) {
        this.working = true;
        const at = spot.kind === 'lamp' ? LAMPS[spot.lamp] : LEVER;
        this.facing = Math.atan2(at.x - this.x, at.z - this.z);
        this.effort += dt / (spot.kind === 'lamp' ? RULES.lampTime : RULES.leverTime);
        if (this.effort >= 1) {
          this.effort = 0;
          this.working = false;
          if (spot.kind === 'lamp') this.light(spot.lamp); else this.uncouple();
        }
      } else {
        // Ducking for a beam or a flare costs a little of the work, not all of it.
        this.effort = Math.max(0, this.effort - dt * 0.12);
      }
    }
    if (!this.falling) this.grip = Math.min(1, this.grip + dt * (this.inCab ? 0.07 : 0.006));
  }

  private light(i: number): void {
    const fresh = this.lamps[i] <= 0;
    this.lamps[i] = 1;
    this.relit += 1;
    this.score += !this.everLit[i] ? 300 : fresh ? 120 : 50;
    this.everLit[i] = true;
    this.say({ type: 'lit', lamp: i });
  }

  private uncouple(): void {
    this.wagonOn = false;
    this.score += 500 + Math.round(this.toBridge * 0.2);
    this.say({ type: 'uncoupled' });
  }

  // ---- how it ends ---------------------------------------------------------
  private judge(): void {
    if (this.grip <= 0 && !this.falling) { this.vx = this.x >= 0 ? 4 : -4; this.vy = 3; this.letGo(); }
    if (this.falling) {
      if (this.fallFor > 1.05) this.ending = this.grip <= 0 ? 'grip' : 'fell';
      return;
    }
    if (this.pressure <= 0) { this.ending = 'pressure'; return; }
    if (this.wagonOn && this.s >= BRIDGE) { this.ending = 'bridge'; return; }
    if (this.toStation <= 0.6 || (this.toStation < 6 && this.speed < 0.7)) {
      if (this.lit === LAMPS.length) {
        this.score += 1000 + Math.round(this.grip * 300) + Math.round(this.lamps.reduce((sum, flame) => sum + flame, 0) * 100);
        this.progress = 1;
        this.ending = 'arrived';
      } else {
        this.ending = 'dark';
      }
    }
  }
}
