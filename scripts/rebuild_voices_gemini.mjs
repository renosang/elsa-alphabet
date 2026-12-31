/**
 * Gemini 2.5 Flash Preview TTS Rebuild Pipeline for Làng Chibi Chữ & Số.
 *
 * Usage (PowerShell):
 *   $env:GEMINI_API_KEY="AIza..."
 *   node scripts/rebuild_voices_gemini.mjs --sample          # Test 6 sample clips first!
 *   node scripts/rebuild_voices_gemini.mjs --clean --resume  # Wipe old assets/voice & rebuild all!
 *
 * Features:
 * - Uses 2 distinct Southern Vietnamese voices (teacher_south = Aoede, coach_fox = Leda)
 * - Auto-trims silence & normalizes volume in pure JS (ear-safe for kids)
 * - Converts PCM -> MP3 via ffmpeg if available (otherwise saves PCM WAV)
 * - Auto-retries rate limits (429/503) and supports --resume
 */
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

const MANIFEST_PATH = path.resolve('scripts/audio_manifest_full.json');

// Auto-load .env in project root if present (so user doesn't have to set system env manually)
const envFile = path.resolve('.env');
if (!process.env.GEMINI_API_KEY && fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*GEMINI_API_KEY\s*=\s*["']?([^"'\r\n]+)["']?\s*$/);
    if (m) process.env.GEMINI_API_KEY = m[1].trim();
  }
}

const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_TTS_MODEL || 'gemini-2.5-flash-preview-tts';
const args = new Set(process.argv.slice(2));
const IS_SAMPLE = args.has('--sample');
const DO_CLEAN = args.has('--clean');
const DO_RESUME = args.has('--resume') || !DO_CLEAN;

if (!API_KEY) {
  console.error('ERROR: Missing GEMINI_API_KEY environment variable.');
  console.error('PowerShell: $env:GEMINI_API_KEY="YOUR_KEY"; node scripts/rebuild_voices_gemini.mjs --sample');
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));

const FFMPEG_BIN = process.env.FFMPEG_PATH || 'ffmpeg';
function hasFfmpeg() {
  try { execFileSync(FFMPEG_BIN, ['-version'], { stdio: 'ignore' }); return true; }
  catch { return false; }
}
const USE_FFMPEG = hasFfmpeg();
if (!USE_FFMPEG) {
  console.warn('[WARN] ffmpeg not found in PATH. Install via "winget install Gyan.FFmpeg" for compact .mp3 output.');
}

function pcmToWavBuffer(pcmBuf, sampleRate = 24000) {
  // Trim leading/trailing silence & normalize peak safely to -1.5 dBFS
  const samples = new Int16Array(pcmBuf.buffer, pcmBuf.byteOffset, pcmBuf.byteLength / 2);
  const threshold = 320;
  let start = 0, end = samples.length - 1;
  while (start < end && Math.abs(samples[start]) < threshold) start++;
  while (end > start && Math.abs(samples[end]) < threshold) end--;
  const pad = Math.floor(sampleRate * 0.04); // 40ms gentle breath pad
  start = Math.max(0, start - pad);
  end = Math.min(samples.length - 1, end + pad);

  const trimmed = samples.subarray(start, end + 1);
  let peak = 1;
  for (let i = 0; i < trimmed.length; i++) {
    const a = Math.abs(trimmed[i]);
    if (a > peak) peak = a;
  }
  const gain = Math.min(2.2, (32767 * 0.84) / peak);

  const out = Buffer.alloc(44 + trimmed.length * 2);
  out.write('RIFF', 0);
  out.writeUInt32LE(36 + trimmed.length * 2, 4);
  out.write('WAVE', 8);
  out.write('fmt ', 12);
  out.writeUInt32LE(16, 16);
  out.writeUInt16LE(1, 20);
  out.writeUInt16LE(1, 22);
  out.writeUInt32LE(sampleRate, 24);
  out.writeUInt32LE(sampleRate * 2, 28);
  out.writeUInt16LE(2, 32);
  out.writeUInt16LE(16, 34);
  out.write('data', 36);
  out.writeUInt32LE(trimmed.length * 2, 40);
  for (let i = 0; i < trimmed.length; i++) {
    const v = Math.max(-32767, Math.min(32767, Math.round(trimmed[i] * gain)));
    out.writeInt16LE(v, 44 + i * 2);
  }
  return out;
}

