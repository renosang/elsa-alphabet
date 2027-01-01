/**
 * Packages docs/prototype/index.html into the production full-screen Android WebView app
 * at assets/app/index.html:
 * - Strips prototype toolbar & device bezel so it fills 100vw x 100vh edge-to-edge
 * - Auto-switches phone/tablet layout dynamically based on real screen width (>= 720px = tablet)
 * - Rewrites ../../assets/ -> ../ for file:///android_asset/app/index.html
 * - Connects playSfx() & playClip() to native window.AndroidAudio bridge (SoundPool + MediaPlayer)
 * - Persists stars & completed letters in localStorage
 * - Exposes window.handleAndroidBack() for native Back button navigation
 */
import fs from 'fs';
import path from 'path';

const srcPath = path.resolve('docs/prototype/index.html');
const srcAssetsDir = path.resolve('docs/prototype/assets');
const dstPath = path.resolve('assets/app/index.html');
const dstAssetsDir = path.resolve('assets/app/assets');
let html = fs.readFileSync(srcPath, 'utf8');

// 0. Auto-sync ONLY assets explicitly referenced by docs/prototype/index.html -> assets/app/assets/
const assetMatches = new Set();
const assetRegex = /assets\/([a-zA-Z0-9._-]+\.(?:png|jpg|jpeg|webp|svg))/g;
let m;
while ((m = assetRegex.exec(html)) !== null) {
  assetMatches.add(m[1]);
}
fs.rmSync(dstAssetsDir, { recursive: true, force: true });
fs.mkdirSync(dstAssetsDir, { recursive: true });
for (const file of Array.from(assetMatches).sort()) {
  const from = path.join(srcAssetsDir, file);
  if (!fs.existsSync(from)) {
    throw new Error(`Missing asset referenced by index.html: ${from}`);
  }
  fs.copyFileSync(from, path.join(dstAssetsDir, file));
}
console.log(`Synced ${assetMatches.size} exact referenced assets -> assets/app/assets/`);

// 1. Rewrite relative asset paths: ../../assets/ -> ../
html = html.replace(/\.\.\/\.\.\/assets\//g, '../');

// 2. Inject full-screen native Android CSS overrides right before </style>
const nativeCss = `
    /* Native Full-Screen Android Overrides */
    html, body {
      width: 100%; height: 100%; margin: 0; padding: 0;
      background: var(--canvas); overflow: hidden;
      -webkit-tap-highlight-color: transparent;
      user-select: none;
    }
    .proto-toolbar, .status-bar { display: none !important; }
    .device-stage { width: 100%; height: 100%; display: block; }
    .device-frame, .device-frame.phone, .device-frame.phone-sm, .device-frame.tablet-portrait, .device-frame.tablet, .device-frame.tablet-xl {
      width: 100% !important; height: 100% !important;
      border: none !important; border-radius: 0 !important;
      box-shadow: none !important;
    }
    .app-viewport { padding-top: 10px !important; }
`;
const cssPattern = /<\/style>/;
if (!cssPattern.test(html)) throw new Error('Failed to inject nativeCss: </style> not found');
html = html.replace(cssPattern, nativeCss + '\n  </style>');

// 3. Inject native Android bridge, auto-responsive phone/tablet switcher, localStorage & Back handler
const nativeJs = `
    /* === Native Android Bridge & Responsive Sync === */
    let __activeScreen = 'home';
    let __voiceToken = 0;
    const __voiceCallbacks = new Map();

    window.__onVoiceDone = function(token) {
      const btn = document.getElementById('mainSpeakerBtn');
      if (btn) btn.classList.remove('playing');
      const sp2 = document.getElementById('step2SpeakerBtn');
      if (sp2) sp2.classList.remove('playing');
      const cb = __voiceCallbacks.get(token);
      if (cb) { __voiceCallbacks.delete(token); cb(); }
    };

    // Load saved progress from localStorage
    try {
      const savedStars = Number(localStorage.getItem('chibi_stars'));
      if (!Number.isNaN(savedStars) && savedStars > 0) {
        totalStars = savedStars;
        const gs = document.getElementById('globalStars');
        if (gs) gs.textContent = totalStars;
      }
      const savedDone = JSON.parse(localStorage.getItem('chibi_done') || 'null');
      if (Array.isArray(savedDone)) {
        completedKeys.clear();
        savedDone.forEach(k => completedKeys.add(k));
      }
    } catch {}

    const __origAddStars = addStars;
    addStars = function(n) {
      __origAddStars(n);
      try {
        localStorage.setItem('chibi_stars', String(totalStars));
        localStorage.setItem('chibi_done', JSON.stringify(Array.from(completedKeys)));
      } catch {}
    };

    const __origPlaySfx = playSfx;
    playSfx = function(name, vol = 0.75) {
      if (typeof parentSfxEnabled !== 'undefined' && !parentSfxEnabled) return;
      if (window.AndroidAudio && typeof window.AndroidAudio.playSfx === 'function') {
        window.AndroidAudio.playSfx(name, vol);
      } else {
        __origPlaySfx(name, vol);
      }
    };

    const __origPlayClip = playClip;
    playClip = function(rel, onEnd) {
      if (typeof parentVoiceEnabled !== 'undefined' && !parentVoiceEnabled) {
        if (onEnd) setTimeout(onEnd, 350);
        return;
      }
      if (window.AndroidAudio && typeof window.AndroidAudio.playVoice === 'function') {
        const token = ++__voiceToken;
        __voiceCallbacks.clear();
        if (onEnd) __voiceCallbacks.set(token, onEnd);
        const btn = document.getElementById('mainSpeakerBtn');
        if (btn) btn.classList.add('playing');
        window.AndroidAudio.playVoice(rel, token);
      } else {
        __origPlayClip(rel, onEnd);
      }
    };

    const __origShowScreen = showScreen;
    showScreen = function(name) {
      __activeScreen = name;
      if (window.AndroidAudio && typeof window.AndroidAudio.stopVoice === 'function') {
        window.AndroidAudio.stopVoice();
      }
      __origShowScreen(name);
    };

    window.handleAndroidBack = function() {
      if (__activeScreen === 'lesson') { showScreen('alphabet'); return true; }
      if (__activeScreen !== 'home') { showScreen('home'); return true; }
      return false;
    };

    function syncResponsiveMode() {
      const w = window.innerWidth;
      const f = document.getElementById('deviceFrame');
      if (!f) return;
      f.classList.remove('phone', 'phone-sm', 'tablet-portrait', 'tablet', 'tablet-xl');
      if (w < 600) {
        f.classList.add('phone');
        if (w < 375) f.classList.add('phone-sm');
      } else if (w < 900) {
        f.classList.add('tablet-portrait');
      } else if (w < 1200) {
        f.classList.add('tablet');
      } else {
        f.classList.add('tablet', 'tablet-xl');
      }
    }
    window.addEventListener('resize', syncResponsiveMode);
    syncResponsiveMode();
    renderAlphabet();
`;
const jsPattern = /renderAlphabet\(\);\r?\n\s*<\/script>/;
if (!jsPattern.test(html)) throw new Error('Failed to inject nativeJs: renderAlphabet() anchor not found');
html = html.replace(jsPattern, nativeJs + '\n  </script>');

if (!html.includes('syncResponsiveMode')) {
  throw new Error('Verification failed: syncResponsiveMode missing from built assets/app/index.html');
}

fs.mkdirSync(path.dirname(dstPath), { recursive: true });
fs.writeFileSync(dstPath, html, 'utf8');
console.log(`Built production assets/app/index.html (${html.length} bytes)`);
