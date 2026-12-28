// The rules of a run, and nothing else: no drawing, no sound, no input device. index.ts gives it what
// the player wants, steps it, and shows what it reports.
import { BEAM, BRIDGE, CAB_BACK, CAB_FLOOR, CAB_FRONT, CAR_GAP, CARS, footing, GUARD, LAMPS, LEVER, layBeams, STATION, TENDER_END, WAGON, type Beam } from './layout';
import { coming, PARTS, stormAt, WEATHER, type Coming, type Level, type Part, type Weather } from './night';
import { clamp, makeRng } from './noise';
import { Pack, type Blow, type Quarry } from './pack';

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
  /** Seconds one blow of the shovel takes, and the part of it that can land. */
  blowTime: 0.44,
  blowFrom: 0.36,
  blowTo: 0.12,
  /** Lantern fire that lighting a dead lamp takes. A lamp still burning takes less. */
  lampFire: 0.28,
  /** Grip that lighting a dead lamp gives back. */
  lampWarmth: 0.16,
  /** Lantern fire a flash takes, and how far it reaches. */
  flashFire: 0.3,
  flashReach: 9,
  /** Pressure over which the boiler runs in the red: faster, double score for distance, and burning coal on the roofs. */
  red: 0.9,
};

export interface Intent {
  /** Where the player wants to go, in the scene, length 0 to 1. */
  x: number;
  z: number;
  jump: boolean;
  duck: boolean;
  use: boolean;
  shovel: boolean;
  flash: boolean;
}

export type SimEvent =
  | { type: 'jump' | 'land' | 'mantle' | 'scoop' | 'fed'  | 'valve' | 'gustwarn' | 'gust' | 'beamwarn' | 'dodged' | 'beamhit' | 'flarewarn' | 'flare' | 'burnt' | 'uncoupled' | 'slip' | 'caught' | 'whistle' | 'bridge' | 'station' | 'swing' | 'nofire' | 'filled' | 'flash' | 'noflash' | 'red' | 'singed' | 'bitten' | 'robbed' | 'cleared' | 'packgone' }
  | { type: 'lit' | 'blown'; lamp: number }
  | { type: 'part'; part: Part }
  | { type: 'coming'; what: Coming }
  | { type: 'aboard' | 'oldaboard' | 'crouch' | 'dive' | 'coalfall'; x: number; y: number; z: number }
  | { type: 'struck'; blow: Blow };

export type Ending = 'arrived' | 'dark' | 'fell' | 'grip' | 'pressure' | 'bridge';
/** What the player could work on from where they stand. */
export type Work = { kind: 'none' } | { kind: 'coal' } | { kind: 'lamp'; lamp: number } | { kind: 'lever' };

const NOTHING: Work = { kind: 'none' };
const STEP = 0.42;
const REACH = 0.95;

/** A lump of burning coal from the funnel: it falls for a moment, then burns where it lies. */
export interface Coal { x: number; y: number; z: number; age: number; hit: boolean }
export const COAL = { fall: 0.9, burn: 7, reach: 0.72 };

export class Sim implements Quarry {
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
  pressure = 0.55;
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
  /** Fire carried in the hand lantern, 0 to 1. */
  lantern = 0.12;
  /** Taking fire at the firebox. */
  filling = false;
  everFilled = false;
  // The shovel as a weapon, and the lantern thrown open.
  blow = 0;
  flash = 0;
  /** Coal lying alight on the roofs. */
  coals: Coal[] = [];
  readonly pack: Pack;
  readonly weather: Weather;
  storm = 0;
  part: Part = 'yard';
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
  wolvesDown = 0;
  owlsDown = 0;
  oldDown = false;
  /** Times a lamp went out. */
  blown = 0;
  cutAt = 0;
  ending: Ending | null = null;
  events: SimEvent[] = [];

