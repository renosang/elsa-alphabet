/**
 * Synthesizes 14 warm, ear-safe, tactile kids UI & game SFX WAV files into assets/sfx/.
 * Uses soft marimba, wooden pop, crystal chime, and gentle bubble envelopes — zero harsh buzzers.
 */
import fs from 'fs';
import path from 'path';

const OUT_DIR = path.resolve('assets/sfx');
fs.mkdirSync(OUT_DIR, { recursive: true });
const SR = 44100;

function writeWav(filename, samples) {
  const numSamples = samples.length;
  const buffer = Buffer.alloc(44 + numSamples * 2);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + numSamples * 2, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16); // PCM
  buffer.writeUInt16LE(1, 20);  // linear PCM
  buffer.writeUInt16LE(1, 22);  // mono
  buffer.writeUInt32LE(SR, 24);
  buffer.writeUInt32LE(SR * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(numSamples * 2, 40);
  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    buffer.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }
  fs.writeFileSync(path.join(OUT_DIR, filename), buffer);
}

function makeBuf(sec) { return new Float32Array(Math.floor(SR * sec)); }

function addMarimbaNote(buf, startSec, freq, durSec, vol = 0.45) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  for (let i = 0; i < len && start + i < buf.length; i++) {
    const t = i / SR;
    const attack = Math.min(1, t / 0.006);
    const decay = Math.exp(-t * (6.5 / Math.max(0.12, durSec)));
    const env = attack * decay;
    // Fundamental + soft 4th harmonic (classic marimba resonance)
    const wave = Math.sin(2 * Math.PI * freq * t) * 0.82
               + Math.sin(2 * Math.PI * freq * 3.98 * t) * 0.14 * Math.exp(-t * 18);
    buf[start + i] += wave * env * vol;
  }
}

function addPitchSweep(buf, startSec, f0, f1, durSec, vol = 0.4) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let phase = 0;
  for (let i = 0; i < len && start + i < buf.length; i++) {
    const t = i / SR;
    const u = i / len;
    const freq = f0 + (f1 - f0) * u;
    phase += (2 * Math.PI * freq) / SR;
    const env = Math.sin(Math.PI * u) * Math.exp(-t * 5);
    buf[start + i] += Math.sin(phase) * env * vol;
  }
}

function addSoftNoiseWhoosh(buf, startSec, durSec, vol = 0.16) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  for (let i = 0; i < len && start + i < buf.length; i++) {
    const u = i / len;
    const white = Math.random() * 2 - 1;
    lp = lp * 0.88 + white * 0.12;
    const env = Math.sin(Math.PI * u);
    buf[start + i] += lp * env * vol;
  }
}

// 1. sfx_tap_clay.wav — soft wooden bubble pop
{
  const b = makeBuf(0.11);
  addPitchSweep(b, 0, 320, 580, 0.08, 0.42);
  addMarimbaNote(b, 0, 520, 0.09, 0.18);
  writeWav('sfx_tap_clay.wav', b);
}

// 2. sfx_whoosh_page.wav — gentle storybook page turn
{
  const b = makeBuf(0.24);
  addSoftNoiseWhoosh(b, 0, 0.22, 0.25);
  addPitchSweep(b, 0.02, 260, 460, 0.16, 0.12);
  writeWav('sfx_whoosh_page.wav', b);
}

// 3. sfx_star_pop.wav — bright crystal star ding
{
  const b = makeBuf(0.32);
  addMarimbaNote(b, 0, 880, 0.22, 0.36);
  addMarimbaNote(b, 0.04, 1318.5, 0.26, 0.30);
  writeWav('sfx_star_pop.wav', b);
}

// 4. sfx_correct_chime.wav — cheerful ascending C5 -> E5 -> G5 marimba
{
  const b = makeBuf(0.48);
  addMarimbaNote(b, 0.00, 523.25, 0.22, 0.42);
  addMarimbaNote(b, 0.08, 659.25, 0.24, 0.42);
  addMarimbaNote(b, 0.16, 783.99, 0.30, 0.46);
  writeWav('sfx_correct_chime.wav', b);
}

