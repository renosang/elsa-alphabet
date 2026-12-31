package vn.vuongquoctuyet.hocchu;

import android.content.SharedPreferences;

/**
 * Gamified Quest & Personalized Fox Coach engine for Làng Chibi Chữ & Số.
 * Splits 29 Vietnamese letters into 6 short Village Quests unlocking 6 3D Chibi Garden items,
 * tracks weak letters for adaptive hints, and supports fast 1-listen review for mastered letters.
 */
final class QuestEngine {
    static final String[] STAGE_NAMES = {
        "Chặng 1 · Đồi Nắng Mai",
        "Chặng 2 · Thung Lũng Hoa",
        "Chặng 3 · Khu Rừng Xanh",
        "Chặng 4 · Dòng Suối Mát",
        "Chặng 5 · Sân Chơi Gió",
        "Chặng 6 · Đỉnh Ngôi Sao"
    };

    static final String[] GARDEN_ITEMS = {
        "Nhà Nấm Pastel",
        "Cầu Vồng Nhỏ",
        "Bạn Cừu Chibi",
        "Ao Vịt Xanh",
        "Đu Quay Gỗ",
        "Cây Hoa Sao"
    };

    static final int[] MILESTONES = {5, 10, 15, 20, 25, 29};

    private QuestEngine() {}

    static int unlockedItems(int completedLetters) {
        int unlocked = 0;
        for (int m : MILESTONES) {
            if (completedLetters >= m) unlocked++;
        }
        return unlocked;
    }

    static int nextMilestone(int completedLetters) {
        for (int m : MILESTONES) {
            if (completedLetters < m) return m;
        }
        return 29;
    }

    static String nextItemName(int completedLetters) {
        for (int i = 0; i < MILESTONES.length; i++) {
            if (completedLetters < MILESTONES[i]) return GARDEN_ITEMS[i];
        }
        return GARDEN_ITEMS[GARDEN_ITEMS.length - 1];
    }

    static String questSummary(int completedLetters) {
        if (completedLetters >= 29) {
            return "Chúc mừng! Bé đã sưu tầm đủ 6/6 vật phẩm Khu Vườn Chibi!";
        }
        int remaining = nextMilestone(completedLetters) - completedLetters;
        return "Còn " + remaining + " chữ để mở " + nextItemName(completedLetters);
    }

    static String coachGreeting(int completedLetters, String nextLetterUpper) {
        if (completedLetters >= 29) {
            return "Cáo Nhỏ tự hào quá! Bé đã hoàn thành 29 chữ cái rồi!";
        }
        int remaining = nextMilestone(completedLetters) - completedLetters;
        return "Chào bé! Học thêm " + remaining + " chữ nữa (bắt đầu từ chữ "
            + nextLetterUpper + ") là mở được " + nextItemName(completedLetters) + " cho Khu Vườn rồi!";
    }

    static boolean isFastReview(boolean alreadyMastered) {
        return alreadyMastered;
    }

    static void recordMistake(SharedPreferences prefs, String key) {
        if (prefs == null || key == null) return;
        String prefKey = "weak_" + key;
        prefs.edit().putInt(prefKey, prefs.getInt(prefKey, 0) + 1).apply();
    }

    static String weakestLetterKey(SharedPreferences prefs) {
        if (prefs == null) return null;
        String best = null;
        int max = 0;
        for (Lesson l : Lesson.ALL) {
            int count = prefs.getInt("weak_" + l.key, 0);
            if (count > max) {
                max = count;
                best = l.key;
            }
        }
        return best;
    }
}
