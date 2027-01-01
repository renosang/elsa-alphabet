# Chibi Học v1.0.0 (Android & iOS)

Phiên bản phát hành chính thức đầu tiên của **Chibi Học** dành cho trẻ 5–10 tuổi trên **Android & iOS** (Mobile & Tablet), với mã định danh đồng bộ **`vn.chibihoc.app`** trên cả hai nền tảng.

---

## 1. Nhận diện & Phát hành đa nền tảng (Android + iOS)
- **Tên ứng dụng ngắn gọn**: **Chibi Học** (9 ký tự, hiển thị trọn vẹn trên màn hình chính Android & iOS).
- **Mã định danh đồng bộ (`vn.chibihoc.app`)**:
  - **Android**: `Chibi Học v1.0.0.apk` (`versionCode 1`, đã ký v1/v2/v3, `zipalign -P 16 4`, hỗ trợ 2 Launcher Icon động `.LauncherVillage` / `.LauncherSnow`, SHA-256: `9526bb7d4737b9f8f47ecc3f15d10afb5901f14e69619a0bfd2f88edc58115b0`).
  - **iOS**: `Chibi Học v1.0.0 (iOS).ipa` (`CFBundleVersion 1`, vỏ Swift `WKWebView` + `AVAudioPlayer` dùng chung 100% giao diện & 479 tệp giọng đọc với Android, icon 1024×1024, IPA chưa ký sẵn sàng cài qua ESign / AltStore / Sideloadly).

## 2. Giao diện 3D Chibi, 2 Chủ đề & Cử chỉ nhân vật
- **2 thế giới chủ đề chuyển đổi tức thì**:
  - **Làng Cáo Nhỏ**: Không gian đất sét 3D Chibi ban ngày dịu mắt, ấm áp.
  - **Xứ Tuyết — Công chúa Tuyết**: Lâu đài băng tuyết, hiệu ứng tuyết rơi nhẹ, toàn bộ 6 thẻ bài học đổi nền đồng bộ và tự động đổi App Icon trên Android.
- **Nhân vật có cử chỉ sống động (Articulated Shoulder-Rig)**: Cả **Cáo Nhỏ** và **Công chúa Tuyết** tự động chớp mắt, vẫy tay độc lập và phản hồi biểu cảm vui vẻ khi bé chạm vào.
- **Responsive 4 bậc Material 3**: Tối ưu riêng cho `Compact (<600dp)` (điện thoại), `Medium (600–899dp)` (tablet dọc), `Expanded (900–1199dp)` (tablet ngang) và `Large (>=1200dp)`, không tràn chữ tiêu đề, nút chạm tối thiểu `48dp–56dp`.

## 3. Chi tiết 6 Module học tập tương tác
1. **29 Chữ cái & Tập viết tay**:
   - Bước 1 Nghe mẫu chuẩn nhịp `0/3 -> 1/3 -> 2/3 -> 3/3` (nghỉ 2 giây giữa mỗi lượt đọc âm, sau lượt 3 đọc từ minh họa rồi mở khóa Bước 2 Tìm chữ).
   - Chế độ **Tập viết tay** đủ 29 chữ cái tiếng Việt với dòng kẻ ô ly, số thứ tự nét (`1, 2, 3, 4`), mũi tên chỉ hướng và nút hoạt ảnh **▶ Xem mẫu**.
2. **Học từ & Sao**: Ghép từ, phân biệt cặp chữ dễ nhầm (`O/Ô/Ơ`, `D/Đ`, `A/Ă/Â`...) và tích sao hoàn thành chặng 5 câu.
3. **Học Toán vui (Số 0–100)**:
   - Khám phá số theo phương pháp Montessori: khung thanh chục & đơn vị cho số `21–100`, **Bảng 100** (`10×10`) tương tác, đọc tên số tiếng Việt `0–100`, bộ nút `−10 / −1 / +1 / +10` lớn dễ bấm.
   - Chế độ **Đếm khối** và **So sánh số** (`<`, `=`, `>`).
4. **Game Tính nhẩm**: Thực hành cộng, trừ, nhân, chia trực quan với khối màu hỗ trợ, bộ đếm chuỗi trả lời đúng và phần thưởng sao.
5. **Khu Vườn / Xứ Tuyết bé**: Mở khóa quà tặng sau mỗi chặng học chữ và kéo thả trang trí đảo 3D của riêng bé.
6. **Vẽ & Tô màu**: Bảng màu phong phú, nét vẽ mượt và lưu tranh vào phòng tranh riêng của bé.

## 4. Nâng cấp toàn diện bộ âm thanh có sắc thái (479 MP3 + 14 SFX WAV)
- **Trang chủ (Hero)**: Chạm vào nhân vật phát lời chào theo chủ đề — `snow_welcome_0/1.mp3` (Công chúa Tuyết) hoặc `coach_welcome_0/1/2.mp3` (Cáo Nhỏ).
- **Bảng chữ cái & Tập viết tay**: Thêm lời dẫn `coach_trace_intro.mp3` khi bật **Tập viết tay**, câu khen hào hứng `coach_trace_great.mp3` sau khi bé tô nét, và luân phiên 5 câu khen ở Bước 2.
- **Học từ & Sao**: Bổ sung tiếng reo vui sắc thái cao `celebrate.mp3` khi hoàn thành 5/5 sao.
- **Học Toán vui (Số 0–100)**: Tạo đủ **101 tệp đọc số (`0–100`)**; chạm từng khối ở chế độ **Đếm khối** hoặc chọn số ở **Bảng 100** đều phát âm chuẩn tiếng Việt + `celebrate.mp3` khi đủ 5/5.
- **Game Tính nhẩm**: Đọc trọn phép tính thật theo chuỗi (`cộng / trừ / nhân / chia`, ví dụ *"ba cộng bốn bằng mấy?"*); bổ sung `praise_streak3.mp3` khi đạt chuỗi 3 câu đúng, `game_try.mp3` khi chọn nhầm và `celebrate.mp3` khi hoàn thành 5/5.
- **Khu Vườn / Xứ Tuyết bé**: Phân tách lời dẫn theo chủ đề (`snow_scene.mp3` / `world_scene.mp3`) và lời chúc mừng sắc thái bất ngờ `gift_celebrate.mp3` khi mở quà mới.
- **Vẽ & Tô màu**: Thêm `world_creative.mp3` khi vào phòng vẽ và `creative_saved.mp3` khi lưu tranh.
- **Góc Phụ huynh (Passcode ngẫu nhiên & Nghỉ mắt)**: Bảo vệ bằng mật mã ngẫu nhiên mỗi lần truy cập, có đồng hồ đếm ngược bảo vệ mắt kèm màn hình nhắc nghỉ mắt tự phát giọng chậm ấm áp `coach_rest_eyes.mp3`, công tắc bật/tắt giọng đọc & 14 hiệu ứng SFX WAV độ trễ thấp.
