// Every sound, made from oscillators and noise: the wind, the engine's beat and the rail joints in
// time with the speed, the fire, a slow low chord, and an effect for each thing that happens.
import type { Kit } from '../platform/kit/types';

export type SoundName = 'scoop' | 'fed' | 'noshovel' | 'valve' | 'jump' | 'land' | 'mantle' | 'gustwarn' | 'gust' | 'beamwarn' | 'dodged' | 'beamhit' | 'flarewarn' | 'flare' | 'burnt' | 'lit' | 'blown' | 'uncoupled' | 'whistle' | 'slip' | 'win' | 'lose' | 'step';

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
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  play(name: SoundName): void;
  /** The tone that rises while work is being done. 0 stops it. */
  work(progress: number): void;
}

const ROOT = 110;
const note = (n: number): number => ROOT * Math.pow(2, n / 12);
const CHORDS: number[][] = [[-12, 0, 3, 7], [-16, -4, 3, 8], [-14, -2, 2, 5], [-17, -5, 2, 7]];
const HIGH: number[][] = [[12, 15, 19, 24], [8, 12, 15, 20], [10, 14, 17, 22], [7, 11, 14, 19]];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const dry = ctx.createGain();
  dry.gain.value = 0.9;
  dry.connect(out);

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
  reverb.connect(wet).connect(out);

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
    osc.connect(gain).connect(dry);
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
    node.connect(filter).connect(gain).connect(dry);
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
  let chordAt = 0;
  let chuffAt = 0;
  let beat = 0;
  let jointAt = 0;
  let pluckAt = 0;
  let crackleAt = 0;

  return {
    update(dt, s) {
      clock += dt;
      const now = ctx.currentTime;
      const v = Math.min(1, s.speed / 25);
      wind.filter.frequency.setTargetAtTime(420 + Math.sin(clock * 0.23) * 140 + s.gust * 500, now, 0.3);
      wind.gain.gain.setTargetAtTime(0.05 + v * 0.09 + s.gust * 0.24, now, 0.25);
      howl.filter.frequency.setTargetAtTime(620 + Math.sin(clock * 0.9) * 120 + s.gust * 420, now, 0.2);
      howl.gain.gain.setTargetAtTime(0.02 + s.gust * 0.26, now, 0.25);
      rumble.gain.gain.setTargetAtTime(v * 0.5, now, 0.3);
      roar.gain.gain.setTargetAtTime(Math.max(s.cab * 0.09 * (0.4 + s.pressure), s.fire * 0.24), now, 0.3);
      padFilter.frequency.setTargetAtTime(300 + s.hope * 900, now, 1);
      padGain.gain.setTargetAtTime(0.028 + s.hope * 0.016, now, 1.2);
      if (now >= chordAt) {
        chordAt = now + 8;
        chord = (chord + 1) % CHORDS.length;
        voices.forEach((pair, i) => pair.forEach((osc) => osc.frequency.setTargetAtTime(note(CHORDS[chord][i]), now, 1.2)));
      }
      // After a pause the clock has run on: begin again from now.
      if (chuffAt < now - 0.5) chuffAt = now;
      if (jointAt < now - 0.5) jointAt = now;
      if (pluckAt < now - 1) pluckAt = now;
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
      while (pluckAt < now + 0.15) {
        if (Math.random() < 0.1 + s.hope * 0.55) {
          const n = note(HIGH[chord][Math.floor(Math.random() * 4)]);
          tone('triangle', n, n, pluckAt, 1.7, 0.03, true);
        }
        pluckAt += 0.5;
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
    play(name) {
      const now = ctx.currentTime + 0.004;
      switch (name) {
        case 'scoop': hush('bandpass', 1400, 3200, now, 0.2, 0.16, false, 0.03, 1.2); break;
        case 'fed':
          hush('lowpass', 1100, 240, now, 0.5, 0.42, false, 0.02);
          tone('sine', 86, 44, now, 0.3, 0.32);
          clang(now, 420, 0.03, 0.25);
          break;
        case 'noshovel': tone('triangle', 150, 120, now, 0.12, 0.08); break;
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
          [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => tone('triangle', note(n), note(n), now + 0.4 + i * 0.16, 2.6, 0.12, true));
          break;
        case 'lose': [7, 3, 0, -5].forEach((n, i) => tone('triangle', note(n), note(n - 0.4), now + i * 0.32, 1.7, 0.15, true, 0.03)); break;
      }
    },
  };
}
