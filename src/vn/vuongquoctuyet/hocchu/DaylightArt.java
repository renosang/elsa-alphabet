package vn.vuongquoctuyet.hocchu;

import android.content.Context;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Rect;
import android.graphics.RectF;
import android.graphics.Paint;
import android.os.SystemClock;
import android.view.View;
import java.util.ArrayList;

final class DaylightArt {
    static final int[] SCENES = {R.drawable.daylight_village, R.drawable.daylight_forest, R.drawable.daylight_park,
        R.drawable.daylight_village, R.drawable.daylight_park, R.drawable.daylight_forest};
    static final int[] SCENE_COLORS = {0xFFD5EEFE, 0xFFDAF0BA, 0xFFFFE7AB, 0xFFDDEEFF, 0xFFFFE6B5, 0xFFE8D9FF};
    static final String[] SCENE_NAMES = {"Làng Tuyết", "Rừng Cầu Vồng", "Công viên", "Lâu đài Băng", "Bãi biển Kẹo", "Vườn Ngôi Sao"};
    static final String[] PROPS = {"Cây thông", "Người tuyết", "Bông hoa", "Ghế dài", "Thỏ con", "Đèn lồng",
        "Ngôi sao", "Hộp quà", "Cầu vồng", "Vương miện", "Chong chóng", "Lâu đài nhỏ"};
    static final int BASIC_PROPS = 6;
    // Each new scene begins with a small, different set so children can start decorating right away.
    static final int[][] STARTER_PROPS = {{0, 1, 2}, {2, 4, 6}, {3, 5, 7}, {0, 1, 9}, {2, 7, 8}, {4, 6, 10}};

    interface Motion { boolean enabled(); }

    private static Bitmap princessAtlas, propAtlas;

    static boolean isStarter(int scene, int prop) {
        for (int item : STARTER_PROPS[Math.max(0, Math.min(scene, STARTER_PROPS.length - 1))]) if (item == prop) return true;
        return false;
    }

    static int propForLetter(String key) {
        for (int i = 0; i < Lesson.ALL.length; i++) if (Lesson.ALL[i].key.equals(key)) return i % PROPS.length;
        return 0;
    }

    static boolean isUnlocked(SharedPreferences store, int scene, int prop) {
        if (isStarter(scene, prop)) return true;
        if (store.getBoolean("gift_prop_" + prop, false)) return true;
        // Existing mini-game prizes remain usable as decoration too.
        if (prop >= BASIC_PROPS && store.getInt("studio_rewards", 0) >= prop - BASIC_PROPS + 1) return true;
        for (Lesson lesson : Lesson.ALL)
            if (store.getBoolean("sticker_" + lesson.key, false) && propForLetter(lesson.key) == prop) return true;
        return false;
    }

    static ArrayList<Integer> availableProps(SharedPreferences store, int scene) {
        ArrayList<Integer> result = new ArrayList<>();
        for (int prop = 0; prop < PROPS.length; prop++) if (isUnlocked(store, scene, prop)) result.add(prop);
        return result;
    }

    private static Bitmap readAtlas(Context context, int id) {
        Bitmap image = BitmapFactory.decodeResource(context.getResources(), id);
        image.setHasMipMap(true);
        return image;
    }

    static final class Princess extends View {
        static final int IDLE = 0, TALK = 1, POINT = 2, CHEER = 4, ENCOURAGE = 5;
        private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG | Paint.FILTER_BITMAP_FLAG);
        private final Rect source = new Rect();
        private final RectF target = new RectF();
        private final Motion motion;
        private int pose;
        private long started;
        private long expires;

        Princess(Context context, Motion motion) {
            super(context);
            this.motion = motion;
            if (princessAtlas == null)
                princessAtlas = readAtlas(context, R.drawable.princess_frames);
            setImportantForAccessibility(IMPORTANT_FOR_ACCESSIBILITY_NO);
        }

        void pose(int next, long duration) {
            if (next == pose && duration == 0) return;
            pose = next;
            started = SystemClock.uptimeMillis();
            expires = duration == 0 ? 0 : started + duration;
            invalidate();
        }

        void speaking() {
            if (pose == IDLE || pose == TALK) pose(TALK, 0);
        }

