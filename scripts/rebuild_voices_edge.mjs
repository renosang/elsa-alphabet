/**
 * Free, zero-rate-limit Microsoft Neural TTS Rebuild Pipeline for Làng Chibi Chữ & Số.
 * Uses vi-VN-HoaiMyNeural with 2 distinct prosody profiles:
 *   - teacher_south: calm, clear articulation (rate: -10%, pitch: +0Hz)
 *   - coach_fox: lively, cheerful companion (rate: +4%, pitch: +12Hz)
 *
 * Usage:
 *   node scripts/rebuild_voices_edge.mjs --clean
 */
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const MSEDGE_PATH = process.env.MSEDGE_TTS_PATH
  || 'C:\\Users\\RenoSang\\.gemini\\antigravity\\brain\\34f11540-b598-4256-b709-01cb09e34950\\scratch\\edge-tts-tool\\node_modules\\msedge-tts';
const { MsEdgeTTS, OUTPUT_FORMAT } = require(MSEDGE_PATH);

const MANIFEST_PATH = path.resolve('scripts/audio_manifest_full.json');
const args = new Set(process.argv.slice(2));
const DO_CLEAN = args.has('--clean');
const CONCURRENCY = Math.max(1, Number(process.env.TTS_CONCURRENCY || 2));

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));

function prosodyFor(voiceKey) {
  if (voiceKey === 'coach_fox') {
    return { rate: '+4%', pitch: '+12Hz' };
  }
  return { rate: '-10%', pitch: '+0Hz' };
}

async function createClient() {
  const tts = new MsEdgeTTS();
  await tts.setMetadata('vi-VN-HoaiMyNeural', OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  return tts;
}

async function synthesizeWithClient(state, clip, outPath) {
  const p = prosodyFor(clip.voice);
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      if (!state.tts) state.tts = await createClient();
      const { audioStream } = state.tts.toStream(clip.text, { rate: p.rate, pitch: p.pitch });
      const chunks = [];
      await new Promise((resolve, reject) => {
        audioStream.on('data', chunk => chunks.push(chunk));
        audioStream.on('end', resolve);
        audioStream.on('error', reject);
      });
      const buf = Buffer.concat(chunks);
      if (buf.length < 500) throw new Error('Audio stream too small (' + buf.length + ' bytes)');
      fs.writeFileSync(outPath, buf);
      return buf.length;
    } catch (err) {
      try { state.tts?.close(); } catch {}
      state.tts = null;
      if (attempt === 5) throw err;
      await new Promise(r => setTimeout(r, attempt * 1200));
    }
  }
}

async function main() {
  if (DO_CLEAN) {
    for (const dir of ['assets/voice', 'assets/voice_sample']) {
      const full = path.resolve(dir);
      if (fs.existsSync(full)) {
        console.log(`Cleaning old ${dir}/ ...`);
        fs.rmSync(full, { recursive: true, force: true });
      }
    }
    fs.mkdirSync(path.resolve('assets/voice'), { recursive: true });
  }

  const clips = manifest.clips;
  let cursor = 0;
  let done = 0;
  let failed = 0;

  async function worker() {
    const state = { tts: null };
    while (cursor < clips.length) {
      const clip = clips[cursor++];
      const outPath = path.resolve(clip.path);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });

      if (!DO_CLEAN && fs.existsSync(outPath) && fs.statSync(outPath).size > 500) {
        done++;
        continue;
      }

      try {
        const bytes = await synthesizeWithClient(state, clip, outPath);
        done++;
        if (done % 25 === 0 || done === clips.length) {
          console.log(`[${done}/${clips.length}] OK -> ${path.relative(process.cwd(), outPath)} (${bytes} B)`);
        }
        await new Promise(r => setTimeout(r, 150));
      } catch (err) {
        failed++;
        console.error(`[FAIL] ${clip.id}: ${err.message}`);
      }
    }
    try { state.tts?.close(); } catch {}
  }

  console.log(`Generating ${clips.length} Vietnamese Neural MP3 clips (concurrency=${CONCURRENCY})...`);
  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  console.log(`DONE! Generated=${done}/${clips.length}, Failed=${failed}`);
  if (failed > 0) process.exit(1);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
