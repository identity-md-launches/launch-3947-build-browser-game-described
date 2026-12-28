// Every sound, made from oscillators and noise: the wind, the engine's beat and the rail joints in
// time with the speed, the fire, an effect for each thing that happens, and a slow piece of music that
// fills out as the lamps are lit: a few notes in the dark, the whole tune when all three burn.
import type { Kit } from '../platform/kit/types';

export type SoundName =
  | 'scoop' | 'fed' | 'swing' | 'nofire' | 'filled' | 'flash' | 'noflash' | 'red' | 'coalfall' | 'singed'
  | 'bitten' | 'robbed' | 'cleared' | 'howl' | 'oldhowl' | 'aboard' | 'oldaboard' | 'crouch' | 'dive' | 'struck'
  | 'oldstruck' | 'oldgone' | 'owldown' | 'packgone' | 'valve' | 'jump' | 'land' | 'mantle' | 'gustwarn' | 'gust'
  | 'beamwarn' | 'dodged' | 'beamhit' | 'flarewarn' | 'flare' | 'burnt' | 'lit' | 'blown' | 'uncoupled'
  | 'whistle' | 'slip' | 'win' | 'lose' | 'step';

export interface SoundState {
  speed: number;
  pressure: number;
  /** 0 to 1: how near the firebox. */
  cab: number;
  /** 0 to 1: how near the burning wagon. */
  fire: number;
  /** 0 to 1: strength of the gust. */
  gust: number;
  /** Lamps alight, 0 to 1. */
  hope: number;
  /** Over the gorge the rails ring hollow. */
  bridge: boolean;
  /** How pressed the player is by the pack, 0 to 1: brings in the drum. */
  danger: number;
  storm: number;
  /** 0 to 1: how hard the brakes are on. */
  brakes: number;
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  /** `side` is where it comes from, -1 on the left to 1 on the right. */
  play(name: SoundName, side?: number): void;
  /** The tone that rises while work is being done. 0 stops it. */
  work(progress: number): void;
}

