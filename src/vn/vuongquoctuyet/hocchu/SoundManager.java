package vn.vuongquoctuyet.hocchu;

import android.content.Context;
import android.content.res.AssetFileDescriptor;
import android.media.AudioAttributes;
import android.media.SoundPool;
import java.io.IOException;
import java.util.HashMap;

/**
 * Low-latency interactive SFX engine for Làng Chibi Chữ & Số.
 * Preloads all 14 warm studio-synthesized SFX from assets/sfx/ into SoundPool (<20ms playback).
 */
final class SoundManager {
    static final String TAP_CLAY = "sfx_tap_clay.wav";
    static final String WHOOSH_PAGE = "sfx_whoosh_page.wav";
    static final String STAR_POP = "sfx_star_pop.wav";
    static final String CORRECT_CHIME = "sfx_correct_chime.wav";
    static final String COMBO_2 = "sfx_combo_2.wav";
    static final String COMBO_3 = "sfx_combo_3.wav";
    static final String WRONG_SOFT = "sfx_wrong_soft.wav";
    static final String COUNT_TICK = "sfx_count_tick.wav";
    static final String BRUSH_PAINT = "sfx_brush_paint.wav";
    static final String PLACE_ITEM = "sfx_place_item.wav";
    static final String UNLOCK_GIFT = "sfx_unlock_gift.wav";
    static final String CONFETTI_BURST = "sfx_confetti_burst.wav";
    static final String TIMER_CHIME = "sfx_timer_chime.wav";
    static final String LOCK_NUDGE = "sfx_lock_nudge.wav";

    private static final String[] ALL_SFX = {
        TAP_CLAY, WHOOSH_PAGE, STAR_POP, CORRECT_CHIME, COMBO_2, COMBO_3,
        WRONG_SOFT, COUNT_TICK, BRUSH_PAINT, PLACE_ITEM, UNLOCK_GIFT,
        CONFETTI_BURST, TIMER_CHIME, LOCK_NUDGE
    };

    private final SoundPool pool;
    private final HashMap<String, Integer> ids = new HashMap<>();
    private boolean enabled = true;

    SoundManager(Context context) {
        AudioAttributes attrs = new AudioAttributes.Builder()
            .setUsage(AudioAttributes.USAGE_GAME)
            .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
            .build();
        pool = new SoundPool.Builder()
            .setMaxStreams(6)
            .setAudioAttributes(attrs)
            .build();
        for (String name : ALL_SFX) {
            try (AssetFileDescriptor afd = context.getAssets().openFd("sfx/" + name)) {
                ids.put(name, pool.load(afd, 1));
            } catch (IOException ignored) {
                // Keep app resilient if an optional clip is missing.
            }
        }
    }

    void setEnabled(boolean enabled) {
        this.enabled = enabled;
    }

    void play(String sfxName) {
        play(sfxName, 0.85f);
    }

    void play(String sfxName, float volume) {
        if (!enabled) return;
        Integer id = ids.get(sfxName);
        if (id != null && id > 0) {
            pool.play(id, volume, volume, 1, 0, 1.0f);
        }
    }

    void playCorrectCombo(int streak) {
        if (streak >= 3) play(COMBO_3, 0.9f);
        else if (streak == 2) play(COMBO_2, 0.9f);
        else play(CORRECT_CHIME, 0.88f);
    }

    void release() {
        pool.release();
        ids.clear();
    }
}
