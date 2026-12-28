/** The four letters of the logo, as sound. */

const state = { hitAt: -1e9, mode: 24, playing: false };

/** What the rings should show now: strength 0 to 1, and how many ripples. */
export function readPulse(now: number) {
  const hit = Math.exp(-(now - state.hitAt) / 650);
  const song = state.playing ? 0.22 + 0.16 * Math.sin(now / 240) * Math.sin(now / 910) : 0;
  return { energy: Math.max(hit, song), mode: state.mode };
}

export function setPlaying(playing: boolean) {
  state.playing = playing;
}

/** Higher notes put more ripples on the ring. */
const MODES = [18, 30, 42, 60];

/** One note per letter. The harmony moves on once all four have sounded. */
const CHORDS = [
  [49, 56, 65, 72],
  [46, 56, 61, 72],
  [42, 58, 61, 68],
  [44, 58, 61, 65],
];

let ctx: AudioContext | null = null;
let out: AudioNode | null = null;
let chord = 0;
let heard = new Set<number>();

function output(ac: AudioContext) {
  if (out) return out;
  const master = ac.createGain();
  master.gain.value = 0.32;
  const delay = ac.createDelay(1);
  delay.delayTime.value = 0.29;
  const feedback = ac.createGain();
  feedback.gain.value = 0.28;
  master.connect(ac.destination);
  master.connect(delay);
  delay.connect(feedback);
  feedback.connect(delay);
  feedback.connect(ac.destination);
  out = master;
  return master;
}

/** Sound one voice. Only ever called from a tap or key press. */
export function playVoice(voice: number) {
  if (heard.size === 4) {
    heard = new Set();
    chord = (chord + 1) % CHORDS.length;
  }
  heard.add(voice);
  state.hitAt = performance.now();
  state.mode = MODES[voice];

  ctx ??= new AudioContext();
  void ctx.resume();
  const t = ctx.currentTime;
  const hz = 440 * 2 ** ((CHORDS[chord][voice] - 69) / 12);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(0.5, t + 0.05);
  env.gain.exponentialRampToValueAtTime(0.3, t + 0.4);
  env.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.Q.value = 1.4;
  filter.frequency.setValueAtTime(hz * 2, t);
  filter.frequency.linearRampToValueAtTime(hz * 5, t + 0.09);
  filter.frequency.exponentialRampToValueAtTime(hz * 2, t + 1.6);

  const vibrato = ctx.createOscillator();
  vibrato.frequency.value = 5.2;
  const depth = ctx.createGain();
  depth.gain.setValueAtTime(0, t + 0.25);
  depth.gain.linearRampToValueAtTime(hz * 0.007, t + 0.8);
  vibrato.connect(depth);

  for (const [type, detune, level] of [["sawtooth", -4, 0.5], ["triangle", 5, 0.8]] as const) {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = hz;
    osc.detune.value = detune;
    const g = ctx.createGain();
    g.gain.value = level;
    depth.connect(osc.frequency);
    osc.connect(g).connect(filter);
    osc.start(t);
    osc.stop(t + 2.5);
  }
  vibrato.start(t);
  vibrato.stop(t + 2.5);
  filter.connect(env).connect(output(ctx));
}