  private rand: () => number;
  private coyote = 0;
  private jumpWanted = 0;
  private gustIn = 22;
  private gustLeft = 0;
  private nextBeam = 0;
  private warnedBeam = -1;
  /** The last beam to have gone over the player: each one is met once. */
  private metBeam = -1;
  private flareIn = 4;
  private fallFor = 0;
  private valve = 0;
  private everLit = [false, false, false];
  private saidBridge = false;
  private saidStation = false;
  private safe = 0;
  private met = new Set<number>();
  private readonly schedule: Coming[];
  private nextComing = 0;
  private nextPart = 1;
  private coalIn = 2;
  private saidRed = false;
  private scattered = false;
  private calm = 1;
  private usedLast = false;
  private askedUse = false;

  constructor(seed: number, level: Level) {
    this.weather = WEATHER[level];
    this.rand = makeRng(seed);
    this.beams = layBeams(this.rand, this.weather.beams);
    this.schedule = coming(this.weather);
    this.pack = new Pack(this.weather, this.rand);
    this.storm = stormAt(0, this.weather);
  }

  get lit(): number { return this.lamps.filter((flame) => flame > 0).length; }
  get inCab(): boolean { return this.z < CAB_BACK + 0.5; }
  get sheltered(): boolean { return this.z < TENDER_END - 1; }
  get toBridge(): number { return Math.max(0, BRIDGE - this.s); }
  get toStation(): number { return Math.max(0, STATION - this.s); }
  get inRed(): boolean { return this.pressure > RULES.red; }
  /** By the burning wagon, where the lantern fills by itself. */
  get byWagon(): boolean { return this.wagonOn && this.z > GUARD.z1 - 3.6 && !this.falling; }
  get height(): number { return this.ducked ? RULES.ducking : RULES.standing; }
  /** On something so high that a low beam meets even a ducked head: the only answer is to get down from it. */
  get tooHigh(): boolean {
    const under = this.grounded ? this.y : footing(this.x, this.z, this.wagonOn);
    return under !== null && under + RULES.ducking > BEAM;
  }

  private say(event: SimEvent): void { this.events.push(event); }

  private hurt(amount: number): void {
    this.grip = Math.max(0, this.grip - amount * this.weather.harm);
    this.stun = 0.55;
    this.safe = 1.1;
    this.blow = 0;
    this.effort = 0;
    this.hits += 1;
  }

  step(dt: number, want: Intent): void {
    this.events.length = 0;
    if (this.ending) return;
    this.time += dt;
    this.safe = Math.max(0, this.safe - dt);
    this.runEngine(dt);
    // A cold boiler or a burning bridge is lost at once: nothing done in the same moment takes it back.
    if (!this.falling && this.outOfTime()) return;
    this.unfold(dt);
    this.gusts(dt);
    const zBefore = this.z;
    this.walk(dt, want);
    this.passBeams(dt, zBefore);
    this.burn(dt);
    this.carryFire(dt);
    this.fight(dt, want);
    this.pack.step(dt, this);
    this.burningCoal(dt);
    this.labour(dt, want);
    const parts = 0.55 * (this.s / STATION) + 0.1 * this.everLit.filter(Boolean).length + (this.wagonOn ? 0 : 0.14);
    this.progress = Math.max(this.progress, Math.min(0.99, parts));
    this.judge();
  }

  // ---- the engine ----------------------------------------------------------
  private runEngine(dt: number): void {
    const climb = 1 + 0.45 * (this.s / STATION);
    this.pressure = Math.max(0, this.pressure - this.weather.drain * climb * dt);
    const before = this.s;
    let target = 15.5 + this.pressure * 9 + (this.inRed ? 2.5 : 0);
    if (this.toStation < 260) target = Math.min(target, Math.sqrt(2 * 1.35 * this.toStation) + 0.4);
    this.speed += clamp(target - this.speed, -3 * dt, 1.4 * dt);
    this.s += this.speed * dt;
    this.score += (this.s - before) * (this.inRed ? 0.4 : 0.2);
    if (!this.saidBridge && this.toBridge < 700) { this.saidBridge = true; this.say({ type: 'whistle' }); }
    if (before < BRIDGE && this.s >= BRIDGE) this.say({ type: 'bridge' });
    if (!this.saidStation && this.toStation < 700) { this.saidStation = true; this.say({ type: 'station' }); }
    this.valve = Math.max(0, this.valve - dt);
    // Lamp flames burn low in the wind of the train's own running.
    for (let i = 0; i < this.lamps.length; i += 1) {
      if (this.lamps[i] <= 0) continue;
      this.dimLamp(i, (dt / this.weather.lampLife) * (1 + this.storm * 0.35));
    }
  }

