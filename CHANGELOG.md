# Changelog — Chibi Học

Tất cả thay đổi quan trọng của dự án **Chibi Học** (Android & iOS, `vn.chibihoc.app`) được ghi nhận chi tiết theo từng phiên bản.

## [1.0.0] - 2027-01-01

### Nhận diện & Phát hành đa nền tảng (Android + iOS)
- **Tên ứng dụng**: **Chibi Học** (9 ký tự, hiển thị trọn vẹn trên màn hình chính Android & iOS, đồng bộ cho cả 2 biểu tượng động Cáo Nhỏ & Công chúa Tuyết).
- **Mã định danh đồng bộ (`vn.chibihoc.app`)**:
  - **Android**: Đóng gói `Chibi-Hoc-v1.0.0.apk` (`versionCode 1`, hiển thị trên GitHub Release là **Chibi Học v1.0.0.apk**), xác minh `apksigner` v1/v2/v3, `zipalign -P 16 4`, `ZipEntry.STORED`.
  - **iOS**: Vỏ ứng dụng Swift `WKWebView` + `AVAudioPlayer` (`ios/`) dùng chung 100% nguồn `assets/app/index.html` & `assets/voice/`, tự động đóng gói bản IPA chưa ký (`CFBundleVersion 1`, hiển thị là **Chibi Học v1.0.0 (iOS).ipa**) trên GitHub Actions `macos-15`.

### Giao diện 3D Chibi, 2 Chủ đề & Responsive 4 bậc
- **2 Chủ đề chuyển đổi tức thì**: **Làng Cáo Nhỏ** (`village`) và **Xứ Tuyết — Công chúa Tuyết** (`snow`) kèm hiệu ứng tuyết rơi nhẹ, toàn bộ 6 thẻ bài học đồng bộ nền theo chủ đề và đổi Launcher Icon động trên Android.
- **Nhân vật có cử chỉ 3D (Articulated Shoulder-Rig)**: Cáo Nhỏ và Công chúa Tuyết tự động chớp mắt, vẫy tay độc lập và phản hồi biểu cảm khi bé chạm.
- **Responsive 4 bậc Material 3**: Tối ưu chuẩn cho `Compact (<600dp)`, `Medium (600–899dp)`, `Expanded (900–1199dp)` và `Large (>=1200dp)`.

### 6 Module học tập tương tác
1. **29 Chữ cái & Tập viết tay**: Bước 1 nghe mẫu `0/3 -> 1/3 -> 2/3 -> 3/3` nghỉ 2 giây → Bước 2 Tìm chữ + chế độ **Tập viết tay** đủ 29 chữ có ô ly, số thứ tự nét (`1, 2, 3, 4`), mũi tên chỉ hướng và hoạt ảnh **▶ Xem mẫu**.
2. **Học từ & Sao**: Ghép từ, phân biệt các cặp chữ dễ nhầm và tích sao theo chặng 5 câu.
3. **Học Toán vui (Số 0–100)**: Montessori thanh chục & đơn vị (`21–100`), **Bảng 100** (`10×10`), nút `−10 / −1 / +1 / +10` lớn dễ bấm, Đếm khối và So sánh số.
4. **Game Tính nhẩm**: Cộng, trừ, nhân, chia trực quan với khối màu hỗ trợ và chuỗi khen thưởng.
5. **Khu Vườn / Xứ Tuyết bé**: Mở khóa quà tặng sau mỗi chặng học và kéo thả trang trí đảo 3D.
6. **Vẽ & Tô màu**: Vẽ tự do, tô màu và lưu tranh vào phòng tranh riêng của bé.

### Bộ âm thanh có sắc thái (479 MP3 giọng Hoài My Neural + 14 SFX WAV)
- **Trang chủ (Hero)**: Chạm vào nhân vật phát lời chào theo chủ đề — `snow_welcome_0/1.mp3` (Công chúa Tuyết) và `coach_welcome_0/1/2.mp3` (Cáo Nhỏ).
- **1. Bảng chữ cái & Tập viết tay**: Bổ sung lời dẫn `coach_trace_intro.mp3` khi bật **Tập viết tay**, câu khen sắc thái hào hứng `coach_trace_great.mp3` sau khi bé tô nét, và luân phiên 5 câu khen ở Bước 2.
- **2. Học từ & Sao**: Bổ sung tiếng reo vui sắc thái cao `celebrate.mp3` khi hoàn thành đủ 5/5 sao.
- **3. Học Toán vui (Số 0–100)**: Hoàn thiện đủ **101 tệp đọc số (`0–100`)**; chạm từng khối ở chế độ **Đếm khối** hoặc chọn số ở **Bảng 100** đều đọc chuẩn tiếng Việt + `celebrate.mp3` khi đủ 5/5.
- **4. Game Tính nhẩm**: Bổ sung `math_mul.mp3` (*nhân*), `math_div.mp3` (*chia*) và chuỗi đọc phép tính thật (`playClipSeq`, ví dụ *"ba cộng bốn bằng mấy?"*); bổ sung `praise_streak3.mp3` cho chuỗi 3 câu đúng, `game_try.mp3` khi chọn nhầm và `celebrate.mp3` khi đủ 5/5.
- **5. Khu Vườn / Xứ Tuyết bé**: Tách lời chào theo chủ đề (`snow_scene.mp3` / `world_scene.mp3`) và lời chúc mừng sắc thái bất ngờ `gift_celebrate.mp3` khi mở quà mới.
- **6. Vẽ & Tô màu**: Bổ sung `world_creative.mp3` khi vào phòng vẽ và `creative_saved.mp3` khi lưu tranh vào phòng tranh.
- **Góc Phụ huynh (Passcode ngẫu nhiên & Nghỉ mắt)**: Mật mã đổi mới mỗi lần truy cập, hẹn giờ bảo vệ mắt trực tiếp kèm màn hình nhắc nghỉ mắt tự phát `coach_rest_eyes.mp3` nhịp chậm ấm áp, công tắc bật/tắt giọng đọc & SFX.
