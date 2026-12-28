// Smoke, sparks, steam and flame: what the engine, the fires and the wheels throw into the air.
import { GUARD, WAGON } from './layout';
import type { Particles } from './particles';
import type { Sim } from './sim';

const spread = (amount: number): number => (Math.random() - 0.5) * amount;

export class Effects {
  constructor(private readonly glow: Particles, private readonly smoke: Particles, /** Share of the smoke and flame to make, 0 to 1. */ public plenty: number) {}

  /** The steady output of the train for one frame. `adrift` is how far the cut wagon has fallen behind. */
  run(dt: number, sim: Sim, adrift: number, braking: boolean): void {
    const { glow, smoke, plenty } = this;
    const speed = sim.speed;
    const heat = 0.3 + sim.pressure * 0.7;
    const blow = sim.gust * sim.gustSide;
    const often = (rate: number): boolean => Math.random() < dt * rate;

    // Funnel: smoke lit from below, and sparks.
    if (often(46 * plenty)) smoke.emit({ x: spread(0.4), y: 5.3, z: -8.9, vx: spread(0.8) + blow * 4, vy: 7.5 + Math.random() * 3 + heat * 2, vz: speed * 0.35 + Math.random() * 3, life: 2.4 + Math.random() * 1.2, size: 1, grow: 2.6, r: 0.16 + heat * 0.1, g: 0.13 + heat * 0.05, b: 0.15, alpha: 0.42 });
    if (often(40 * heat)) glow.emit({ x: spread(0.5), y: 5.3, z: -8.9, vx: spread(2.4) + blow * 5, vy: 5 + Math.random() * 6, vz: speed * 0.45 + Math.random() * 7, life: 1.6 + Math.random() * 1.8, size: 0.07 + Math.random() * 0.07, r: 2.6, g: 0.9 + Math.random() * 0.5, b: 0.2, lift: -2.2, drag: 0.15 });
    // Steam from the cylinders, and snow thrown up by the plough and the wheels.
    if (speed > 1 && often(16 * plenty)) smoke.emit({ x: (Math.random() < 0.5 ? -1 : 1) * 1.5, y: 0.8, z: -8.6, vx: spread(3), vy: 1 + Math.random(), vz: speed * 0.5, life: 1.1, size: 0.5, grow: 2, r: 0.6, g: 0.66, b: 0.78, alpha: 0.3 });
    if (speed > 3 && often(34 * plenty)) {
      const side = Math.random() < 0.5 ? -1 : 1;
      const back = Math.random() < 0.4 ? -10.5 : Math.random() * 92;
      smoke.emit({ x: side * 1.7, y: 0.25, z: back, vx: side * (2 + Math.random() * 3), vy: 1 + Math.random() * 1.6, vz: speed * 0.6, life: 1.2, size: 0.5, grow: 1.5, r: 0.6, g: 0.68, b: 0.85, alpha: 0.22, lift: -1.5 });
    }
    // The stove pipe on the guard's van, and embers out of the fire door.
    if (often(6)) smoke.emit({ x: 0.4, y: 5, z: GUARD.z0 + 6.3, vx: 0, vy: 1.6, vz: speed * 0.4, life: 1.6, size: 0.3, grow: 1, r: 0.3, g: 0.32, b: 0.38, alpha: 0.3 });
    if (often(9 * heat)) glow.emit({ x: spread(0.4), y: 1.95, z: 1.25, vx: spread(1), vy: 0.6 + Math.random(), vz: 1 + Math.random() * 1.6, life: 0.8, size: 0.05, r: 2.6, g: 1, b: 0.25, lift: 0.6 });

    if (adrift < 300) this.wagon(dt, sim, adrift, speed, blow);
    // Sparks from the brakes on the way into the station.
    if (braking && speed > 2 && often(120 * plenty)) glow.emit({ x: Math.random() < 0.5 ? -0.8 : 0.8, y: 0.3, z: Math.random() * 90, vx: spread(3), vy: 1 + Math.random() * 2, vz: 3 + Math.random() * 4, life: 0.5, size: 0.07, r: 2.6, g: 1.5, b: 0.5, lift: -7 });
  }

  private wagon(dt: number, sim: Sim, adrift: number, speed: number, blow: number): void {
    const { glow, smoke, plenty } = this;
    const many = (rate: number, make: () => void): void => {
      for (let n = rate * dt + Math.random(); n >= 1; n -= 1) make();
    };
    many((230 + (sim.flare > 0 ? 150 : 0)) * plenty, () => glow.emit({
      x: spread(2.5), y: 2.6 + Math.random() * 1.5, z: WAGON.z0 + 0.3 + Math.random() * 12.4 + adrift,
      vx: spread(0.9) + blow * 3, vy: 3 + Math.random() * 3.2, vz: 2.5 + Math.random() * 4,
      life: 0.5 + Math.random() * 0.55, size: 0.65 + Math.random() * 0.75, grow: -0.6, r: 0.85, g: 0.2 + Math.random() * 0.12, b: 0.03,
    }));
    many(34 * plenty, () => glow.emit({ x: spread(2.4), y: 4, z: WAGON.z0 + Math.random() * 12 + adrift, vx: spread(4), vy: 4 + Math.random() * 6, vz: 6 + Math.random() * 9, life: 1.8, size: 0.1, r: 2.6, g: 1, b: 0.2, lift: -2 }));
    many(20 * plenty, () => smoke.emit({ x: spread(2), y: 5.4, z: WAGON.z0 + 2 + Math.random() * 10 + adrift, vx: spread(1), vy: 5 + Math.random() * 2, vz: speed * 0.45, life: 2.6, size: 1.4, grow: 2.4, r: 0.2, g: 0.09, b: 0.06, alpha: 0.4 }));
    // The flare that sweeps the end of the guard's van.
    if (sim.flare > 0) many(260 * plenty, () => glow.emit({ x: spread(2.6), y: 4.9 + Math.random() * 0.9, z: WAGON.z0 + 0.4, vx: spread(2), vy: 0.4 + Math.random(), vz: -7 - Math.random() * 5, life: 0.42, size: 0.9, r: 1.3, g: 0.45, b: 0.08, drag: 1 }));
  }

