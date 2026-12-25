const MUTE_KEY = 'doge-ledger-muted-v1';

let ctx = null;
let muted = false;

try {
  muted = localStorage.getItem(MUTE_KEY) === '1';
} catch {
  muted = false;
}

function getContext() {
  if (muted) return null;
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) {
    try {
      ctx = new AudioCtx();
    } catch {
      return null;
    }
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

export function isMuted() {
  return muted;
}

export function setMuted(next) {
  muted = Boolean(next);
  try {
    localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
  } catch {
    // ignore storage errors
  }
  return muted;
}

export function toggleMuted() {
  return setMuted(!muted);
}

export function unlockAudio() {
  getContext();
}

function playTone(freq, duration, type = 'sine', gainPeak = 0.08, delay = 0, endFreq = null) {
  const c = getContext();
  if (!c) return;
  const now = c.currentTime + delay;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== null) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

let noiseSeed = 0x9e3779b9;

function nextNoiseSample() {
  noiseSeed ^= noiseSeed << 13;
  noiseSeed ^= noiseSeed >>> 17;
  noiseSeed ^= noiseSeed << 5;
  return ((noiseSeed >>> 0) / 0x100000000) * 2 - 1;
}

function playNoise(duration, filterFreq, q, gainPeak, delay = 0, sweepTo = null) {
  const c = getContext();
  if (!c) return;
  const now = c.currentTime + delay;
  const sampleCount = Math.max(1, Math.floor(c.sampleRate * duration));
  const buffer = c.createBuffer(1, sampleCount, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i++) {
    data[i] = nextNoiseSample();
  }
  const src = c.createBufferSource();
  src.buffer = buffer;

  const filter = c.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(filterFreq, now);
  if (sweepTo !== null) {
    filter.frequency.exponentialRampToValueAtTime(Math.max(80, sweepTo), now + duration);
  }
  filter.Q.value = q;

  const gain = c.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(c.destination);
  src.start(now);
  src.stop(now + duration + 0.02);
}

export function playSwipe() {
  playNoise(0.14, 700, 1.4, 0.09, 0, 1800);
}

export function playSnap() {
  playTone(220, 0.06, 'triangle', 0.05, 0, 140);
}

export function playCoin() {
  playTone(1320, 0.14, 'sine', 0.06, 0);
  playTone(1980, 0.18, 'sine', 0.05, 0.055);
}

export function playBell() {
  playTone(440, 0.65, 'sine', 0.07, 0);
  playTone(880, 0.45, 'triangle', 0.025, 0);
  playTone(659, 0.55, 'sine', 0.03, 0.01);
}

export function playHorn() {
  playTone(110, 0.55, 'sawtooth', 0.055, 0, 98);
  playTone(165, 0.5, 'sawtooth', 0.03, 0.02, 147);
}

export function playQuill() {
  playNoise(0.09, 2600, 2.2, 0.07, 0, 1400);
  playNoise(0.07, 3100, 2.5, 0.05, 0.08, 1700);
}

export function playWater() {
  playNoise(0.24, 520, 0.8, 0.055, 0, 260);
}

export function playWind() {
  playNoise(0.42, 680, 0.45, 0.035, 0, 180);
}

export function playOmen() {
  playTone(659.25, 0.42, 'sine', 0.035, 0, 523.25);
  playTone(987.77, 0.34, 'triangle', 0.022, 0.12, 783.99);
}

export function playSuccess() {
  playTone(392, 0.18, 'triangle', 0.06, 0);
  playTone(493.88, 0.18, 'triangle', 0.06, 0.09);
  playTone(587.33, 0.28, 'triangle', 0.065, 0.18);
}

export function playFailure() {
  playTone(293.66, 0.2, 'triangle', 0.06, 0);
  playTone(261.63, 0.22, 'triangle', 0.06, 0.11);
  playTone(220, 0.34, 'sawtooth', 0.04, 0.22);
}

export function playEnding(isVictory = true) {
  if (isVictory) {
    playTone(392, 0.22, 'triangle', 0.07, 0);
    playTone(493.88, 0.22, 'triangle', 0.07, 0.14);
    playTone(587.33, 0.24, 'triangle', 0.07, 0.28);
    playTone(783.99, 0.65, 'triangle', 0.08, 0.42);
  } else {
    playTone(220, 0.3, 'sawtooth', 0.05, 0);
    playTone(196, 0.32, 'sawtooth', 0.05, 0.22);
    playTone(164.81, 0.65, 'sawtooth', 0.055, 0.44, 140);
  }
}