  private dimLamp(i: number, by: number): void {
    // The brakes are on for the last stretch: a flame that made it this far lasts to the platform.
    if (this.toStation < 200) return;
    this.lamps[i] = Math.max(0, this.lamps[i] - by);
    if (this.lamps[i] <= 0) { this.blown += 1; this.say({ type: 'blown', lamp: i }); }
  }

  // ---- gusts ---------------------------------------------------------------
  private gusts(dt: number): void {
    if (this.gustLeft > 0) {
      this.gustLeft -= dt;
      this.gust = Math.min(1, this.gust + dt * 3);
      if (this.gustLeft <= 0) this.gustIn = this.weather.gustGap * (1 - this.storm * 0.3) + this.rand() * 6;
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
    const pace = (this.ducked ? RULES.duckSpeed : RULES.runSpeed) * (this.swing > 0 || this.working ? 0.12 : this.blow > 0 ? 0.7 : 1);
    let goX = free ? want.x * pace : 0;
    const goZ = free ? want.z * pace : 0;
    const under = footing(this.x, this.z, this.wagonOn);
    // Careful feet: near an edge a step outwards is a short one, unless the player is in the air.
    if (this.grounded && under !== null && !this.sheltered) {
      const edge = footing(this.x + Math.sign(goX || 1) * 0.36, this.z, this.wagonOn);
      if (edge === null && goX !== 0) goX *= 0.3;
    }
    // Hanging on after a catch or a blow, the wind has less of the player to take: nobody is blown off while they cannot answer.
    const hold = this.ducked ? 0.25 : this.stun > 0 ? 0.3 : 2.9;
    if (!this.sheltered) goX += this.gust * this.gustSide * hold * this.weather.push;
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

    this.moveAxis(this.vx * dt, 0, want.x * this.vx > 0);
    this.moveAxis(0, this.vz * dt, want.z * this.vz > 0);
    if (this.z < CAB_FRONT) { this.z = CAB_FRONT; this.vz = Math.max(0, this.vz); }
    if (this.sheltered) {
      const wall = this.z < CAB_BACK ? 1.05 : 1.15;
      if (Math.abs(this.x) > wall) { this.x = Math.sign(this.x) * wall; this.vx = 0; }
    }

    const floor = footing(this.x, this.z, this.wagonOn);
    if (this.grounded) {
      // Ducked, a step down from something on a roof is climbed, not dropped: moveAxis lets no other through.
      if (floor === null || (floor < this.y - STEP && !this.ducked)) { this.grounded = false; this.coyote = 0.13; this.vy = 0; }
      else this.y += (floor - this.y) * Math.min(1, dt * (floor < this.y - STEP ? 13 : 22));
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
    if (moving > 0.6 && free && !this.working && this.blow <= 0) {
      const aim = Math.atan2(want.x, want.z);
      let turn = (aim - this.facing) % (Math.PI * 2);
      if (turn > Math.PI) turn -= Math.PI * 2;
      if (turn < -Math.PI) turn += Math.PI * 2;
      if (Math.hypot(want.x, want.z) > 0.1) this.facing += turn * Math.min(1, dt * 13);
    }
    if (this.y < 2.3 && this.vy < 0 && !this.grounded && !this.sheltered && this.catchEdge()) return;
    if (this.y < 2.0 && !this.sheltered && (floor === null || floor > this.y + REACH)) this.letGo();
  }

  /** One axis of a step, `meant` when the player is pushing that way. A wall stops it; a ledge within reach of someone in the air is climbed. */
  private moveAxis(dx: number, dz: number, meant: boolean): void {
    if (dx === 0 && dz === 0) return;
    const nx = this.x + dx;
    const nz = this.z + dz;
    const next = footing(nx, nz, this.wagonOn);
    // Lying low is holding on: nobody crawls or is blown off an edge while ducked. They can climb down from what
    // stands on a roof, if they mean to: between carriages there is always a gap, so any footing is the same roof.
    if (this.ducked && this.grounded && (next === null || (next < this.y - STEP && !meant))) { if (dx !== 0) this.vx = 0; else this.vz = 0; return; }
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

  /** Going down between two carriages, or over the side, a player with grip to spare gets a hand to the roof. */
  private catchEdge(): boolean {
    const over = footing(clamp(this.x, -0.7, 0.7), this.z, this.wagonOn) !== null;
    // A gutter is a far worse hold than a carriage end.
    const cost = (over ? 0.5 : 0.28) * this.weather.harm;
    if (this.grip <= cost || Math.abs(this.x) > (over ? 3 : 1.3)) return false;
    if (over) return this.hold(Math.sign(this.x) * 0.8, this.z, cost);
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
    return this.hold(clamp(this.x, -0.7, 0.7), edge, cost);
  }

  private hold(x: number, z: number, cost: number): boolean {
    this.x = x;
    this.z = z;
    this.y = footing(x, z, this.wagonOn) ?? this.y;
    this.safe = 1;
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
      if (i <= this.metBeam) continue;
      if (now > this.z) this.metBeam = i;
      // Beam and player both move: they meet when the one passes the other, whichever way the player runs.
      if (now - run <= zBefore && now > this.z && !this.falling) {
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
      if (this.z > GUARD.z1 - 3.4 && this.safe <= 0 && !this.ducked && !this.falling) {
        this.hurt(0.26);
        this.vz = -6;
        this.vy = 2.5;
        this.grounded = false;
        this.say({ type: 'burnt' });
      }
      if (this.flare <= 0) this.flareIn = 3.6 / Math.sqrt(this.weather.harm) + this.rand() * 1.6;
    } else if (this.flareWarn > 0) {
      this.flareWarn -= dt;
      if (this.flareWarn <= 0) { this.flareWarn = 0; this.flare = 1.3; this.say({ type: 'flare' }); }
    } else {
      this.flareIn -= dt;
      if (this.flareIn <= 0) { this.flareWarn = 1.1; this.say({ type: 'flarewarn' }); }
    }
    // Standing on the wagon itself is standing in the fire.
    if (this.z > WAGON.z0 && this.grounded && this.stun <= 0 && this.safe < 0.6) {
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
    this.askedUse = want.use && !this.usedLast;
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
    if (want.shovel && this.swing <= 0 && this.stun <= 0 && this.inCab && this.grounded) { this.swing = RULES.swingTime; this.facing = Math.PI; this.say({ type: 'scoop' }); }
    this.working = false;
    this.filling = false;
    if (spot.kind === 'coal' && want.use && this.swing <= 0 && this.stun <= 0 && this.lantern < 1) {
      // Fire for the lantern comes out of the boiler's own.
      this.filling = true;
      this.working = true;
      this.facing = Math.PI;
      this.lantern = Math.min(1, this.lantern + dt * 0.62);
      this.pressure = Math.max(0, this.pressure - dt * 0.045);
      this.effort = this.lantern;
      if (this.lantern >= 1) { this.everFilled = true; this.effort = 0; this.say({ type: 'filled' }); }
    } else if (spot.kind === 'coal') this.effort = 0;
    if (spot.kind === 'lamp' || spot.kind === 'lever') {
      const short = spot.kind === 'lamp' && this.lantern < this.fireFor(spot.lamp);
      if (want.use && short && this.askedUse) { this.say({ type: 'nofire' }); }
      if (want.use && !short && !this.ducked && this.stun <= 0 && this.blow <= 0) {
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
    this.usedLast = want.use;
    // Grip that is gone stays gone: judge() ends the run on it.
    if (!this.falling && this.grip > 0) this.grip = Math.min(1, this.grip + dt * (this.inCab ? 0.07 : 0.006));
  }

  /** Lantern fire that lighting or trimming this lamp takes. */
  fireFor(i: number): number { return RULES.lampFire * (1 - this.lamps[i]); }

  private light(i: number): void {
    const fresh = this.lamps[i] <= 0;
    this.lantern = Math.max(0, this.lantern - this.fireFor(i));
    // Hands held to a new flame: the lamp gives back some grip.
    this.grip = Math.min(1, this.grip + RULES.lampWarmth * (1 - this.lamps[i]));
    this.lamps[i] = 1;
    this.relit += 1;
    this.score += !this.everLit[i] ? 300 : fresh ? 120 : 50;
    this.everLit[i] = true;
    this.say({ type: 'lit', lamp: i });
  }

  private uncouple(): void {
    this.wagonOn = false;
    this.cutAt = this.toBridge;
    this.score += 500 + Math.round(this.toBridge * 0.2);
    this.say({ type: 'uncoupled' });
  }

  // ---- how the night unfolds -------------------------------------------------
  private unfold(dt: number): void {
    this.storm = stormAt(this.s, this.weather) * this.calm;
    // With Old Rime gone the storm loses its heart.
    if (this.oldDown) this.calm = Math.max(0.45, this.calm - dt * 0.08);
    if (this.nextPart < PARTS.length && this.s >= PARTS[this.nextPart].at) {
      this.part = PARTS[this.nextPart].part;
      this.nextPart += 1;
      this.say({ type: 'part', part: this.part });
    }
    if (this.nextComing < this.schedule.length && this.s >= this.schedule[this.nextComing].at) {
      const what = this.schedule[this.nextComing];
      this.nextComing += 1;
      this.pack.summon(what);
      this.say({ type: 'coming', what });
    }
    // The lights of the station are more than anything made of frost can bear.
    if (!this.scattered && this.toStation < 260) {
      this.scattered = true;
      if (this.pack.wolves.length + this.pack.owls.length > 0) this.say({ type: 'packgone' });
      this.pack.scatter();
    }
  }

  // ---- the lantern -------------------------------------------------------------
  private carryFire(dt: number): void {
    this.flash = Math.max(0, this.flash - dt * 1.8);
    if (this.falling) return;
    if (this.byWagon) {
      const was = this.lantern;
      this.lantern = Math.min(1, this.lantern + dt * 0.24);
      if (was < 1 && this.lantern >= 1) this.say({ type: 'filled' });
      return;
    }
    if (this.sheltered) return;
    // The wind takes a little always and a lot in a gust, unless the player crouches over it.
    const windy = this.ducked ? 0 : 0.0022 * (1 + this.storm) + this.gust * 0.045;
    this.lantern = Math.max(0, this.lantern - windy * dt);
  }

  // ---- the shovel and the flash --------------------------------------------------
  private fight(dt: number, want: Intent): void {
    const before = this.blow;
    this.blow = Math.max(0, this.blow - dt);
    if (want.shovel && !this.inCab && this.blow <= 0 && before <= 0 && this.stun <= 0 && !this.falling && !this.ducked && !this.working) {
      this.blow = RULES.blowTime;
      this.met.clear();
      const mark = this.pack.nearest(this.x, this.y, this.z, 4.6);
      if (mark) this.facing = Math.atan2(mark.x - this.x, mark.z - this.z);
      this.say({ type: 'swing' });
    }
    if (this.blow > 0 && this.blow <= RULES.blowFrom && this.blow >= RULES.blowTo) this.tally(this.pack.strike(this.x, this.y, this.z, this.facing, this.met));
    if (want.flash && !this.falling && this.stun <= 0) {
      if (this.lantern >= RULES.flashFire && this.flash <= 0.3) {
        this.lantern -= RULES.flashFire;
        this.flash = 1;
        this.say({ type: 'flash' });
        this.tally(this.pack.dazzle(this.x, this.y, this.z, RULES.flashReach));
      } else if (this.lantern < RULES.flashFire) this.say({ type: 'noflash' });
    }
  }

  private tally(blows: Blow[]): void {
    for (const blow of blows) {
      if (blow.kind === 'owl') { this.owlsDown += 1; this.score += 90; this.lantern = Math.min(1, this.lantern + (this.flash > 0.9 ? 0 : blow.carried ? 0.4 : 0.2)); }
      else if (blow.kind === 'wolf') { this.wolvesDown += 1; this.score += 120; }
      else if (blow.kind === 'old') this.score += 100;
      else { this.oldDown = true; this.wolvesDown += 1; this.score += 800; this.pack.scatter(); }
      this.say({ type: 'struck', blow });
    }
  }

  bitten(old: boolean, push: number): void {
    if (this.safe > 0) return;
    this.hurt(old ? 0.28 : 0.2);
    this.vz = push;
    this.vy = 2.4;
    this.grounded = false;
    this.say({ type: 'bitten' });
  }

  robbed(): void {
    if (this.safe > 0) return;
    this.hurt(0.08);
    this.lantern = Math.max(0, this.lantern - 0.32);
    this.say({ type: 'robbed' });
  }

  cleared(): void { this.score += 60; this.say({ type: 'cleared' }); }
  slipped(): void { this.dodged += 1; this.score += 40; this.say({ type: 'dodged' }); }
  smother(lamp: number, by: number): void { this.dimLamp(lamp, by); }
  sound(what: 'aboard' | 'oldaboard' | 'crouch' | 'dive', x: number, y: number, z: number): void { this.say({ type: what, x, y, z }); }

  // ---- burning coal from the funnel --------------------------------------------------
  private burningCoal(dt: number): void {
    if (this.inRed && this.toStation > 300) {
      if (!this.saidRed) { this.saidRed = true; this.say({ type: 'red' }); }
      this.coalIn -= dt;
      if (this.coalIn <= 0 && this.coals.length < 6) {
        this.coalIn = 1.5 + this.rand() * 1.1;
        // Anywhere on the first four carriages, but never at the foot of a lamp.
        const z = CARS[0].z0 + 1 + this.rand() * (CARS[3].z1 - CARS[0].z0 - 2);
        const x = (this.rand() - 0.5) * 2;
        const y = footing(x, z, true);
        if (y !== null && LAMPS.every((lamp) => Math.abs(lamp.z - z) > 2)) { this.coals.push({ x, y, z, age: 0, hit: false }); this.say({ type: 'coalfall', x, y, z }); }
      }
    }
    for (const coal of this.coals) {
      coal.age += dt;
      if (coal.age < COAL.fall || coal.hit) continue;
      if (this.grounded && this.safe <= 0 && !this.falling && Math.hypot(coal.x - this.x, coal.z - this.z) < COAL.reach) {
        coal.hit = true;
        coal.age = Math.max(coal.age, COAL.fall + COAL.burn - 0.6);
        this.hurt(0.1);
        this.stun = 0.2;
        this.vy = 3.4;
        this.grounded = false;
        this.say({ type: 'singed' });
      }
      this.tally(this.pack.burnAt(coal.x, coal.z, COAL.reach));
    }
    this.coals = this.coals.filter((coal) => coal.age < COAL.fall + COAL.burn);
  }

  // ---- how it ends ---------------------------------------------------------
  /** The two losses that belong to the train: no pressure, or the fire still coupled at the bridge. */
  private outOfTime(): boolean {
    if (this.pressure <= 0) this.ending = 'pressure';
    else if (this.wagonOn && this.s >= BRIDGE) this.ending = 'bridge';
    return this.ending !== null;
  }

  private judge(): void {
    if (this.grip <= 0 && !this.falling) { this.vx = this.x >= 0 ? 4 : -4; this.vy = 3; this.letGo(); }
    if (this.falling) {
      if (this.fallFor > 1.05) this.ending = this.grip <= 0 ? 'grip' : 'fell';
      return;
    }
    if (this.outOfTime()) return;
    if (this.toStation <= 0.6 || (this.toStation < 6 && this.speed < 0.7)) {
      if (this.lit === LAMPS.length) {
        this.score += Math.round((1000 + this.grip * 300 + this.lamps.reduce((sum, flame) => sum + flame, 0) * 100) * this.weather.bonus);
        this.progress = 1;
        this.ending = 'arrived';
      } else {
        this.ending = 'dark';
      }
    }
  }
}
