# Changelog — Chibi Học

Tất cả thay đổi quan trọng của dự án **Chibi Học** (Android & iOS) được ghi nhận theo chuẩn phiên bản.

## [3.1.0] - 2027-01-01

### Đổi tên & Phát hành đa nền tảng (Android + iOS)
- **Tên ứng dụng mới**: Rút gọn từ *Làng Chibi Chữ & Số / Xứ Tuyết Chữ & Số* thành **Chibi Học** (9 ký tự, hiển thị trọn vẹn trên màn hình chính Android & iOS, đồng bộ cho cả 2 biểu tượng động Cáo Nhỏ & Công chúa Tuyết).
- **Hỗ trợ phát hành Android & iOS đồng nhất 1:1**:
  - **Android**: Đóng gói `Chibi-Hoc-v3.1.0.apk` (hiển thị trên GitHub Release là **Chibi Học v3.1.0.apk**), xác minh `apksigner` v1/v2/v3, `zipalign -P 16 4`, `ZipEntry.STORED`.
  - **iOS**: Bổ sung vỏ ứng dụng Swift `WKWebView` + `AVAudioPlayer` (`ios/`) dùng chung 100% nguồn `assets/app/index.html` & `assets/voice/`, tự động đóng gói bản IPA chưa ký cho ESign (`Bundle ID: A4.alexd.ios.beta`, hiển thị là **Chibi Học v3.1.0 (iOS).ipa**) trên GitHub Actions `macos-15`.

### Nâng cấp toàn diện bộ âm thanh có sắc thái (479 MP3 + 14 SFX WAV)
- **Trang chủ (Hero)**: Chạm vào nhân vật phát lời chào theo chủ đề — `snow_welcome_0/1.mp3` cho **Công chúa Tuyết** và `coach_welcome_0/1/2.mp3` cho **Cáo Nhỏ**.
- **1. Bảng chữ cái & Tập viết tay**: Bổ sung lời dẫn `coach_trace_intro.mp3` khi bật **Tập viết tay**, câu khen sắc thái hào hứng `coach_trace_great.mp3` sau khi bé tô nét, và luân phiên 5 câu khen ở Bước 2.
- **2. Học từ & Sao**: Bổ sung hiệu ứng chúc mừng sắc thái cao `celebrate.mp3` khi hoàn thành đủ 5/5 sao.
- **3. Học Toán vui (Số 0–100)**: Tạo mới **80 tệp đọc số (`21–100`)** hoàn thiện đủ 101 số `0–100`; chạm từng khối ở chế độ **Đếm khối** hoặc chọn số ở **Bảng 100** đều đọc chuẩn tiếng Việt.
- **4. Game Tính nhẩm**: Bổ sung `math_mul.mp3` (*nhân*), `math_div.mp3` (*chia*) và chuỗi đọc phép tính thật (`playClipSeq`, ví dụ *"ba cộng bốn bằng mấy?"*); bổ sung `praise_streak3.mp3` cho chuỗi 3 câu đúng, `game_try.mp3` khi chọn nhầm và `celebrate.mp3` khi đủ 5/5.
- **5. Khu Vườn / Xứ Tuyết bé**: Tách lời chào theo chủ đề (`snow_scene.mp3` / `world_scene.mp3`) và lời chúc mừng sắc thái bất ngờ `gift_celebrate.mp3` khi mở quà mới.
- **6. Vẽ & Tô màu**: Bổ sung `world_creative.mp3` khi vào phòng vẽ và `creative_saved.mp3` khi lưu tranh vào phòng tranh.
- **Góc Phụ huynh (Nghỉ mắt)**: Màn hình nhắc nghỉ mắt tự phát `coach_rest_eyes.mp3` với nhịp chậm, ấm áp.

---

## [3.0.0] - 2026-12-31

### Tính năng & Giao diện 3D Chibi
- **Đa chủ đề & App Icon động**: Hỗ trợ chuyển đổi giữa **Làng Cáo Nhỏ** (`village`) và **Xứ Tuyết — Công chúa Tuyết** (`snow`) kèm hiệu ứng tuyết rơi, nền thẻ đồng bộ chủ đề và đổi Launcher Icon động trên Android.
- **Cử chỉ nhân vật 3D (Articulated Shoulder-Rig)**: Cả Cáo Nhỏ và Công chúa Tuyết có cử động vẫy tay độc lập, chớp mắt tự nhiên và biểu cảm tương tác khi chạm.
- **Tập viết tay có hướng dẫn**: Đủ 29 chữ cái tiếng Việt với dòng kẻ ô ly, số thứ tự nét (`1, 2, 3, 4`), mũi tên chỉ hướng và chế độ hoạt ảnh **▶ Xem mẫu**.
- **Toán Montessori 0–100**: Khung thanh chục + đơn vị cho số `21–100`, **Bảng 100** tương tác `10×10` và bộ nút `−10 / −1 / +1 / +10` lớn dễ bấm cho trẻ.
- **Góc Phụ huynh bảo vệ bằng Passcode ngẫu nhiên**: Mật mã đổi mới mỗi lần truy cập (4 chữ số tiếng Việt hoặc phép nhân), bảng điều khiển 4 thẻ, hẹn giờ nghỉ mắt trực tiếp và công tắc bật/tắt giọng đọc & SFX.
- **Responsive 4 bậc Material 3**: Tối ưu chuẩn cho `Compact (<600dp)`, `Medium (600–899dp)`, `Expanded (900–1199dp)` và `Large (>=1200dp)`.
- **Kiến trúc nguồn duy nhất**: Gộp toàn bộ giao diện & logic về `docs/prototype/index.html`, tự động lọc đúng 28 asset sử dụng và đóng gói bằng 1 lệnh `scripts/build_apk.ps1`.

---

## [2.10.9] và các bản trước
- Xem chi tiết lịch sử các phiên bản v2.9.x – v2.10.9 trong [RELEASE_NOTES.md](RELEASE_NOTES.md).
