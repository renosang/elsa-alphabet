# AGENTS.md — Hướng dẫn ngữ cảnh cho AI Agent

Đây là tài liệu ngữ cảnh tự động nạp cho dự án **Chibi Học** (`v1.0.0`, Package / Bundle ID `vn.chibihoc.app`, Android & iOS, 2 chủ đề Làng Cáo Nhỏ & Xứ Tuyết) — ứng dụng học 29 chữ cái tiếng Việt, học từ, Toán 0–100, Tính nhẩm, Trang trí cảnh 3D và Vẽ sáng tạo cho trẻ 5–10 tuổi trên Android & iOS (Mobile & Tablet).

## 1. Kiến trúc nguồn duy nhất (Single Source of Truth)

| Thành phần | Vị trí tệp |
| --- | --- |
| **Nguồn giao diện & logic ứng dụng duy nhất** | `docs/prototype/index.html` |
| **Bộ ảnh 3D Chibi (Làng Cáo Nhỏ + Xứ Tuyết + Rig cử chỉ)** | `docs/prototype/assets/` (tự động đồng bộ sang `assets/app/assets/` khi build) |
| **Script đóng gói WebView + lọc asset tự động** | `scripts/build_app_web.mjs` |
| **Script build & xác minh APK 1 lệnh (Windows)** | `scripts/build_apk.ps1` |
| **Android Native Shell (Edge-to-Edge WebView + Audio + Dynamic Icon)** | `src/vn/chibihoc/app/MainActivity.java`, `SoundManager.java`, `SafeContent.java` |
| **Manifest & 2 Launcher Icon động** | `AndroidManifest.xml`, `res/drawable-nodpi/ic_chibi_app.png`, `ic_snow_princess_app.png` |
| **Âm thanh thoại (479 MP3 giọng Hoài My Neural có sắc thái) & SFX (14 WAV)** | `assets/voice/`, `assets/sfx/` |
| **Minh họa 29 chữ cái** | `assets/illustrations/` |
| **iOS Native Shell (WKWebView + AVAudioPlayer, ESign IPA)** | `ios/project.yml`, `ios/Sources/ChibiHocApp.swift`, `.github/workflows/ios-unsigned-release.yml` |
| **Phát hành GitHub Release & Changelog** | `release/parts-v1.0.0/`, `.github/workflows/publish-release.yml`, `CHANGELOG.md`, `RELEASE_NOTES.md` |

## 2. Quy tắc bất di bất dịch

1. **Nguồn duy nhất**: Mọi chỉnh sửa giao diện/tính năng đều sửa tại `docs/prototype/index.html`, xem trực tiếp qua `localhost`, sau đó chạy `powershell -ExecutionPolicy Bypass -File scripts/build_apk.ps1` để đóng gói 1:1 ra `build/Chibi-Hoc-v1.0.0.apk`.
2. **Bước 1 (Nghe mẫu)**: Giữ nguyên bộ đếm `0/3 -> 1/3 -> 2/3 -> 3/3`, nghỉ 2 giây giữa các lượt đọc phoneme, sau lượt 3 đọc từ minh họa rồi mở khóa Bước 2 (Tìm chữ).
3. **Responsive 4 bậc Material 3**: `Compact (<600dp)` · `Medium (600–899dp)` · `Expanded (900–1199dp)` · `Large (>=1200dp)`.
4. **Đa chủ đề & App Icon động**: Hỗ trợ `Làng Cáo Nhỏ` (`village`) và `Xứ Tuyết — Công chúa Tuyết` (`snow`) với `<activity-alias>` `.LauncherVillage` / `.LauncherSnow` và cổng Passcode ngẫu nhiên ở Góc Phụ huynh.
5. **An toàn build Android trên Windows**: Luôn dùng `scripts/build_apk.ps1` (đường dẫn ZIP POSIX `/`, `ZipEntry.STORED` cho `.arsc/.mp3/.wav/.webp/.png/.jpg`, `zipalign -P 16 4`, `apksigner` v1/v2/v3). Không commit `.env` hay thư mục build tạm.

## 3. Skills đã cài đặt trong `.agents/skills/`

- **`unslop`** (`.agents/skills/unslop/SKILL.md`)
- **`unslop-mobile`** (`.agents/skills/unslop-mobile/SKILL.md`)
- **`mobile-app-design-standards`** (`.agents/skills/mobile-app-design-standards/SKILL.md`)
