/**
 * Procedural Web Audio UI sound synthesizer
 * Lightweight zero-dependency ES module inspired by Cuelume's tactile click/bubble recipes.
 */

let ctx = null;
let enabled = true;
let lastHoverAt = 0;
let lastFocusAt = 0;
let focusNoiseBuf = null;
let unlockBound = false;

try {
  const saved = localStorage.getItem('arrazy-sound');
  if (saved === 'off') enabled = false;
} catch (_) {}

const UNLOCK_EVENTS = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'];

function removeUnlockListeners() {
  if (!unlockBound || typeof window === 'undefined') return;
  unlockBound = false;
  UNLOCK_EVENTS.forEach((evt) => {
    window.removeEventListener(evt, unlockAudio, true);
  });
}

function bindUnlockListeners() {
  if (unlockBound || typeof window === 'undefined') return;
  unlockBound = true;
  UNLOCK_EVENTS.forEach((evt) => {
    window.addEventListener(evt, unlockAudio, { capture: true, passive: true });
  });
}

function ensureCtx() {
  if (!enabled) return null;
  if (!ctx && typeof window !== 'undefined') {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      ctx = new AudioCtx();
      ctx.addEventListener('statechange', () => {
        if (ctx && ctx.state === 'running') {
          removeUnlockListeners();
        }
      });
    } catch (_) {
      return null;
    }
  }
  return ctx;
}

function wakeSilentBuffer(audio) {
  try {
    const silent = audio.createBuffer(1, 1, 22050);
    const src = audio.createBufferSource();
    src.buffer = silent;
    src.connect(audio.destination);
    src.start(0);
  } catch (_) {}
}

/** Unlock Web Audio reliably on first valid user gesture (desktop + iOS Safari) */
function unlockAudio() {
  if (!enabled) return;
  const audio = ensureCtx();
  if (!audio) return;

  if (audio.state === 'running') {
    removeUnlockListeners();
    return;
  }

  wakeSilentBuffer(audio);
  try {
    const res = audio.resume();
    if (res && typeof res.then === 'function') {
      res
        .then(() => {
          if (audio.state === 'running') {
            removeUnlockListeners();
          }
        })
        .catch(() => {});
    }
  } catch (_) {}
}

/**
 * Run a Web Audio synth callback safely:
 * - Synchronous 0ms playback when AudioContext is already running.
 * - For explicit user-gesture sounds (`gesture: true`), awaits `resume()` so the
 *   very first click/tap on initial page load is never dropped while suspended.
 */
function withAudio(fn, { gesture = true } = {}) {
  if (!enabled) return;
  const audio = ensureCtx();
  if (!audio) return;

  if (audio.state === 'running') {
    fn(audio);
    return;
  }

  if (audio.state === 'suspended') {
    if (gesture) wakeSilentBuffer(audio);
    try {
      const res = audio.resume();
      if (gesture && res && typeof res.then === 'function') {
        res
          .then(() => {
            if (enabled && audio.state === 'running') {
              fn(audio);
            }
          })
          .catch(() => {});
      }
    } catch (_) {}
  }
}

/* Eagerly init on page load & bfcache restore so permitted browsers start running at t=0 */
if (typeof window !== 'undefined') {
  if (enabled) {
    const initial = ensureCtx();
    if (initial && initial.state === 'suspended') {
      try {
        initial.resume().catch(() => {});
      } catch (_) {}
    }
    if (!initial || initial.state !== 'running') {
      bindUnlockListeners();
    }
  }

  window.addEventListener('pageshow', () => {
    if (!enabled) return;
    const audio = ensureCtx();
    if (audio && audio.state === 'suspended') {
      try {
        audio.resume().catch(() => {});
      } catch (_) {}
      bindUnlockListeners();
    }
  });
}

export function isSoundEnabled() {
  return enabled;
}

export function setSoundEnabled(next) {
  enabled = Boolean(next);
  try {
    localStorage.setItem('arrazy-sound', enabled ? 'on' : 'off');
  } catch (_) {}
  if (enabled) {
    bindUnlockListeners();
    playClick();
  }
}

