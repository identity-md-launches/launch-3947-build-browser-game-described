// The shape of the train and of the line, in numbers only. The rules (sim.ts), the models
// (train.ts, terrain.ts) and the overlay all read it, so what is drawn is what is stood on.
//
// The train stands still in the scene and the country runs past it. z grows towards the tail:
// the engine is at negative z, the burning wagon at the far end. A place on the line is a
// distance in metres; when the train has run s metres, that place is at z = s - distance.

export type CarKind = 'mail' | 'dining' | 'timber' | 'sleeper' | 'tank' | 'guard' | 'burning';

export interface Car { kind: CarKind; z0: number; z1: number; half: number; top: number }
export interface Block { x0: number; x1: number; z0: number; z1: number; top: number }
export interface LampSpot { x: number; y: number; z: number; car: number }

export const CAB_FLOOR = 1.55;
export const CAB_FRONT = 1.62;
export const CAB_BACK = 3.3;
export const TENDER_END = 9.6;
export const COAL_TOP = 3.0;
export const ROOF = 3.9;
export const CAR_LENGTH = 13;
export const CAR_GAP = 1.3;
export const FIRST_CAR = 10.8;

const KINDS: CarKind[] = ['mail', 'dining', 'timber', 'sleeper', 'tank', 'guard', 'burning'];
const HALF: Record<CarKind, number> = { mail: 1.55, dining: 1.55, timber: 1.3, sleeper: 1.55, tank: 0.98, guard: 1.55, burning: 1.5 };
const TOP: Record<CarKind, number> = { mail: ROOF, dining: ROOF, timber: 2.75, sleeper: ROOF, tank: 3.55, guard: ROOF, burning: ROOF };

export const CARS: Car[] = KINDS.map((kind, i) => {
  const z0 = FIRST_CAR + i * (CAR_LENGTH + CAR_GAP);
  return { kind, z0, z1: z0 + CAR_LENGTH, half: HALF[kind], top: TOP[kind] };
});
export const GUARD = CARS[5];
export const WAGON = CARS[6];
export const TRAIN_END = WAGON.z1;

/** What stands on the roofs and can be stood on or run into. */
export const BLOCKS: Block[] = [
  // Mail van: two square vents, one to each side.
  { x0: -1.15, x1: -0.35, z0: CARS[0].z0 + 4, z1: CARS[0].z0 + 4.8, top: ROOF + 0.55 },
  { x0: 0.35, x1: 1.15, z0: CARS[0].z0 + 8.4, z1: CARS[0].z0 + 9.2, top: ROOF + 0.55 },
  // Dining car: a raised lantern roof down the middle.
  { x0: -0.7, x1: 0.7, z0: CARS[1].z0 + 1.6, z1: CARS[1].z1 - 1.6, top: ROOF + 0.34 },
  // Sleeping car: a water tank across the middle that has to be jumped or passed on the narrow side.
  { x0: -1.5, x1: 0.55, z0: CARS[3].z0 + 7.6, z1: CARS[3].z0 + 8.7, top: ROOF + 0.72 },
  // Guard's van: the lookout.
  { x0: -0.85, x1: 0.85, z0: GUARD.z0 + 5.2, z1: GUARD.z0 + 7.4, top: ROOF + 0.85 },
];

export const LAMPS: LampSpot[] = [
  { x: 1.12, y: ROOF - 0.05, z: CARS[1].z0 + 0.8, car: 1 },
  { x: -1.12, y: ROOF - 0.05, z: CARS[3].z0 + 3.2, car: 3 },
  { x: 1.12, y: ROOF - 0.05, z: GUARD.z0 + 2.4, car: 5 },
];
export const LEVER = { x: -0.55, y: ROOF, z: GUARD.z1 - 0.35 };

/** Height of what is underfoot at a place on the train, or null where there is nothing. */
export function footing(x: number, z: number, wagonOn: boolean): number | null {
  if (z < TENDER_END) {
    if (Math.abs(x) > 1.45) return null;
    if (z < CAB_BACK) return CAB_FLOOR;
    const t = Math.min(1, Math.max(0, (z - CAB_BACK - 0.3) / 2.6));
    return CAB_FLOOR + t * t * (3 - 2 * t) * (COAL_TOP - CAB_FLOOR);
  }
  const index = Math.floor((z - FIRST_CAR) / (CAR_LENGTH + CAR_GAP));
  if (index < 0 || index >= CARS.length) return null;
  const car = CARS[index];
  if (z < car.z0 || z > car.z1 || Math.abs(x) > car.half) return null;
  if (car.kind === 'burning' && !wagonOn) return null;
  let top = car.top - (car.kind === 'timber' ? 0 : 0.14 * (x / car.half) * (x / car.half));
  for (const b of BLOCKS) if (x >= b.x0 && x <= b.x1 && z >= b.z0 && z <= b.z1) top = Math.max(top, b.top);
  return top;
}

// ---- the line --------------------------------------------------------------
export const BRIDGE = 2700;
export const BRIDGE_LENGTH = 190;
export const STATION = 6400;
/** The underside of every low beam over the line. */
export const BEAM = 5.3;

export type BeamKind = 'gantry' | 'shed' | 'portal';
export interface Beam { at: number; kind: BeamKind }

/** The low beams over the line for one run: single gantries, snow sheds of several frames, and the bridge's own. */
export function layBeams(rand: () => number, close: number): Beam[] {
  const beams: Beam[] = [];
  let at = 620;
  while (at < STATION - 420) {
    const nearBridge = at > BRIDGE - 130 && at < BRIDGE + BRIDGE_LENGTH + 90;
    if (!nearBridge) {
      if (at > 1500 && rand() < 0.3) {
        for (let i = 0; i < 5; i += 1) beams.push({ at: at + i * 9, kind: 'shed' });
        at += 45;
      } else {
        beams.push({ at, kind: 'gantry' });
      }
    }
    const pressing = Math.min(1, at / STATION);
    at += (225 - pressing * 90 + rand() * 90) * close;
  }
  for (let i = 0; i < 4; i += 1) beams.push({ at: BRIDGE + 20 + i * 50, kind: 'portal' });
  return beams.sort((a, b) => a.at - b.at);
}