// 5. sfx_combo_2.wav — lively D5 -> F#5 -> A5 -> D6
{
  const b = makeBuf(0.55);
  addMarimbaNote(b, 0.00, 587.33, 0.20, 0.40);
  addMarimbaNote(b, 0.07, 739.99, 0.20, 0.42);
  addMarimbaNote(b, 0.14, 880.00, 0.22, 0.44);
  addMarimbaNote(b, 0.21, 1174.66, 0.32, 0.46);
  writeWav('sfx_combo_2.wav', b);
}

// 6. sfx_combo_3.wav — sparkling E5 -> G#5 -> B5 -> E6
{
  const b = makeBuf(0.62);
  addMarimbaNote(b, 0.00, 659.25, 0.20, 0.40);
  addMarimbaNote(b, 0.07, 830.61, 0.20, 0.42);
  addMarimbaNote(b, 0.14, 987.77, 0.22, 0.44);
  addMarimbaNote(b, 0.21, 1318.51, 0.38, 0.48);
  writeWav('sfx_combo_3.wav', b);
}

// 7. sfx_wrong_soft.wav — gentle low wooden boing (encouraging, never harsh)
{
  const b = makeBuf(0.28);
  addPitchSweep(b, 0.00, 290, 210, 0.22, 0.36);
  addMarimbaNote(b, 0.04, 220, 0.20, 0.22);
  writeWav('sfx_wrong_soft.wav', b);
}

// 8. sfx_count_tick.wav — crisp wooden toy block tap
{
  const b = makeBuf(0.12);
  addMarimbaNote(b, 0, 698.46, 0.10, 0.46);
  writeWav('sfx_count_tick.wav', b);
}

// 9. sfx_brush_paint.wav — playful water/paint bubble pop
{
  const b = makeBuf(0.18);
  addPitchSweep(b, 0, 380, 760, 0.13, 0.38);
  writeWav('sfx_brush_paint.wav', b);
}

// 10. sfx_place_item.wav — soft wooden placement thump + sparkle
{
  const b = makeBuf(0.24);
  addPitchSweep(b, 0, 220, 360, 0.10, 0.35);
  addMarimbaNote(b, 0.05, 783.99, 0.18, 0.28);
  writeWav('sfx_place_item.wav', b);
}

// 11. sfx_unlock_gift.wav — celebratory 5-note Garden Gift unlock fanfare
{
  const b = makeBuf(0.95);
  const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
  notes.forEach((f, idx) => addMarimbaNote(b, idx * 0.10, f, 0.42, 0.42));
  writeWav('sfx_unlock_gift.wav', b);
}

// 12. sfx_confetti_burst.wav — light celebratory sparkle burst
{
  const b = makeBuf(0.45);
  addSoftNoiseWhoosh(b, 0, 0.14, 0.18);
  [1046.5, 1318.5, 1567.98, 2093.0].forEach((f, idx) => addMarimbaNote(b, 0.04 + idx * 0.05, f, 0.25, 0.26));
  writeWav('sfx_confetti_burst.wav', b);
}

// 13. sfx_timer_chime.wav — gentle lullaby chime for eye-rest reminder
{
  const b = makeBuf(0.75);
  addMarimbaNote(b, 0.00, 659.25, 0.35, 0.34);
  addMarimbaNote(b, 0.22, 523.25, 0.48, 0.34);
  writeWav('sfx_timer_chime.wav', b);
}

// 14. sfx_lock_nudge.wav — tiny gentle knock on locked button
{
  const b = makeBuf(0.14);
  addMarimbaNote(b, 0.00, 330, 0.06, 0.30);
  addMarimbaNote(b, 0.06, 293.66, 0.07, 0.26);
  writeWav('sfx_lock_nudge.wav', b);
}

console.log('Generated 14 warm studio SFX files in assets/sfx/.');
