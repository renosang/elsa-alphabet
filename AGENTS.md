# AGENTS.md — Hướng dẫn ngữ cảnh cho AI Agent

Đây là tài liệu ngữ cảnh tự động nạp cho dự án **Vương quốc Tuyết – Elsa Alphabet** (ứng dụng học 29 chữ cái tiếng Việt cho trẻ 3–6 tuổi trên Android & iOS).

## 1. Tài liệu cần đọc trước khi chỉnh sửa

- **Sơ đồ kiến trúc & luồng dự án**: [docs/PROJECT_MAP.md](docs/PROJECT_MAP.md)
- **Quy ước sản phẩm & kiểm thử bắt buộc**: [docs/PROJECT_GUIDE.md](docs/PROJECT_GUIDE.md)
- **Lịch sử phiên bản**: [RELEASE_NOTES.md](RELEASE_NOTES.md)

## 2. Bản đồ nhanh nơi cần xử lý

| Khi cần xử lý | Vị trí tệp |
| --- | --- |
| Luồng học chữ, mini-game, thưởng, lời thoại (Android) | `src/vn/vuongquoctuyet/hocchu/MainActivity.java` |
| Dữ liệu 29 chữ cái, ảnh, ví dụ, âm thanh (Android) | `src/vn/vuongquoctuyet/hocchu/Lesson.java` |
| Mini-game Tìm chữ / Nối từ (Android) | `LearningGame.java`, `WordPlay.java`, `WordPlayScreen.java` |
| Đồ họa Công chúa, Cảnh của bé, Sticker (Android) | `DaylightArt.java`, `SceneStudio.java`, `GiftRewards.java` |
| Góc phụ huynh & Hồ sơ trẻ (Android) | `ParentArea.java`, `ParentGate.java`, `ParentFallback.java`, `FamilyProfiles.java`, `assets/parent/` |
| Vẽ & Tô màu (Android) | `PlayStudio.java`, `SafeContent.java`, `assets/play/` |
| Ứng dụng iOS (SwiftUI + XcodeGen) | `ios/VuongQuocTuyet/*.swift`, `ios/project.yml` |
| File âm thanh thoại & phát âm (dùng chung) | `assets/voice/` (553 file) |
| Hình minh họa thẻ chữ & cảnh (dùng chung) | `assets/illustrations/`, `res/drawable-nodpi/` |
| Build & Phiên bản Android | `AndroidManifest.xml`, `build.sh`, `release/parts-v*/`, `.github/workflows/publish-release.yml` |
| Build & Phiên bản iOS | `ios/project.yml`, `.github/workflows/ios-unsigned-release.yml` |

## 3. Quy tắc sản phẩm bất di bất dịch

1. **Bước 1 (Nghe mẫu)**: Giữ nguyên bộ đếm `0/3 -> 1/3 -> 2/3 -> 3/3`. Đọc `<key>_phoneme.mp3` 3 lần, mỗi lần **nghỉ đúng 2 giây sau khi clip phát xong**, sau lượt 3 nghỉ 2 giây rồi mới đọc tên hình, sau đó mới phát `study_ready.mp3` và mở/nảy nút `Bắt đầu chơi`.
2. **Đồng bộ chữ – hình – âm thanh**: Mọi điểm chạm (nút loa, ảnh, nhãn từ) phải phát cùng `wordAudio()`. Phụ âm đọc theo tiếng Việt (B = "bờ", K = "ca"). Chữ **O** dùng bản ghi âm mẫu phụ huynh cung cấp (không thay bằng TTS).
3. **Bước 2 (Tìm chữ)**: Khóa đáp án đến khi đọc xong lời mời + phát âm; ban đầu tất cả đáp án trung tính (không tô sẵn đáp án đúng); chọn sai phát âm thanh phản hồi nhẹ nhàng nêu rõ âm vừa chọn.
4. **UX trẻ mầm non**: Vùng chạm tối thiểu `44×44pt` (nút trẻ >= `56dp`), dùng `AudioPulseButton` (không dùng emoji/tam giác làm icon loa chính), không lặp cụm hướng dẫn/loa, tuyệt đối không dùng lại audio "ngọn đèn đã sáng" cũ.
5. **Phát hành Android**: Tăng `versionCode`/`versionName` trong `AndroidManifest.xml` -> cập nhật `RELEASE_NOTES.md` -> build & verify bằng `build.sh` -> tách file vào `release/parts-v<version>/` -> cập nhật SHA-256 trong `.github/workflows/publish-release.yml`.

## 4. Skills đã cài đặt trong `.agents/skills/`

Sử dụng các skill sau khi thiết kế, đánh giá hoặc nâng cấp giao diện:

- **`unslop`** (`.agents/skills/unslop/SKILL.md`): Làm sạch giao diện kiểu AI-generated, nâng cấp craft thị giác (spacing, màu sắc, typography, icon, motion).
- **`unslop-mobile`** (`.agents/skills/unslop-mobile/SKILL.md`): Review và polish màn hình/luồng mobile theo kích thước điện thoại thật, kiểm tra touch target, safe area, trạng thái thật.
- **`mobile-app-design-standards`** (`.agents/skills/mobile-app-design-standards/SKILL.md`): Tham chiếu tiêu chuẩn iOS HIG, Android Material 3, WCAG mobile, thumb zones và audit scripts (được trỏ từ `.agents/skills/mobile-app-design/SKILL.md`).