/** Soft tactile micro-tick when hovering interactive icons */
export function playHover(pitch = 1) {
  if (!enabled) return;
  const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (nowMs - lastHoverAt < 36) return;

  withAudio(
    (audio) => {
      lastHoverAt = nowMs;
      const now = audio.currentTime;
      const osc = audio.createOscillator();
      const gain = audio.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(560 * pitch, now);
      osc.frequency.exponentialRampToValueAtTime(780 * pitch, now + 0.026);

      gain.gain.setValueAtTime(0.032, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.034);

      osc.connect(gain);
      gain.connect(audio.destination);

      osc.start(now);
      osc.stop(now + 0.038);
    },
    { gesture: false }
  );
}

/** Crisp tactile click for sticker taps & filter pills */
export function playClick() {
  withAudio((audio) => {
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.036);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

    osc.connect(gain);
    gain.connect(audio.destination);

    osc.start(now);
    osc.stop(now + 0.045);
  });
}

/** Playful bubble pop for cycling hero words & checklist toggles */
export function playPop(pitch = 1) {
  withAudio((audio) => {
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(340 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(660 * pitch, now + 0.065);

    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

    osc.connect(gain);
    gain.connect(audio.destination);

    osc.start(now);
    osc.stop(now + 0.08);
  });
}

/** Mechanical card-flip sound for Work <-> Cycling switch */
export function playSwitch(toCycling = false) {
  withAudio((audio) => {
    const now = audio.currentTime;
    const freqs = toCycling ? [360, 560] : [520, 340];

    freqs.forEach((freq, idx) => {
      const start = now + idx * 0.042;
      const osc = audio.createOscillator();
      const gain = audio.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.08, start + 0.055);

      gain.gain.setValueAtTime(0.075, start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.065);

      osc.connect(gain);
      gain.connect(audio.destination);

      osc.start(start);
      osc.stop(start + 0.07);
    });
  });
}

/** Warm two-note confirmation chime for email copy / checklist completion */
export function playSuccess() {
  withAudio((audio) => {
    const now = audio.currentTime;
    [523.25, 659.25].forEach((freq, i) => {
      const start = now + i * 0.075;
      const osc = audio.createOscillator();
      const gain = audio.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.07, start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);

      osc.connect(gain);
      gain.connect(audio.destination);

      osc.start(start);
      osc.stop(start + 0.17);
    });
  });
}

function getFocusNoiseBuffer(audio) {
  if (focusNoiseBuf && focusNoiseBuf.sampleRate === audio.sampleRate) {
    return focusNoiseBuf;
  }
  const len = Math.max(1, Math.floor(audio.sampleRate * 0.014));
  const buf = audio.createBuffer(1, len, audio.sampleRate);
  const data = buf.getChannelData(0);
  // Instant-attack razor-crisp mechanical detent transient (zero soft ramp)
  for (let i = 0; i < len; i++) {
    const t = i / len;
    const env = Math.exp(-t * 9.5);
    data[i] = (Math.random() * 2 - 1) * env;
  }
  focusNoiseBuf = buf;
  return buf;
}

/** Crisp, clicky camera aperture/lens dial detent on scroll rotation */
export function playFocusStep(direction = 1, speed = 0.5) {
  if (!enabled) return;
  const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (nowMs - lastFocusAt < 32) return;

  withAudio(
    (audio) => {
      lastFocusAt = nowMs;
      const now = audio.currentTime;
      const vel = Math.min(1, Math.max(0.2, speed));
      const up = direction >= 0;

      // 1. Razor-crisp high-mid metallic click transient (clicked aperture ring / camera wheel)
      const noise = audio.createBufferSource();
      noise.buffer = getFocusNoiseBuffer(audio);

      const crispFilter = audio.createBiquadFilter();
      crispFilter.type = 'bandpass';
      crispFilter.frequency.setValueAtTime((up ? 3900 : 3400) + vel * 650, now);
      crispFilter.Q.setValueAtTime(2.6, now);

      const noiseGain = audio.createGain();
      noiseGain.gain.setValueAtTime(0.14 + vel * 0.06, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.011);

      noise.connect(crispFilter);
      crispFilter.connect(noiseGain);
      noiseGain.connect(audio.destination);
      noise.start(now);
      noise.stop(now + 0.013);

      // 2. Tight, dry mechanical snap body (9ms pitch drop for tactile weight without mud)
      const snapOsc = audio.createOscillator();
      const snapGain = audio.createGain();
      const startHz = (up ? 1050 : 880) + vel * 160;

      snapOsc.type = 'triangle';
      snapOsc.frequency.setValueAtTime(startHz, now);
      snapOsc.frequency.exponentialRampToValueAtTime(240, now + 0.009);

      snapGain.gain.setValueAtTime(0.055 + vel * 0.025, now);
      snapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.011);

      snapOsc.connect(snapGain);
      snapGain.connect(audio.destination);
      snapOsc.start(now);
      snapOsc.stop(now + 0.013);
    },
    { gesture: false }
  );
}

