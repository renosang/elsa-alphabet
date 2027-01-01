package vn.vuongquoctuyet.hocchu;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ComponentName;
import android.content.pm.PackageManager;
import android.content.res.AssetFileDescriptor;
import android.graphics.Color;
import android.media.AudioAttributes;
import android.media.MediaPlayer;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.IOException;

/**
 * Main host Activity for Làng Chibi Chữ & Số (v3.0.0).
 * Runs the 100% offline 3D Chibi 6-module app inside a full-screen edge-to-edge WebView
 * backed by low-latency native SoundManager (SoundPool) and MediaPlayer voice playback.
 */
public final class MainActivity extends Activity {
    private static final int CANVAS_COLOR = 0xFFFAF8F5;

    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private WebView webView;
    private SoundManager soundManager;
    private MediaPlayer voicePlayer;

    @SuppressLint("SetJavaScriptEnabled")
    @Override protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        getWindow().setStatusBarColor(CANVAS_COLOR);
        getWindow().setNavigationBarColor(CANVAS_COLOR);
        int flags = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
        if (Build.VERSION.SDK_INT >= 26) flags |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
        getWindow().getDecorView().setSystemUiVisibility(flags);
        if (Build.VERSION.SDK_INT >= 30) {
            android.view.WindowInsetsController ctrl = getWindow().getInsetsController();
            if (ctrl != null) {
                int light = android.view.WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                    | android.view.WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                ctrl.setSystemBarsAppearance(light, light);
            }
        }

        soundManager = new SoundManager(this);

        webView = new WebView(this);
        webView.setBackgroundColor(CANVAS_COLOR);
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowFileAccessFromFileURLs(true);
        s.setAllowUniversalAccessFromFileURLs(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setSupportZoom(false);
        s.setTextZoom(100);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);

        webView.setWebViewClient(new WebViewClient());
        webView.setWebChromeClient(new WebChromeClient());
        webView.addJavascriptInterface(new NativeAudioBridge(), "AndroidAudio");
        webView.addJavascriptInterface(new NativeThemeBridge(), "AndroidTheme");

        SafeContent.attach(this, webView, CANVAS_COLOR, false);
        webView.loadUrl("file:///android_asset/app/index.html");
    }

    @Override public void onBackPressed() {
        if (webView != null) {
            webView.evaluateJavascript("window.handleAndroidBack ? window.handleAndroidBack() : false", value -> {
                if (!"true".equals(value)) {
                    runOnUiThread(MainActivity.super::onBackPressed);
                }
            });
        } else {
            super.onBackPressed();
        }
    }

    @Override protected void onPause() {
        stopVoicePlayer();
        if (webView != null) webView.onPause();
        super.onPause();
    }

    @Override protected void onResume() {
        super.onResume();
        if (webView != null) webView.onResume();
    }

    @Override protected void onDestroy() {
        stopVoicePlayer();
        if (soundManager != null) {
            soundManager.release();
            soundManager = null;
        }
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    private void stopVoicePlayer() {
        if (voicePlayer != null) {
            try {
                voicePlayer.setOnCompletionListener(null);
                voicePlayer.setOnErrorListener(null);
                if (voicePlayer.isPlaying()) voicePlayer.stop();
                voicePlayer.release();
            } catch (RuntimeException ignored) { }
            voicePlayer = null;
        }
    }

    private void notifyVoiceDone(final int token) {
        mainHandler.post(() -> {
            if (webView != null) {
                webView.evaluateJavascript("window.__onVoiceDone && window.__onVoiceDone(" + token + ")", null);
            }
        });
    }

    private final class NativeAudioBridge {
        @JavascriptInterface public void playSfx(String fileName, float volume) {
            if (soundManager != null && fileName != null) {
                soundManager.play(fileName, Math.max(0f, Math.min(1f, volume)));
            }
        }

        @JavascriptInterface public void stopVoice() {
            mainHandler.post(MainActivity.this::stopVoicePlayer);
        }

        @JavascriptInterface public void playVoice(final String relPath, final int token) {
            mainHandler.post(() -> {
                stopVoicePlayer();
                if (relPath == null || relPath.isEmpty()) {
                    notifyVoiceDone(token);
                    return;
                }
                String cleanPath = relPath.startsWith("voice/") ? relPath : ("voice/" + relPath);
                try (AssetFileDescriptor afd = getAssets().openFd(cleanPath)) {
                    MediaPlayer mp = new MediaPlayer();
                    mp.setAudioAttributes(new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_MEDIA)
                        .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                        .build());
                    mp.setDataSource(afd.getFileDescriptor(), afd.getStartOffset(), afd.getLength());
                    mp.setOnCompletionListener(p -> {
                        if (voicePlayer == p) voicePlayer = null;
                        p.release();
                        notifyVoiceDone(token);
                    });
                    mp.setOnErrorListener((p, what, extra) -> {
                        if (voicePlayer == p) voicePlayer = null;
                        p.release();
                        notifyVoiceDone(token);
                        return true;
                    });
                    mp.prepare();
                    voicePlayer = mp;
                    mp.start();
                } catch (IOException | RuntimeException e) {
                    notifyVoiceDone(token);
                }
            });
        }
    }

    private final class NativeThemeBridge {
        @JavascriptInterface public void setAppIcon(final String theme) {
            mainHandler.post(() -> {
                try {
                    boolean snow = "snow".equals(theme);
                    PackageManager pm = getPackageManager();
                    ComponentName village = new ComponentName(MainActivity.this, "vn.vuongquoctuyet.hocchu.LauncherVillage");
                    ComponentName snowAlias = new ComponentName(MainActivity.this, "vn.vuongquoctuyet.hocchu.LauncherSnow");
                    // Enable the target alias BEFORE disabling the old one so Android never drops the launcher entry
                    pm.setComponentEnabledSetting(
                        snow ? snowAlias : village,
                        PackageManager.COMPONENT_ENABLED_STATE_ENABLED,
                        PackageManager.DONT_KILL_APP
                    );
                    pm.setComponentEnabledSetting(
                        snow ? village : snowAlias,
                        PackageManager.COMPONENT_ENABLED_STATE_DISABLED,
                        PackageManager.DONT_KILL_APP
                    );
                } catch (RuntimeException ignored) { }
            });
        }
    }
}
