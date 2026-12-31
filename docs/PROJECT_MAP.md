# Sơ đồ Dự án — Vương quốc Tuyết (Elsa Alphabet)

Tài liệu trực quan hóa toàn bộ kiến trúc, luồng học tập, tài nguyên và quy trình build/phát hành của dự án **Vương quốc Tuyết – Elsa Alphabet** (Android pure Java + iOS SwiftUI).

> Xem kèm [PROJECT_GUIDE.md](PROJECT_GUIDE.md) để nắm các quy ước sản phẩm bắt buộc (nhịp đọc 2 giây, âm O tròn, vùng chạm trẻ mầm non, kiểm thử trước phát hành).

---

## 1. Tổng quan cấu trúc thư mục

```mermaid
flowchart TD
    Root["elsa-alphabet/"] --> Agents[".agents/skills/ — AI Agent Skills"]
    Root --> AgentsMD["AGENTS.md — Ngữ cảnh & quy tắc tự động nạp"]
    Root --> AndroidSrc["src/vn/vuongquoctuyet/hocchu/ — Android Java (14 files)"]
    Root --> AndroidRes["res/ — Drawables & Sprites Android"]
    Root --> Manifest["AndroidManifest.xml + build.sh"]
    Root --> Assets["assets/ — Tài nguyên dùng chung (627 files)"]
    Root --> iOS["ios/ — Ứng dụng iOS SwiftUI (XcodeGen)"]
    Root --> Docs["docs/ — PROJECT_GUIDE.md & PROJECT_MAP.md"]
    Root --> Release["release/ — APK tách phần (parts-v*)"]
    Root --> Workflows[".github/workflows/ — CI/CD GitHub Releases"]

    Agents --> S1["unslop/"]
    Agents --> S2["unslop-mobile/"]
    Agents --> S3["mobile-app-design/ (stub)"]
    Agents --> S4["mobile-app-design-standards/ (full)"]

    Assets --> A1["voice/ (553 file mp3 thoại & phát âm)"]
    Assets --> A2["illustrations/ (42 ảnh minh họa WebP)"]
    Assets --> A3["parent/ (18 file Web UI Góc phụ huynh)"]
    Assets --> A4["play/ (7 file Web UI Tô màu)"]
    Assets --> A5["fonts/ (Nunito Bold & Medium)"]
```

---

## 2. Kiến trúc Android (`src/vn/vuongquoctuyet/hocchu/`)

Ứng dụng Android viết bằng **Java thuần (không dùng Gradle/AndroidX)**, biên dịch trực tiếp qua `aapt2` + `javac/ecj` + `d8` + `apksigner` trong `build.sh`. Gồm **3 Activity** chính:

```mermaid
flowchart LR
    subgraph Activities["3 Android Activities (AndroidManifest.xml)"]
        MA["MainActivity.java (2760 dòng) — Màn chính, Học chữ, Mini-game, Kho báu"]
        PA["ParentArea.java (276 dòng) — Góc phụ huynh (WebView + Bridge)"]
        PS["PlayStudio.java (156 dòng) — Vẽ & Tô màu (WebView + StudioBridge)"]
    end

    subgraph DataAndState["Dữ liệu & Trạng thái"]
        L["Lesson.java — 29 chữ cái, ảnh, ví dụ, audio"]
        FP["FamilyProfiles.java — Nhiều hồ sơ bé & tiến độ"]
        GR["GiftRewards.java — Sao, sticker, mốc hộp quà 5/10/15/20/25/29"]
        SC["SafeContent.java — Kiểm soát nội dung an toàn"]
    end

    subgraph GamesAndUI["Mini-game & Đồ họa"]
        LG["LearningGame.java — Logic Tìm chữ & Ghép cặp"]
        WP["WordPlay.java — Logic Nối từ / Chọn từ"]
        WPS["WordPlayScreen.java — Giao diện Nối từ"]
        DA["DaylightArt.java — Princess, PropIcon, SceneBackdrop"]
        SS["SceneStudio.java — Cảnh của bé (kéo/thả/phóng to sticker)"]
    end

    subgraph ParentSupport["Hỗ trợ Góc phụ huynh"]
        PG["ParentGate.java — Cổng PIN phụ huynh"]
        PF["ParentFallback.java — Giao diện dự phòng khi không dùng WebView"]
    end

    MA --> L
    MA --> FP
    MA --> GR
    MA --> LG
    MA --> WPS
    WPS --> WP
    MA --> DA
    MA --> SS
    MA --> PG
    PG --> PA
    PA --> PF
    PA --> FP
    PA --> GR
    MA --> PS
    PS --> SC
```

---

## 3. Kiến trúc iOS (`ios/VuongQuocTuyet/`)

Ứng dụng iOS viết bằng **SwiftUI**, cấu hình qua `ios/project.yml` (XcodeGen), dùng chung thư mục `assets/` với Android, xuất bản IPA chưa ký cho ESign (`A4.alexd.ios.beta`).