const ROOT = 110;
const note = (n: number): number => ROOT * Math.pow(2, n / 12);
const CHORDS: number[][] = [[-12, 0, 3, 7], [-16, -4, 3, 8], [-14, -2, 2, 5], [-17, -5, 2, 7]];
const HIGH: number[][] = [[12, 15, 19, 24], [8, 12, 15, 20], [10, 14, 17, 22], [7, 11, 14, 19]];
const REST = -99;
/** The tune, two bars to a chord, a note or a rest to each half second. */
const TUNE: number[][] = [
  [19, REST, REST, 24, REST, 22, 19, REST, 15, REST, REST, REST, 17, REST, 19, REST],
  [20, REST, REST, 24, REST, 20, 17, REST, 15, REST, REST, 12, REST, REST, REST, REST],
  [17, REST, REST, 22, REST, 20, 17, REST, 14, REST, REST, REST, 15, REST, 17, REST],
  [19, REST, REST, 14, REST, REST, 11, REST, 14, REST, REST, REST, REST, REST, REST, REST],
];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const dry = ctx.createGain();
  dry.gain.value = 0.9;
  // A limiter last, so that a blow, a howl and a flare together do not crackle.
  const limit = ctx.createDynamicsCompressor();
  limit.threshold.value = -14;
  limit.knee.value = 10;
  limit.ratio.value = 8;
  limit.attack.value = 0.004;
  limit.release.value = 0.22;
  limit.connect(out);
  dry.connect(limit);
  /** Where the effect now being made goes: straight out, or through a place to one side. */
  let place: AudioNode = dry;

  const length = Math.floor(ctx.sampleRate * 2.2);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3.4);
  }
  const reverb = ctx.createConvolver();
  reverb.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.26;
  reverb.connect(wet).connect(limit);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const grains = noise.getChannelData(0);
  for (let i = 0; i < grains.length; i += 1) grains[i] = Math.random() * 2 - 1;

  /** A band of noise that runs for ever, and the gain that opens it. */
  const bed = (type: BiquadFilterType, frequency: number, q: number, echo: boolean): { filter: BiquadFilterNode; gain: GainNode } => {
    const node = ctx.createBufferSource();
    node.buffer = noise;
    node.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    node.connect(filter).connect(gain).connect(dry);
    if (echo) gain.connect(reverb);
    node.start(0, Math.random());
    return { filter, gain };
  };
  const wind = bed('bandpass', 480, 0.8, true);
  const howl = bed('bandpass', 900, 5, true);
  const rumble = bed('lowpass', 95, 0.7, false);
  const roar = bed('bandpass', 520, 0.5, false);
  const squeal = bed('bandpass', 2350, 22, true);

  const padFilter = ctx.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.value = 340;
  const padGain = ctx.createGain();
  padGain.gain.value = 0;
  padFilter.connect(padGain).connect(dry);
  padGain.connect(reverb);
  const voices = CHORDS[0].map((n) => [-6, 5].map((cents) => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = note(n);
    osc.detune.value = cents;
    osc.connect(padFilter);
    osc.start();
    return osc;
  }));

  const workTone = ctx.createOscillator();
  workTone.type = 'triangle';
  const workGain = ctx.createGain();
  workGain.gain.value = 0;
  workTone.connect(workGain).connect(dry);
  workTone.start();

  const tone = (type: OscillatorType, from: number, to: number, at: number, long: number, peak: number, echo = false, attack = 0.008) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, at);
    if (to !== from) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + long);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(peak, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + long);
    osc.connect(gain).connect(place);
    if (echo) gain.connect(reverb);
    osc.start(at);
    osc.stop(at + long + 0.05);
  };
  const hush = (type: BiquadFilterType, from: number, to: number, at: number, long: number, peak: number, echo = false, attack = 0.01, q = 0.8) => {
    const node = ctx.createBufferSource();
    node.buffer = noise;
    node.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, at);
    if (to !== from) filter.frequency.exponentialRampToValueAtTime(to, at + long);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(peak, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + long);
    node.connect(filter).connect(gain).connect(place);
    if (echo) gain.connect(reverb);
    node.start(at, Math.random());
    node.stop(at + long + 0.05);
  };
  const clang = (at: number, base: number, peak: number, long: number) => {
    for (const [ratio, level] of [[1, 1], [2.76, 0.6], [5.4, 0.35], [8.9, 0.18]]) tone('sine', base * ratio, base * ratio, at, long / Math.sqrt(ratio), peak * level, true, 0.002);
  };
  const whistle = (at: number, long: number) => {
    for (const n of [19, 22, 26, 31]) {
      tone('triangle', note(n) * 0.97, note(n), at, long, 0.05, true, 0.12);
      tone('sawtooth', note(n) * 0.97, note(n) * 1.004, at, long, 0.012, true, 0.12);
    }
    hush('bandpass', 2600, 2400, at, long, 0.07, true, 0.08, 1.5);
  };

  let clock = 0;
  let chord = 0;
  let chuffAt = 0;
  let beat = 0;
  let jointAt = 0;
  let noteAt = 0;
  let step = 0;
  let alarmAt = 0;
  let cheerAt = 0;
  let crackleAt = 0;
  let drumAt = 0;
  let drum = 0;
  /** A voice in the wind: a glide up and a long fall. */
  const howl2 = (at: number, base: number, long: number, peak: number) => {
    for (const [k, level] of [[1, 1], [2.01, 0.35], [3.02, 0.12]]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(base * k * 0.7, at);
      osc.frequency.exponentialRampToValueAtTime(base * k * 1.3, at + long * 0.25);
      osc.frequency.setTargetAtTime(base * k * 0.92, at + long * 0.55, long * 0.2);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(peak * level, at + long * 0.2);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + long);
      osc.connect(gain).connect(reverb);
      gain.connect(place);
      osc.start(at);
      osc.stop(at + long + 0.05);
    }
  };

  return {
    update(dt, s) {
      clock += dt;
      const now = ctx.currentTime;
      const v = Math.min(1, s.speed / 25);
      wind.filter.frequency.setTargetAtTime(420 + Math.sin(clock * 0.23) * 140 + s.gust * 500, now, 0.3);
      wind.gain.gain.setTargetAtTime(0.05 + v * 0.09 + s.gust * 0.24 + s.storm * 0.09, now, 0.25);
      howl.filter.frequency.setTargetAtTime(620 + Math.sin(clock * 0.9) * 120 + s.gust * 420, now, 0.2);
      howl.gain.gain.setTargetAtTime(0.02 + s.gust * 0.26 + s.storm * 0.05, now, 0.25);
      rumble.gain.gain.setTargetAtTime(v * 0.5, now, 0.3);
      roar.gain.gain.setTargetAtTime(Math.max(s.cab * 0.09 * (0.4 + s.pressure), s.fire * 0.24), now, 0.3);
      padFilter.frequency.setTargetAtTime(300 + s.hope * 900, now, 1);
      padGain.gain.setTargetAtTime(0.028 + s.hope * 0.016, now, 1.2);
      squeal.filter.frequency.setTargetAtTime(2100 + Math.sin(clock * 7) * 160 + s.speed * 40, now, 0.1);
      squeal.gain.gain.setTargetAtTime(s.brakes * 0.5, now, 0.35);
      // After a pause the clock has run on: begin again from now.
      if (chuffAt < now - 0.5) chuffAt = now;
      if (jointAt < now - 0.5) jointAt = now;
      if (noteAt < now - 1) noteAt = now;
      if (crackleAt < now - 0.5) crackleAt = now;
      if (s.speed > 0.6) {
        while (chuffAt < now + 0.12) {
          // Four beats to a turn of the wheels, the first the loudest.
          const loud = beat % 4 === 0 ? 1 : 0.62;
          hush('bandpass', 560, 210, chuffAt, 0.15, (0.05 + 0.13 * s.pressure) * loud * (0.5 + 0.5 * s.cab), false, 0.012, 0.9);
          beat += 1;
          chuffAt += Math.max(0.085, 2.9 / s.speed);
        }
        while (jointAt < now + 0.12) {
          const ring = s.bridge ? 150 : 92;
          for (const late of [0, 0.075, 0.21, 0.285]) tone('sine', ring, 48, jointAt + late, 0.07, 0.11 * Math.min(1, v * 1.6), s.bridge, 0.003);
          jointAt += 13 / s.speed;
        }
      } else {
        chuffAt = now + 0.1;
        jointAt = now + 0.1;
      }
      while (noteAt < now + 0.15) {
        const at = step % 16;
        if (at === 0) {
          chord = (step / 16) % CHORDS.length;
          voices.forEach((pair, i) => pair.forEach((osc) => osc.frequency.setTargetAtTime(note(CHORDS[chord][i]), noteAt, 0.9)));
        }
        // In the dark only the first note of each bar is left of the tune. The pack drives it away altogether.
        const calm = 1 - Math.min(1, s.danger * 1.3);
        const heard = s.hope > 0.9 || (s.hope > 0.5 && at % 8 < 6) || (s.hope > 0.2 && at % 8 === 0) || at === 0;
        const n = TUNE[chord][at];
        if (n !== REST && heard && calm > 0.1) {
          tone('triangle', note(n), note(n), noteAt, 2.1, 0.052 * calm, true, 0.03);
          tone('sine', note(n + 12), note(n + 12), noteAt, 0.9, 0.014 * calm, true, 0.004);
        } else if (Math.random() < 0.08 + s.hope * 0.2) {
          const soft = note(HIGH[chord][Math.floor(Math.random() * 4)]);
          tone('sine', soft, soft, noteAt, 1.7, 0.022, true, 0.02);
        }
        if (at % 4 === 0 && s.hope > 0.5) { const low = note(CHORDS[chord][at % 8 === 0 ? 0 : 1] - (at % 8 === 0 ? 0 : 12)); tone('sine', low, low, noteAt, 1.6, 0.1 * s.hope, false, 0.04); }
        step += 1;
        noteAt += 0.5;
      }
      // The gauge rings while the pressure is failing.
      if (alarmAt < now) {
        alarmAt = now + 0.55 + s.pressure * 3;
        if (s.pressure < 0.24 && s.speed > 1) { tone('sine', 1180, 1180, now, 0.5, 0.05, true, 0.002); tone('sine', 1770, 1770, now, 0.25, 0.02, true, 0.002); }
      }
      // Voices on the platform, while they last.
      if (cheerAt > now && Math.random() < dt * 16) hush('bandpass', 520 + Math.random() * 900, 480 + Math.random() * 700, now, 0.35 + Math.random() * 0.5, 0.1, true, 0.09, 7);
      // The drum of a chase: comes in with the pack and quickens as it closes.
      if (drumAt < now - 0.5) drumAt = now;
      while (drumAt < now + 0.12) {
        if (s.danger > 0.05) {
          const strong = drum % 8 === 0 || drum % 8 === 3 || drum % 8 === 6;
          if (strong) { tone('sine', 104, 46, drumAt, 0.26, 0.3 * s.danger); hush('lowpass', 420, 120, drumAt, 0.1, 0.16 * s.danger); }
          else if (s.danger > 0.5) hush('highpass', 5200, 4200, drumAt, 0.05, 0.03 * s.danger, false, 0.002);
          if (drum % 16 === 0) { const n = note(CHORDS[chord][1] - 12); tone('sawtooth', n, n, drumAt, 1.5, 0.035 * s.danger, true, 0.05); }
        }
        drum += 1;
        drumAt += 0.23 - s.danger * 0.03;
      }
      while (crackleAt < now + 0.1) {
        const near = Math.max(s.cab * 0.6, s.fire);
        if (near > 0.05) hush('highpass', 1800 + Math.random() * 2600, 1800, crackleAt, 0.04, near * (0.05 + Math.random() * 0.12), false, 0.002);
        crackleAt += 0.05 + Math.random() * 0.2;
      }
    },
    work(progress) {
      const now = ctx.currentTime;
      workGain.gain.setTargetAtTime(progress > 0 ? 0.05 : 0, now, 0.04);
      workTone.frequency.setTargetAtTime(note(12) * (1 + progress), now, 0.05);
    },
    play(name, side = 0) {
      const now = ctx.currentTime + 0.004;
      if (Math.abs(side) > 0.05) {
        const pan = ctx.createStereoPanner();
        pan.pan.value = Math.max(-0.85, Math.min(0.85, side));
        pan.connect(dry);
        place = pan;
      } else place = dry;
      switch (name) {
        case 'scoop': hush('bandpass', 1400, 3200, now, 0.2, 0.16, false, 0.03, 1.2); break;
        case 'fed':
          hush('lowpass', 1100, 240, now, 0.5, 0.42, false, 0.02);
          tone('sine', 86, 44, now, 0.3, 0.32);
          clang(now, 420, 0.03, 0.25);
          break;
        case 'nofire': case 'noflash': tone('triangle', 150, 120, now, 0.12, 0.1); hush('highpass', 3000, 1800, now, 0.1, 0.06); break;
        case 'swing': hush('bandpass', 500, 2100, now, 0.2, 0.26, false, 0.07, 1.4); break;
        case 'filled': [0, 7, 12].forEach((n, i) => tone('triangle', note(n + 12), note(n + 12), now + i * 0.06, 0.8, 0.07, true)); break;
        case 'flash':
          hush('bandpass', 420, 2600, now, 0.55, 0.5, true, 0.02, 0.6);
          tone('sine', 160, 52, now, 0.4, 0.34);
          [12, 19, 24].forEach((n) => tone('triangle', note(n), note(n), now, 0.9, 0.06, true));
          break;
        case 'red': hush('highpass', 2200, 4600, now, 0.9, 0.12, true, 0.1); tone('sawtooth', 220, 330, now, 0.5, 0.05, true, 0.1); break;
        case 'coalfall': tone('sine', 1300, 320, now, 0.85, 0.035, true, 0.05); tone('sine', 140, 60, now + 0.88, 0.14, 0.12); break;
        case 'singed': hush('highpass', 1800, 4200, now, 0.35, 0.18); tone('sine', 140, 70, now, 0.16, 0.18); break;
        case 'bitten':
          tone('sine', 150, 42, now, 0.34, 0.5);
          hush('bandpass', 1500, 300, now, 0.3, 0.4, true, 0.006);
          tone('sawtooth', 120, 64, now, 0.35, 0.16);
          break;
        case 'robbed': hush('bandpass', 1800, 420, now, 0.4, 0.34, true); [12, 8, 3].forEach((n, i) => tone('triangle', note(n), note(n - 0.3), now + i * 0.09, 0.5, 0.08, true)); break;
        case 'cleared': hush('bandpass', 900, 2600, now, 0.22, 0.2, false, 0.04); tone('triangle', note(19), note(24), now, 0.25, 0.06, true); break;
        case 'howl': howl2(now, 330, 2.1, 0.13); howl2(now + 0.8, 392, 1.9, 0.08); break;
        case 'oldhowl': howl2(now, 165, 3.2, 0.24); howl2(now + 0.5, 196, 3, 0.14); howl2(now + 1.3, 131, 2.8, 0.16); break;
        case 'aboard': tone('sine', 110, 50, now, 0.18, 0.28); hush('lowpass', 700, 180, now, 0.16, 0.24, true); break;
        case 'oldaboard': tone('sine', 82, 28, now, 0.8, 0.7); hush('lowpass', 900, 90, now, 0.6, 0.6, true); clang(now, 120, 0.12, 1.2); break;
        case 'crouch': tone('sawtooth', 74, 108, now, 0.42, 0.17, false, 0.1); hush('bandpass', 260, 620, now, 0.42, 0.2, false, 0.12, 3); break;
        case 'dive': tone('triangle', 1250, 620, now, 0.5, 0.11, true, 0.03); tone('triangle', 1480, 700, now + 0.16, 0.6, 0.1, true, 0.03); break;
        case 'struck': clang(now, 360, 0.16, 0.5); hush('highpass', 2400, 5200, now, 0.4, 0.34, true, 0.002); tone('sine', 170, 46, now, 0.22, 0.5); break;
        case 'oldstruck': clang(now, 230, 0.2, 0.9); hush('bandpass', 1700, 420, now, 0.3, 0.44, true, 0.002); tone('sine', 120, 34, now, 0.4, 0.6); break;
        case 'oldgone':
          howl2(now, 150, 2.6, 0.2);
          hush('highpass', 1800, 6200, now, 1.6, 0.42, true, 0.004);
          tone('sine', 100, 26, now, 1.1, 0.75);
          [0, 7, 12, 16, 19, 24].forEach((n, i) => tone('triangle', note(n), note(n), now + 0.5 + i * 0.12, 2.2, 0.11, true));
          break;
        case 'owldown': hush('highpass', 3200, 6000, now, 0.3, 0.26, true, 0.002); [12, 16, 19].forEach((n, i) => tone('triangle', note(n), note(n), now + 0.04 + i * 0.05, 0.6, 0.08, true)); break;
        case 'packgone': howl2(now, 300, 2.4, 0.06); howl2(now + 0.6, 262, 2.4, 0.05); break;
        case 'valve': hush('highpass', 2600, 5200, now, 1.5, 0.14, true, 0.05); break;
        case 'step': hush('lowpass', 480 + Math.random() * 200, 160, now, 0.07, 0.13, false, 0.004); break;
        case 'jump': hush('bandpass', 420, 1100, now, 0.16, 0.13, false, 0.02); break;
        case 'land':
          tone('sine', 120, 52, now, 0.14, 0.3);
          hush('lowpass', 520, 140, now, 0.12, 0.26);
          break;
        case 'mantle':
          hush('bandpass', 700, 300, now, 0.22, 0.2);
          tone('triangle', 190, 90, now, 0.16, 0.14);
          break;
        case 'gustwarn': hush('bandpass', 380, 1300, now, 1.5, 0.16, true, 1.1, 4); break;
        case 'gust': hush('bandpass', 1300, 420, now, 1.3, 0.3, true, 0.08, 1.2); break;
        case 'beamwarn': for (const at of [0, 0.17, 0.34]) clang(now + at, 880, 0.07, 0.3); break;
        case 'dodged': hush('bandpass', 2200, 380, now, 0.32, 0.28, true, 0.03); break;
        case 'beamhit':
          tone('sine', 130, 38, now, 0.45, 0.6);
          hush('lowpass', 900, 130, now, 0.4, 0.6, true);
          clang(now, 210, 0.09, 0.6);
          break;
        case 'flarewarn': hush('lowpass', 160, 900, now, 1.1, 0.3, false, 0.9); break;
        case 'flare':
          hush('bandpass', 900, 300, now, 1.3, 0.55, true, 0.05, 0.5);
          tone('sine', 70, 40, now, 0.9, 0.35);
          break;
        case 'burnt':
          hush('highpass', 1600, 4200, now, 0.5, 0.22);
          tone('sawtooth', 180, 70, now, 0.3, 0.14);
          break;
        case 'lit':
          hush('lowpass', 900, 200, now, 0.6, 0.3, true, 0.03);
          [0, 4, 7, 12].forEach((n, i) => tone('triangle', note(n + 12), note(n + 12), now + 0.05 + i * 0.09, 1.7, 0.09, true));
          break;
        case 'blown':
          hush('bandpass', 1500, 300, now, 0.5, 0.24, true);
          [10, 7, 3].forEach((n, i) => tone('triangle', note(n + 12), note(n + 11.8), now + i * 0.13, 0.7, 0.08, true));
          break;
        case 'uncoupled':
          clang(now, 160, 0.26, 1.6);
          tone('sine', 90, 34, now, 0.7, 0.6);
          hush('highpass', 2400, 5200, now + 0.1, 1.4, 0.18, true, 0.04);
          [0, 7, 12, 16].forEach((n, i) => tone('triangle', note(n), note(n), now + 0.35 + i * 0.12, 2, 0.1, true));
          break;
        case 'whistle':
          whistle(now, 0.55);
          whistle(now + 0.75, 1.3);
          break;
        case 'slip':
          hush('bandpass', 900, 2600, now, 0.9, 0.3, true, 0.3);
          tone('sine', 420, 90, now, 0.9, 0.12, true);
          break;
        case 'win':
          whistle(now, 1);
          cheerAt = now + 7;
          for (const at of [0.2, 0.75, 1.3]) clang(now + at, 740, 0.1, 1.1);
          [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => tone('triangle', note(n), note(n), now + 0.4 + i * 0.16, 2.6, 0.12, true));
          break;
        case 'lose': [7, 3, 0, -5].forEach((n, i) => tone('triangle', note(n), note(n - 0.4), now + i * 0.32, 1.7, 0.15, true, 0.03)); break;
      }
      place = dry;
    },
  };
}