        @Override protected void onDraw(Canvas canvas) {
            long now = SystemClock.uptimeMillis();
            if (expires != 0 && now >= expires) {
                pose = IDLE;
                expires = 0;
            }
            boolean animate = motion.enabled() && isShown() && hasWindowFocus();
            long time = now - started;
            int frame = 0;
            if (pose == TALK) frame = !animate || time % 560 < 280 ? 2 : 3;
            else if (pose == POINT) frame = 4;
            else if (pose == CHEER) frame = !animate || time % 480 < 240 ? 5 : 6;
            else if (pose == ENCOURAGE) frame = 3;
            else if (animate && now % 4720 > 4550) frame = 1;
            float shift = animate ? (float) Math.sin(time / (pose == CHEER ? 125.0 : 440.0)) : 0;
            int frameWidth = princessAtlas.getWidth() / 4;
            int frameHeight = princessAtlas.getHeight() / 2;
            float scale = Math.min(getWidth() / (float) frameWidth, getHeight() / (float) frameHeight);
            float width = scale * frameWidth, height = scale * frameHeight;
            float left = (getWidth() - width) / 2, top = (getHeight() - height) / 2;
            paint.setColor(0x3843639C);
            canvas.drawOval(left + width * .28f, top + height * .875f,
                left + width * .73f, top + height * .94f, paint);
            float bob = height * .011f * shift;
            target.set(left, top + bob, left + width, top + height + bob);
            int x = frame % 4 * frameWidth, y = frame / 4 * frameHeight;
            source.set(x, y, x + frameWidth, y + frameHeight);
            paint.setColor(android.graphics.Color.WHITE);
            canvas.drawBitmap(princessAtlas, source, target, paint);
            if (animate) postInvalidateDelayed(70);
            else if (expires != 0) postInvalidateDelayed(Math.max(1, expires - now));
        }

        @Override public void onWindowFocusChanged(boolean focused) {
            super.onWindowFocusChanged(focused);
            if (focused) invalidate();
        }
    }

    static final class PropIcon extends View {
        private final Rect source;
        private final RectF target = new RectF();
        private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG | Paint.FILTER_BITMAP_FLAG);

        PropIcon(Context context, int prop) {
            super(context);
            if (propAtlas == null)
                propAtlas = readAtlas(context, R.drawable.prop_frames);
            int tileSize = propAtlas.getWidth() / 4;
            int x = prop % 4 * tileSize, y = prop / 4 * tileSize;
            source = new Rect(x, y, x + tileSize, y + tileSize);
            setImportantForAccessibility(IMPORTANT_FOR_ACCESSIBILITY_NO);
        }

        @Override protected void onDraw(Canvas canvas) {
            float size = Math.min(getWidth(), getHeight());
            float x = (getWidth() - size) / 2, y = (getHeight() - size) / 2;
            paint.setColor(0x3348676B);
            canvas.drawOval(x + size * .20f, y + size * .76f, x + size * .80f, y + size * .88f, paint);
            target.set(x, y, x + size, y + size);
            paint.setColor(android.graphics.Color.WHITE);
            canvas.drawBitmap(propAtlas, source, target, paint);
        }
    }

    /** Vector scenery for the three extra worlds; keeps the app crisp at every screen size. */
    static final class SceneBackdrop extends View {
        private final int scene;
        private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
        SceneBackdrop(Context context, int scene) { super(context); this.scene = scene; setImportantForAccessibility(IMPORTANT_FOR_ACCESSIBILITY_NO); }

        @Override protected void onDraw(Canvas canvas) {
            float w = getWidth(), h = getHeight();
            paint.setStyle(Paint.Style.FILL);
            if (scene == 3) { // ice castle
                canvas.drawColor(0xFFDDEEFF);
                paint.setColor(0xFFFFFFFF); canvas.drawCircle(w * .18f, h * .18f, h * .08f, paint);
                paint.setColor(0xFFB7E4FF); canvas.drawRect(0, h * .73f, w, h, paint);
                paint.setColor(0xFF89C9F4);
                for (int i = 0; i < 4; i++) {
                    float x = w * (.22f + i * .16f), tower = h * (.28f + (i % 2) * .12f);
                    canvas.drawRoundRect(x, tower, x + w * .13f, h * .75f, w * .03f, w * .03f, paint);
                    canvas.drawCircle(x + w * .065f, tower, w * .075f, paint);
                }
            } else if (scene == 4) { // candy beach
                canvas.drawColor(0xFF9BE8FF);
                paint.setColor(0xFF43CDE9); canvas.drawRect(0, h * .48f, w, h * .7f, paint);
                paint.setColor(0xFFFFD791); canvas.drawRect(0, h * .7f, w, h, paint);
                paint.setColor(0xFFFF8EBB); canvas.drawCircle(w * .14f, h * .17f, h * .09f, paint);
                paint.setColor(0xFFFFFFFF); canvas.drawRoundRect(w * .66f, h * .35f, w * .7f, h * .73f, 8, 8, paint);
                paint.setColor(0xFFFF80B5); canvas.drawCircle(w * .61f, h * .38f, w * .12f, paint);
            } else { // star garden
                canvas.drawColor(0xFFE8D9FF);
                paint.setColor(0xFF8770D4); canvas.drawRect(0, h * .6f, w, h, paint);
                paint.setColor(0xFFFFE467);
                for (int i = 0; i < 8; i++) canvas.drawCircle(w * (.08f + (i % 4) * .26f), h * (.13f + (i / 4) * .23f), w * .025f, paint);
                paint.setColor(0xFF72C676); canvas.drawCircle(w * .72f, h * .55f, w * .14f, paint);
                paint.setColor(0xFF6C4EAA); canvas.drawRect(w * .695f, h * .55f, w * .745f, h * .76f, paint);
            }
        }
    }
}