```mermaid
flowchart TD
    App["VuongQuocTuyetApp.swift — Entry point"] --> Root["RootView.swift — Điều hướng chính"]
    Root --> Model["AppModel.swift — State, tiến độ, hồ sơ, phần thưởng"]
    Root --> Audio["AudioGuide.swift — AVAudioPlayerDelegate phát thoại"]
    Root --> Theme["Theme.swift — SnowTheme, KidButtonStyle, SnowCard"]

    Root --> Home["AlphabetHomeView.swift — Bảng 29 chữ cái"]
    Root --> LessonV["LessonView.swift — Nghe mẫu 3 lượt & bài học"]
    Root --> Games["GamesHubView.swift — WordGameView, LegoCountView"]
    Root --> Gifts["GiftCollectionView.swift — Kho báu, sticker & hộp quà"]
    Root --> Color["ColoringStudioView.swift — StudioWebView tô màu"]
    Root --> Parent["ParentGateView.swift — Cổng phụ huynh & ParentDashboardView"]

    LessonV --> LessonM["Lesson.swift — Model bài học đồng bộ Android"]
    LessonV --> Audio
    Games --> Audio
    Home --> Model
    Gifts --> Model
```

---

## 4. Luồng chuẩn một bài học chữ (Bắt buộc tuân thủ)

```mermaid
flowchart LR
    Start["Mở chữ cái (ví dụ: A)"] --> S0["Bước 1: Nghe mẫu (0/3) — Khóa nút chơi"]
    S0 --> P1["Phát <key>_phoneme.mp3 (Lượt 1)"]
    P1 --> W1["Nghỉ đúng 2 giây · Hiện: Đã nghe 1/3 lần"]
    W1 --> P2["Phát <key>_phoneme.mp3 (Lượt 2)"]
    P2 --> W2["Nghỉ đúng 2 giây · Hiện: Đã nghe 2/3 lần"]
    W2 --> P3["Phát <key>_phoneme.mp3 (Lượt 3)"]
    P3 --> W3["Nghỉ đúng 2 giây · Hiện: Đã nghe đủ 3/3 lần"]
    W3 --> Word["Đọc tên hình: wordAudio()"]
    Word --> Ready["Phát study_ready.mp3 · Mở & nảy nút Bắt đầu chơi"]

    Ready --> Game["Bước 2: Tìm chữ"]
    Game --> Lock["Khóa đáp án tới khi đọc xong <key>_pick.mp3 + <key>_phoneme.mp3"]
    Lock --> Choice{"Bé chọn đáp án"}
    Choice -- "Đúng" --> Win["Nảy + bung sao + khen · Chuyển Bước 3 / Nhận quà"]
    Choice -- "Sai" --> Retry["Rung nhẹ màu cam · Đọc thoại nêu âm vừa chọn sai · Thử lại"]
    Win --> Reward["Màn Nhận thưởng: 3 sao + Sticker đặt vào Cảnh của bé + Tiến độ Rương quà"]
```

---

## 5. Quy trình Build & Phát hành (CI/CD)

```mermaid
flowchart LR
    subgraph AndroidFlow["Android Release (hiện tại: v2.10.8 / versionCode 37)"]
        A1["1. Sửa code & tăng versionCode/Name trong AndroidManifest.xml"] --> A2["2. Cập nhật RELEASE_NOTES.md"]
        A2 --> A3["3. Chạy ./build.sh -> APK đã ký v1/v2/v3"]
        A3 --> A4["4. Chia APK vào release/parts-vX.Y.Z/ & cập nhật SHA-256 trong publish-release.yml"]
        A4 --> A5["5. Push main -> GitHub Actions ghép APK & tạo Release"]
    end

    subgraph iOSFlow["iOS Unsigned IPA (hiện tại: v2.9.5 / build 24)"]
        I1["1. Sửa ios/ hoặc assets/"] --> I2["2. Push main -> ios-unsigned-release.yml (macos-15)"]
        I2 --> I3["3. xcodegen generate -> xcodebuild unsigned"]
        I3 --> I4["4. Đóng gói IPA (Bundle ID: A4.alexd.ios.beta) & upload Release"]
    end
```

---

## 6. Thư mục Skills đã cài đặt (`.agents/skills/`)

| Skill | Thư mục | Mục đích sử dụng |
| --- | --- | --- |
| **unslop** | `.agents/skills/unslop/` | Khử giao diện kiểu AI/slop, chỉnh spacing, màu sắc, typography, icon và chiều sâu thị giác có chủ đích. |
| **unslop-mobile** | `.agents/skills/unslop-mobile/` | Review & cải thiện UI mobile từ bằng chứng hiển thị thực tế (touch targets, safe area, keyboard, trạng thái thật, before/after). |
| **mobile-app-design-standards** | `.agents/skills/mobile-app-design-standards/` | Bộ chuẩn thiết kế mobile đầy đủ (iOS HIG, Android Material 3, WCAG mobile, thumb zones, touch targets + script kiểm tra). |
| **mobile-app-design** | `.agents/skills/mobile-app-design/` | Catalogue pointer từ `podo/design-agent-skills` trỏ sang `mobile-app-design-standards`. |