/** Subtle dry final detent click when lens dial settles */
export function playFocusLock() {
  withAudio(
    (audio) => {
      const now = audio.currentTime;
      const noise = audio.createBufferSource();
      noise.buffer = getFocusNoiseBuffer(audio);

      const filter = audio.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2800, now);
      filter.Q.setValueAtTime(3.2, now);

      const gain = audio.createGain();
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.009);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audio.destination);
      noise.start(now);
      noise.stop(now + 0.011);
    },
    { gesture: false }
  );
}

let tearNoiseBuf = null;
let lastTearAt = 0;

function getTearNoiseBuffer(audio) {
  if (tearNoiseBuf && tearNoiseBuf.sampleRate === audio.sampleRate) {
    return tearNoiseBuf;
  }
  const len = Math.max(1, Math.floor(audio.sampleRate * 0.22));
  const buf = audio.createBuffer(1, len, audio.sampleRate);
  const data = buf.getChannelData(0);
  // Textured foil/paper perforation crackle
  let last = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    const grit = (i % 19 < 3) ? 1.35 : 0.72;
    last = last * 0.28 + white * 0.72;
    data[i] = Math.max(-1, Math.min(1, last * grit));
  }
  tearNoiseBuf = buf;
  return buf;
}

/** Tactile foil pouch tear crackle (progress 0..1; >= 1 triggers full rip burst) */
export function playTear(progress = 1) {
  if (!enabled) return;
  const isFullRip = progress >= 0.98;
  const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (!isFullRip && nowMs - lastTearAt < 42) return;

  withAudio((audio) => {
    lastTearAt = nowMs;
    const now = audio.currentTime;
    const dur = isFullRip ? 0.19 : 0.038;

    const src = audio.createBufferSource();
    src.buffer = getTearNoiseBuffer(audio);

    const hp = audio.createBiquadFilter();
    hp.type = 'bandpass';
    const baseFreq = isFullRip ? 2400 : 1850 + Math.min(1, Math.max(0, progress)) * 1400;
    hp.frequency.setValueAtTime(baseFreq, now);
    hp.frequency.exponentialRampToValueAtTime(isFullRip ? 4600 : baseFreq * 1.25, now + dur);
    hp.Q.setValueAtTime(isFullRip ? 1.15 : 2.1, now);

    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(isFullRip ? 0.14 : 0.065, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(hp);
    hp.connect(gain);
    gain.connect(audio.destination);

    src.start(now, isFullRip ? 0 : Math.random() * 0.08, dur + 0.01);
  });
}

/** Vinyl sticker peel lift when picking up or dragging a sticker */
export function playPeel() {
  withAudio((audio) => {
    const now = audio.currentTime;

    const src = audio.createBufferSource();
    src.buffer = getTearNoiseBuffer(audio);

    const filter = audio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(3400, now + 0.075);
    filter.Q.setValueAtTime(2.8, now);

    const nGain = audio.createGain();
    nGain.gain.setValueAtTime(0.001, now);
    nGain.gain.linearRampToValueAtTime(0.055, now + 0.018);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

    src.connect(filter);
    filter.connect(nGain);
    nGain.connect(audio.destination);
    src.start(now, 0.02, 0.09);

    const osc = audio.createOscillator();
    const oGain = audio.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(580, now + 0.055);
    oGain.gain.setValueAtTime(0.038, now);
    oGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

    osc.connect(oGain);
    oGain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  });
}

/** Soft tactile mat thump when placing a dragged sticker down */
export function playStick() {
  withAudio((audio) => {
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.048);

    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  });
}