async function synthesizeClip(clip) {
  const voiceCfg = manifest.voices[clip.voice] || manifest.voices.teacher_south;
  const prompt = `${voiceCfg.director_prompt}${clip.style ? ' ' + clip.style : ''}\n\nHãy đọc đúng nguyên văn câu sau (không thêm lời bình):\n"${clip.text}"`;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(API_KEY)}`;

  const body = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: voiceCfg.gemini_voice }
        }
      }
    }
  };

  for (let attempt = 1; attempt <= 10; attempt++) {
    const attemptPrompt = attempt <= 2
      ? prompt
      : `Read aloud warmly in Southern Vietnamese: "${clip.text}"`;
    body.contents[0].parts[0].text = attemptPrompt;
    let res;
    try {
      res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
    } catch (netErr) {
      const waitMs = Math.min(60000, attempt * 8000);
      console.warn(`  [Retry ${attempt}/10] Network error on ${clip.id}: ${netErr.message}, waiting ${waitMs}ms...`);
      await new Promise(r => setTimeout(r, waitMs));
      continue;
    }
    if (res.status === 429 || res.status >= 500) {
      const waitMs = Math.min(90000, 22000 + attempt * 8000);
      console.warn(`  [Retry ${attempt}/10] HTTP ${res.status} on ${clip.id}, waiting ${waitMs}ms...`);
      await new Promise(r => setTimeout(r, waitMs));
      continue;
    }
    if (res.status === 401 || res.status === 402 || res.status === 403) {
      const errTxt = await res.text();
      const fatal = new Error(`FATAL HTTP ${res.status} on ${clip.id}: ${errTxt.slice(0, 240)}`);
      fatal.fatal = true;
      throw fatal;
    }
    if (!res.ok) {
      const errTxt = await res.text();
      throw new Error(`HTTP ${res.status} on ${clip.id}: ${errTxt.slice(0, 240)}`);
    }
    const json = await res.json();
    const part = json?.candidates?.[0]?.content?.parts?.find(p => p.inlineData?.data);
    if (!part) {
      console.warn(`  [Retry ${attempt}/10] Empty audio on ${clip.id}, retrying in 4s...`);
      await new Promise(r => setTimeout(r, 4000));
      continue;
    }
    return Buffer.from(part.inlineData.data, 'base64');
  }
  throw new Error(`Failed after 10 retries: ${clip.id}`);
}

async function main() {
  let targetClips = manifest.clips;
  if (IS_SAMPLE) {
    const sampleIds = new Set(['a_phoneme', 'o_phoneme', 'aw_sample1', 'world_welcome', 'hint_o_oo_ow', 'game_compare']);
    targetClips = manifest.clips.filter(c => sampleIds.has(c.id));
    console.log(`Running --sample mode (${targetClips.length} test clips -> assets/voice_sample/)...`);
  } else if (DO_CLEAN) {
    const voiceDir = path.resolve('assets/voice');
    if (fs.existsSync(voiceDir)) {
      console.log('Cleaning old assets/voice/ completely (--clean)...');
      fs.rmSync(voiceDir, { recursive: true, force: true });
    }
    fs.mkdirSync(voiceDir, { recursive: true });
  }

  let done = 0;
  let cursor = 0;
  const concurrency = IS_SAMPLE ? 1 : Math.max(1, Number(process.env.TTS_CONCURRENCY || 3));
  const paceMs = Number(process.env.TTS_PACE_MS || 250);

  async function worker() {
    while (cursor < targetClips.length) {
      const idx = cursor++;
      const clip = targetClips[idx];
      const outPath = IS_SAMPLE
        ? path.resolve('assets/voice_sample', path.basename(clip.path))
        : path.resolve(clip.path);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });

      if (DO_RESUME && fs.existsSync(outPath) && fs.statSync(outPath).size > 1000) {
        done++;
        console.log(`[${done}/${targetClips.length}] SKIP (exists) -> ${path.relative(process.cwd(), outPath)}`);
        continue;
      }

      let pcm;
      try {
        pcm = await synthesizeClip(clip);
      } catch (clipErr) {
        if (clipErr.fatal) throw clipErr;
        console.error(`[ERROR] Skipping ${clip.id}: ${clipErr.message}`);
        fs.appendFileSync(path.resolve('scripts/failed_clips.log'), `${clip.id}\t${clipErr.message}\n`);
        continue;
      }
      const wavBuf = pcmToWavBuffer(pcm, 24000);

      if (USE_FFMPEG && outPath.endsWith('.mp3')) {
        const tmpWav = outPath + '.' + process.pid + '.' + idx + '.tmp.wav';
        fs.writeFileSync(tmpWav, wavBuf);
        execFileSync(FFMPEG_BIN, ['-y', '-i', tmpWav, '-codec:a', 'libmp3lame', '-b:a', '64k', '-ar', '24000', '-ac', '1', outPath], { stdio: 'ignore' });
        fs.unlinkSync(tmpWav);
      } else {
        fs.writeFileSync(outPath, wavBuf);
      }

      done++;
      console.log(`[${done}/${targetClips.length}] OK -> ${path.relative(process.cwd(), outPath)} (${clip.voice})`);
      if (!IS_SAMPLE && paceMs > 0) await new Promise(r => setTimeout(r, paceMs));
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  console.log('DONE! Audio rebuild completed cleanly.');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