  lampLit(x: number, y: number, z: number): void { this.glow.burst(x, y + 0.9, z, 46, 4, 1.1, 0.13, 2.4, 1.3, 0.4, -2); }

  lampOut(x: number, y: number, z: number): void { this.smoke.burst(x, y + 1, z, 8, 1, 1.2, 0.5, 0.5, 0.55, 0.65, 0.6, 0.35); }

  /** Coal on the fire: a breath of sparks at the door and another at the funnel. */
  stoke(): void {
    this.glow.burst(0, 2.15, 1.5, 22, 3.2, 0.8, 0.09, 2.6, 1.1, 0.25, 1.5);
    for (let i = 0; i < 14; i += 1) this.glow.emit({ x: 0, y: 5.2, z: -8.9, vx: spread(2), vy: 6 + Math.random() * 5, vz: 6 + Math.random() * 8, life: 1.4 + Math.random(), size: 0.13, r: 2.6, g: 1, b: 0.2, lift: -4 });
  }

  valve(): void {
    for (let i = 0; i < 18; i += 1) this.smoke.emit({ x: 0.25, y: 4.1, z: -2.4, vx: spread(1.5), vy: 6 + Math.random() * 3, vz: 3 + Math.random() * 6, life: 1.2, size: 0.5, grow: 2.4, r: 0.75, g: 0.8, b: 0.9, alpha: 0.4 });
  }

  landing(x: number, y: number, z: number): void { this.smoke.burst(x, y + 0.05, z, 9, 1.8, 0.5, 0.28, 0.75, 0.82, 0.95, 0, 0.45); }

  /** A footfall in the snow on a roof. */
  footfall(x: number, y: number, z: number): void {
    for (let i = 0; i < 3; i += 1) this.smoke.emit({ x: x + spread(0.25), y: y + 0.06, z: z + spread(0.25), vx: spread(1), vy: 0.5 + Math.random() * 0.5, vz: 1.8 + Math.random(), life: 0.4, size: 0.16, grow: 0.5, r: 0.7, g: 0.78, b: 0.92, alpha: 0.4 });
  }

  /** Breath in the cold. */
  breath(x: number, y: number, z: number, toX: number, toZ: number): void {
    for (let i = 0; i < 4; i += 1) this.smoke.emit({ x: x + toX * 0.22, y: y + spread(0.05), z: z + toZ * 0.22, vx: toX * 0.6 + spread(0.2), vy: 0.15 + Math.random() * 0.2, vz: toZ * 0.6 + 1.1 + Math.random() * 0.4, life: 0.7 + Math.random() * 0.4, size: 0.09, grow: 0.42, r: 0.66, g: 0.74, b: 0.88, alpha: 0.28 });
  }

  struck(x: number, y: number, z: number): void { this.glow.burst(x, y + 1.6, z, 12, 4, 0.4, 0.1, 1.6, 1.2, 0.8); }

  /** A thing of frost broken: splinters of ice, and the snow it was made of. */
  shattered(x: number, y: number, z: number, big: boolean): void {
    this.glow.burst(x, y + 0.6, z, big ? 90 : 34, big ? 9 : 6, 0.8, 0.1, 0.7, 1.5, 2.4, -9);
    this.smoke.burst(x, y + 0.6, z, big ? 26 : 10, big ? 5 : 3, 0.8, big ? 0.8 : 0.5, 0.7, 0.82, 1, 0, 0.55);
  }

  /** The lantern thrown open. */
  flashed(x: number, y: number, z: number): void {
    for (let i = 0; i < 54; i += 1) {
      const a = (i / 54) * Math.PI * 2;
      const v = 9 + Math.random() * 6;
      this.glow.emit({ x, y: y + 1.5, z, vx: Math.cos(a) * v, vy: spread(3), vz: Math.sin(a) * v, life: 0.5 + Math.random() * 0.4, size: 0.14, r: 2.6, g: 1.4, b: 0.4, drag: 2.2, lift: -2 });
    }
  }

  /** Sparks drawn from the firebox, or from the burning wagon, into the lantern. */
  drawn(fromX: number, fromY: number, fromZ: number, x: number, y: number, z: number): void {
    const t = 0.35 + Math.random() * 0.15;
    this.glow.emit({ x: fromX + spread(0.5), y: fromY + spread(0.4), z: fromZ, vx: (x - fromX) / t, vy: (y - fromY) / t, vz: (z - fromZ) / t, life: t, size: 0.11, r: 2.6, g: 1.2, b: 0.3 });
  }

  /** Everyone is home: the lamps throw up sparks. */
  welcome(x: number, y: number, z: number): void { this.glow.burst(x, y + 2.4 + Math.random() * 3, z, 40, 6, 1.6, 0.14, 2.4, 1.2 + Math.random(), 0.4, -3); }

  scorched(x: number, y: number, z: number): void { this.glow.burst(x, y + 0.9, z, 26, 4, 0.7, 0.16, 2.6, 0.9, 0.2, 2); }

  cutLoose(): void {
    this.glow.burst(0, 1.4, WAGON.z0 - 0.6, 60, 6, 1, 0.12, 2.6, 1.6, 0.6, -5);
    this.smoke.burst(0, 1.4, WAGON.z0 - 0.6, 16, 3, 1.4, 0.8, 0.7, 0.75, 0.85, 1, 0.4);
  }
}