/** Crisp collector card flip / swipe snap */
export function playCardFlip() {
  withAudio((audio) => {
    const now = audio.currentTime;
    const src = audio.createBufferSource();
    src.buffer = getFocusNoiseBuffer(audio);

    const filter = audio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(3900, now + 0.014);
    filter.Q.setValueAtTime(1.8, now);

    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.014);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(audio.destination);
    src.start(now);
    src.stop(now + 0.015);

    const osc = audio.createOscillator();
    const oGain = audio.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(480, now + 0.008);
    osc.frequency.exponentialRampToValueAtTime(310, now + 0.045);
    oGain.gain.setValueAtTime(0.045, now + 0.008);
    oGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

    osc.connect(oGain);
    oGain.connect(audio.destination);
    osc.start(now + 0.008);
    osc.stop(now + 0.055);
  });
}

/* ==========================================================================
   Physical Craft-Desk Sticker Pack SFX Suite (Year in Sport 2026)
   ========================================================================== */
let whiteNoiseBuf = null;

function getWhiteNoiseBuffer(audio) {
  if (whiteNoiseBuf && whiteNoiseBuf.sampleRate === audio.sampleRate) {
    return whiteNoiseBuf;
  }
  const len = Math.floor(audio.sampleRate * 2);
  const buf = audio.createBuffer(1, len, audio.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  whiteNoiseBuf = buf;
  return buf;
}

function rand(a, b) {
  return a + Math.random() * (b - a);
}

function playGrain(audio, { type = 'bandpass', f = 2000, q = 1, vol = 0.1, dur = 0.02, at = 0 } = {}) {
  const t = audio.currentTime + at;
  const src = audio.createBufferSource();
  src.buffer = getWhiteNoiseBuffer(audio);

  const filter = audio.createBiquadFilter();
  filter.type = type;
  filter.frequency.setValueAtTime(f, t);
  filter.Q.setValueAtTime(q, t);

  const gain = audio.createGain();
  gain.gain.setValueAtTime(Math.max(0.0001, vol), t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(audio.destination);

  src.start(t, Math.random() * 1.5, dur + 0.02);
  src.stop(t + dur + 0.02);
}

function playBlip(audio, { f0, f1, dur = 0.08, vol = 0.15, type = 'sine', at = 0 } = {}) {
  const t = audio.currentTime + at;
  const osc = audio.createOscillator();
  const gain = audio.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(f0, t);
  osc.frequency.exponentialRampToValueAtTime(Math.max(10, f1), t + dur);

  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

  osc.connect(gain);
  gain.connect(audio.destination);

  osc.start(t);
  osc.stop(t + dur + 0.02);
}

/** Single crisp cellophane crackle */
export function sfxCrackle(vol = 1, at = 0) {
  withAudio((audio) => {
    playGrain(audio, {
      type: 'highpass',
      f: rand(2800, 7000),
      q: 0.7,
      vol: rand(0.04, 0.12) * vol,
      dur: rand(0.008, 0.028),
      at,
    });
  }, { gesture: false });
}

/** Clustered cellophane crinkle burst (hover tab/bag, grab pouch, repack) */
export function sfxCrinkle(n = 4) {
  withAudio((audio) => {
    for (let i = 0; i < n; i++) {
      playGrain(audio, {
        type: 'highpass',
        f: rand(2800, 7000),
        q: 0.7,
        vol: rand(0.04, 0.12) * 0.6,
        dur: rand(0.008, 0.028),
        at: i * 0.035 + rand(0, 0.03),
      });
    }
  }, { gesture: false });
}

/** Sticky vinyl peel zip (pitch rises 650Hz -> 2150Hz with peel progress p: 0..1) */
export function sfxZip(p = 0) {
  const prog = Math.max(0, Math.min(1, p));
  withAudio((audio) => {
    playGrain(audio, {
      type: 'bandpass',
      f: 650 + prog * 1500 + rand(0, 180),
      q: 6,
      vol: 0.1,
      dur: 0.02,
    });
  });
}

/** Crisp suction pop when a peeled sticker releases off the cutting mat */
export function sfxPop() {
  withAudio((audio) => {
    playBlip(audio, { f0: 300, f1: 780, dur: 0.07, vol: 0.17, type: 'sine' });
    playGrain(audio, { type: 'highpass', f: 5000, q: 1, vol: 0.03, dur: 0.012 });
  });
}

/** Warm tactile matte vinyl slap-down / snap-back thump */
export function sfxSlap(pitch = 1, vol = 1) {
  withAudio((audio) => {
    playBlip(audio, { f0: 520 * pitch, f1: 150 * pitch, dur: 0.1, vol: 0.2 * vol, type: 'sine' });
    playBlip(audio, { f0: 1250 * pitch, f1: 800 * pitch, dur: 0.03, vol: 0.045 * vol, type: 'triangle' });
    playGrain(audio, { type: 'lowpass', f: 900, q: 0.5, vol: 0.13 * vol, dur: 0.045 });
  });
}

/** Single perforation zipper tooth tick while dragging TEAR tab */
export function sfxTick() {
  withAudio((audio) => {
    playGrain(audio, { type: 'bandpass', f: rand(1500, 2100), q: 4, vol: 0.2, dur: 0.03 });
    playBlip(audio, { f0: 820, f1: 420, dur: 0.028, vol: 0.05, type: 'triangle' });
  });
}

/** Accelerating 20-grain cellophane & cardboard tear rip burst */
export function sfxRip(dur = 0.28) {
  withAudio((audio) => {
    for (let i = 0; i < 20; i++) {
      const k = i / 20;
      playGrain(audio, {
        type: 'highpass',
        f: rand(2800, 7000),
        q: 0.7,
        vol: rand(0.04, 0.12) * (0.7 + k),
        dur: rand(0.008, 0.028),
        at: Math.pow(k, 0.7) * dur,
      });
    }
    playGrain(audio, { type: 'bandpass', f: 2400, q: 0.5, vol: 0.1, dur: dur * 0.9, at: dur * 0.2 });
  });
}

/** Sealed pouch rattle when stickers knock against the cellophane walls */
export function sfxRattle(v = 0.5) {
  const vel = Math.max(0, Math.min(1, v));
  withAudio((audio) => {
    playGrain(audio, { type: 'lowpass', f: 1500, q: 0.7, vol: 0.05 + 0.11 * vel, dur: 0.035 });
    playGrain(audio, {
      type: 'highpass',
      f: rand(2800, 7000),
      q: 0.7,
      vol: rand(0.04, 0.12) * (0.35 + vel * 0.5),
      dur: rand(0.008, 0.028),
    });
  });
}

const PATTER_SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];

/** Ascending G4 major pentatonic landing chime as each sticker spills onto the mat */
export function sfxPatter(i = 0, n = 15, small = false) {
  withAudio((audio) => {
    const idx = Math.min(10, Math.round((i / Math.max(1, n - 1)) * 10));
    const step = PATTER_SCALE[idx];
    const f = 392 * Math.pow(2, step / 12);
    const v = small ? 0.6 : 1;
    playGrain(audio, { type: 'lowpass', f: small ? 1100 : 750, q: 0.5, vol: 0.075 * v, dur: 0.04 });
    playBlip(audio, { f0: f * 1.02, f1: f, dur: 0.16, vol: 0.05 * v, type: 'sine' });
    playBlip(audio, { f0: f * 2, f1: f * 2, dur: 0.07, vol: 0.012 * v, type: 'triangle' });
  }, { gesture: false });
}

/** Upward lift whoosh when picking up a sticker onto its collector card */
export function sfxLift() {
  withAudio((audio) => {
    playBlip(audio, { f0: 240, f1: 540, dur: 0.13, vol: 0.1, type: 'sine' });
    playGrain(audio, {
      type: 'highpass',
      f: rand(2800, 7000),
      q: 0.7,
      vol: rand(0.04, 0.12) * 0.5,
      dur: rand(0.008, 0.028),
      at: 0.02,
    });
  });
}

/** Sparkling holographic foil light-sweep chime */
export function sfxShine() {
  withAudio((audio) => {
    playBlip(audio, { f0: 1568, f1: 2093, dur: 0.2, vol: 0.03, type: 'sine' });
    playBlip(audio, { f0: 2349, f1: 3136, dur: 0.26, vol: 0.022, type: 'sine', at: 0.09 });
  }, { gesture: false });
}
