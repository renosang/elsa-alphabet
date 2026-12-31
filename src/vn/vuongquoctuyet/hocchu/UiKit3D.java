package vn.vuongquoctuyet.hocchu;

import android.content.Context;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.drawable.Drawable;
import android.graphics.drawable.GradientDrawable;
import android.view.MotionEvent;
import android.view.View;
import android.widget.TextView;

/**
 * Soft 3D Chibi clay UI tokens, gentle ambient elevation (no hard bottom-lip shadows),
 * and adaptive Phone/Tablet helpers.
 */
final class UiKit3D {
    static final int CANVAS = 0xFFFAF8F5;
    static final int SURFACE = 0xFFFFFFFF;
    static final int BORDER = 0x161E345A;
    static final int INK = 0xFF1D2D44;
    static final int MUTED = 0xFF526580;

    static final int ORANGE = 0xFFFF7849;
    static final int ORANGE_DARK = 0xFFF06232;
    static final int BLUE = 0xFF3B82F6;
    static final int BLUE_DARK = 0xFF2563EB;
    static final int BLUE_SOFT = 0xFFEBF4FF;
    static final int GREEN = 0xFF22B573;
    static final int GREEN_DARK = 0xFF15803D;
    static final int GREEN_SOFT = 0xFFE7F8F0;
    static final int GOLD = 0xFFF59E0B;
    static final int GOLD_DARK = 0xFFA16207;
    static final int GOLD_SOFT = 0xFFFFF7DF;
    static final int PURPLE = 0xFF7C66F5;

    private UiKit3D() {}

    static int dp(Context ctx, int value) {
        return Math.round(value * ctx.getResources().getDisplayMetrics().density);
    }

    static boolean isTablet(Context ctx) {
        Configuration c = ctx.getResources().getConfiguration();
        return c.smallestScreenWidthDp >= 600 || c.screenWidthDp >= 680;
    }

    /** Soft clay surface with smooth rounded corners and subtle hairline — zero hard lip shadow. */
    static Drawable softCard(Context ctx, int fill, int stroke, int radiusDp) {
        GradientDrawable d = new GradientDrawable();
        d.setColor(fill);
        d.setCornerRadius(dp(ctx, radiusDp));
        if (stroke != 0) d.setStroke(dp(ctx, 1), stroke);
        return d;
    }

    static Drawable softGradient(Context ctx, int topColor, int bottomColor, int radiusDp) {
        GradientDrawable d = new GradientDrawable(
            GradientDrawable.Orientation.TOP_BOTTOM, new int[]{topColor, bottomColor});
        d.setCornerRadius(dp(ctx, radiusDp));
        return d;
    }

    static void applySoftElevation(View view, int elevationDp) {
        view.setElevation(dp(view.getContext(), elevationDp));
    }

    static void applyPress3D(View view) {
        view.setOnTouchListener((v, event) -> {
            if (!v.isEnabled()) return false;
            int action = event.getActionMasked();
            if (action == MotionEvent.ACTION_DOWN) {
                v.animate().scaleX(0.97f).scaleY(0.97f).setDuration(80).start();
            } else if (action == MotionEvent.ACTION_UP || action == MotionEvent.ACTION_CANCEL) {
                v.animate().scaleX(1f).scaleY(1f).setDuration(120).start();
            }
            return false;
        });
    }

    static void styleOrange3D(TextView btn, Context ctx) {
        btn.setTextColor(Color.WHITE);
        btn.setBackground(softGradient(ctx, 0xFFFF875B, 0xFFFF6B3D, 18));
        btn.setPadding(dp(ctx, 18), dp(ctx, 13), dp(ctx, 18), dp(ctx, 13));
        applySoftElevation(btn, 5);
        applyPress3D(btn);
    }

    static void styleGreen3D(TextView btn, Context ctx) {
        btn.setTextColor(Color.WHITE);
        btn.setBackground(softGradient(ctx, 0xFF32C984, 0xFF1EAD6C, 18));
        btn.setPadding(dp(ctx, 18), dp(ctx, 13), dp(ctx, 18), dp(ctx, 13));
        applySoftElevation(btn, 5);
        applyPress3D(btn);
    }

    static void styleWhite3D(TextView btn, Context ctx) {
        btn.setTextColor(INK);
        btn.setBackground(softCard(ctx, SURFACE, BORDER, 16));
        btn.setPadding(dp(ctx, 14), dp(ctx, 10), dp(ctx, 14), dp(ctx, 10));
        applySoftElevation(btn, 3);
        applyPress3D(btn);
    }

    static void styleLocked3D(TextView btn, Context ctx) {
        btn.setTextColor(0xFF64748B);
        btn.setBackground(softCard(ctx, 0xFFECEFF5, BORDER, 18));
        btn.setPadding(dp(ctx, 18), dp(ctx, 13), dp(ctx, 18), dp(ctx, 13));
        btn.setElevation(0f);
    }
}
