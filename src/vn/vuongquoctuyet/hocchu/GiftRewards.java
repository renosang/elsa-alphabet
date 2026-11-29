package vn.vuongquoctuyet.hocchu;

import android.content.SharedPreferences;
import java.util.ArrayList;
import java.util.List;

/** Small, offline-only reward economy for preschool learners. No purchases. */
final class GiftRewards {
    static final int[] MILESTONES = {5, 10, 15, 20, 25, 29};
    static final String[] TITLES = {
        "Sticker Bông tuyết", "Vương miện cầu vồng", "Bạn Thỏ Tuyết",
        "Hình nền Lâu đài băng", "Truyện ngắn Cầu vồng", "Huy hiệu Nhà thám hiểm"
    };
    static final String[] ICONS = {"❄️", "👑", "🐰", "🏰", "📖", "🏆"};
    static final String[] PARENT_IDEAS = {
        "Chọn truyện trước khi ngủ", "Cùng làm sticker giấy", "Thêm 10 phút ở công viên",
        "Được chọn bài hát cả nhà cùng nghe"
    };

    static final class Grant {
        final boolean newLetter;
        final int stars;
        final int milestone;
        Grant(boolean fresh, int stars, int milestone) { this.newLetter = fresh; this.stars = stars; this.milestone = milestone; }
        boolean hasBox() { return milestone > 0; }
    }

    private GiftRewards() { }

    static Grant completeLetter(SharedPreferences prefs, String key, int completedBefore) {
        if (prefs.getBoolean(key + "_gifted", false)) return new Grant(false, 0, 0);
        SharedPreferences.Editor edit = prefs.edit().putBoolean(key + "_gifted", true)
            // Listen, find and match are celebrated as three small stars.
            .putInt("gift_stars", prefs.getInt("gift_stars", 0) + 3)
            .putBoolean("sticker_" + key, true);
        int count = completedBefore + 1;
        int milestone = 0;
        for (int mark : MILESTONES) if (count == mark && !prefs.getBoolean("gift_opened_" + mark, false)) {
            edit.putBoolean("gift_pending_" + mark, true);
            milestone = mark;
            break;
        }
        edit.apply();
        return new Grant(true, 3, milestone);
    }

    static void completeGame(SharedPreferences prefs) {
        prefs.edit().putInt("gift_stars", prefs.getInt("gift_stars", 0) + 1).apply();
    }

    static int stars(SharedPreferences prefs) { return prefs.getInt("gift_stars", 0); }

    static int pending(SharedPreferences prefs) {
        for (int mark : MILESTONES) if (prefs.getBoolean("gift_pending_" + mark, false)) return mark;
        return 0;
    }

    static void open(SharedPreferences prefs, int milestone) {
        if (milestone <= 0) return;
        int prop = propForMilestone(milestone);
        SharedPreferences.Editor edit = prefs.edit().remove("gift_pending_" + milestone)
            .putBoolean("gift_opened_" + milestone, true);
        if (prop >= 0) edit.putBoolean("gift_prop_" + prop, true);
        edit.apply();
    }

    static int propForMilestone(int milestone) {
        for (int i = 0; i < MILESTONES.length; i++) if (MILESTONES[i] == milestone)
            return DaylightArt.BASIC_PROPS + i;
        return -1;
    }

    static boolean opened(SharedPreferences prefs, int index) {
        return prefs.getBoolean("gift_opened_" + MILESTONES[index], false);
    }

    static int openedCount(SharedPreferences prefs) {
        int count = 0;
        for (int i = 0; i < MILESTONES.length; i++) if (opened(prefs, i)) count++;
        return count;
    }

    static List<String> stickers(SharedPreferences prefs) {
        ArrayList<String> result = new ArrayList<>();
        for (Lesson item : Lesson.ALL) if (prefs.getBoolean("sticker_" + item.key, false))
            result.add(item.letter.toUpperCase(Lesson.VI) + " · " + DaylightArt.PROPS[DaylightArt.propForLetter(item.key)]);
        return result;
    }
}
