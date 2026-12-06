# Vương quốc Tuyết — Quy ước sản phẩm và phát triển

Tài liệu này là nguồn chuẩn khi sửa ứng dụng. Mọi thay đổi liên quan tới bài học phải giữ nguyên các quy tắc ở đây, trừ khi có yêu cầu mới rõ ràng từ chủ sản phẩm.

## 1. Mục tiêu sản phẩm

- Ứng dụng học 29 chữ cái tiếng Việt cho trẻ 3–6 tuổi.
- Trẻ chưa đọc được hướng dẫn, vì vậy mỗi thao tác quan trọng phải có hình ảnh, màu sắc, âm thanh và vùng chạm lớn.
- Ưu tiên phát âm chuẩn tiếng Việt, nhịp chậm, phản hồi tích cực và không gây áp lực khi trả lời sai.

## 2. Cấu trúc mã nguồn

| Khu vực | Vị trí | Trách nhiệm |
| --- | --- | --- |
| Luồng học chữ / mini-game | `src/vn/vuongquoctuyet/hocchu/MainActivity.java` | Danh sách chữ, màn nghe mẫu, tìm chữ, nối từ, quà và lời thoại |
| Phụ huynh | `src/vn/vuongquoctuyet/hocchu/ParentArea.java` | PIN, hồ sơ bé, tiến độ và cài đặt |
| Vẽ & tô màu | `src/vn/vuongquoctuyet/hocchu/PlayStudio.java` | Gallery, canvas và công cụ tô màu |
| Âm thanh có sẵn | `assets/voice/` | Tất cả lời dẫn, âm chữ, tên hình và lời khen |
| Phiên bản Android | `AndroidManifest.xml` | `versionCode`, `versionName` |
| Ghi chú phát hành | `RELEASE_NOTES.md` | Nội dung thay đổi theo phiên bản |

## 3. Luồng chuẩn của một bài học chữ

### Bước 1 — Nghe mẫu

1. Mở bài có câu dẫn phù hợp bài mới hoặc bài ôn.
2. Ở trạng thái **0/3**, hiển thị: `Cô sẽ đọc âm ba lần. Con nghe cùng cô nhé.`
3. Đọc đúng clip `assets/voice/<key>_phoneme.mp3`, ví dụ chữ A là **“Âm A”**.
4. Khi một lượt đọc kết thúc, đổi trạng thái lần lượt thành:
   - `Đã nghe 1/3 lần · Cô đọc tiếp nhé!`
   - `Đã nghe 2/3 lần · Cô đọc tiếp nhé!`
   - `Đã nghe đủ 3/3 lần · Cô đọc tên hình nhé!`
5. Luôn chờ **2 giây sau khi clip phát xong** rồi mới đọc lượt tiếp theo. Sau lượt thứ ba, cũng chờ 2 giây rồi mới đọc tên hình.
6. Chỉ sau khi đọc xong tên hình mới mở nút chơi, đổi thông báo thành: `Giỏi quá! Con bấm Bắt đầu chơi để tìm chữ nhé!` và phát `assets/voice/study_ready.mp3`.

Không được rút ba lượt thành một clip, không bỏ bộ đếm 1/3–3/3, không tự đổi thành trạng thái chung chung như “trò chơi đã mở”.

### Âm thanh và hình minh họa phải cùng một dữ liệu

- Mỗi `Lesson` có chữ, hình, nhãn từ và clip âm thanh tương ứng.
- Chạm vào hình, nhãn từ hoặc nút “Nghe tên hình” phải dùng cùng `wordAudio()`.
- Ví dụ đang học A với **quả táo** thì mọi điểm chạm phải đọc “quả táo”; không được đọc quả cam.
- Phát âm phụ âm theo tiếng Việt (ví dụ B là “bờ”, K là “ca”), không dùng tên chữ tiếng Anh.
- Với nguyên âm O, file thoại phải đọc chính xác **“Âm o”**; không được dùng clip có âm Ô, cách đọc tiếng Anh, “âm o tròn” hay `ò ó o` cho bài chữ O.
- Luồng Bước 1 gọi `o_phoneme.mp3` ba lần riêng biệt, mỗi lần cách nhau đúng 2 giây: **“Âm o.” → nghỉ → “Âm o.” → nghỉ → “Âm o.”**. Mẫu từ vựng dùng “con ong” hoặc “con bò” chỉ sau ba lượt phát âm.
- Khi phụ huynh/chuyên gia cung cấp file phát âm chuẩn, file đó là nguồn ưu tiên cao nhất. Nếu người dùng yêu cầu tổng hợp bằng giọng TTS đã chọn, không dùng nguyên file mẫu làm clip phát trong ứng dụng.

### Bước 2 và 3 — Trò chơi

- Mẫu chữ hiển thị cả hoa và thường khi cần đối chiếu: `A a`.
- Ở Bước 2/Tìm chữ, khóa các đáp án cho đến khi đọc xong toàn bộ lời mời `Con tìm âm … nào!` và clip `Âm …`; không để bé chọn khi thoại đang phát.
- Lời mời tìm chữ và phát âm phải dùng clip ghi âm tiếng Việt rõ ràng theo từng âm (`<key>_pick.mp3`, `<key>_phoneme.mp3`), không đọc tên ký tự tiếng Anh.
- Khi chưa chọn, mọi đáp án có nền trắng và viền/đổ bóng giống nhau; không tô sẵn đáp án đúng.
- Đúng: hiệu ứng nảy, hạt sao/hoa tuyết, lời khen ngắn khớp đúng hình ảnh. Ví dụ: `Giỏi quá! Con đã tìm đúng chữ A a rồi!`.
- Sai: rung nhẹ, màu cam ấm, lời gợi ý ngắn **và file âm thanh phản hồi nêu rõ âm vừa chọn sai**, ví dụ `Chữ này là âm O rồi. Suýt đúng rồi, con thử lại nhé!`; không dùng cảnh báo gắt hoặc phạt trẻ.
- Nhãn từ vựng phải tô màu, in đậm, gạch chân và có nền nhạt ở ký tự mục tiêu. Ví dụ trong `quả táo`, ký tự `á` được nhấn mạnh cho chữ A.
- Lời khen luôn nằm ngay trên nút đi tiếp. Nút đi tiếp phải có màu xanh ngọc/tím tương phản cao.

## 4. Quy ước giao diện

- Dọc là bố cục ưu tiên; ngang dùng split-view, không để tràn status bar hay navigation bar.
- Vùng chạm của mọi hành động chính tối thiểu **44 × 44pt**; nút dùng cho trẻ nên từ 56dp trở lên.
- Chỉ có một cụm hướng dẫn/loa cho mỗi nội dung để tránh lặp.
- Nút loa toàn ứng dụng là `AudioPulseButton`: icon 3D game UI, không dùng emoji hoặc tam giác làm icon chính; sóng âm phải chuyển động khi đang phát.
- Sau khi lời chúc mở trò chơi phát xong, nút `Bắt đầu chơi` nảy/zoom nhẹ để hướng sự chú ý của bé vào hành động tiếp theo.
- Game Nối chữ hiển thị Cấp độ và số cặp của riêng bàn hiện tại. Chỉ khen chuỗi ba khi bàn ba cặp đã hoàn tất 3/3; khi chuyển bàn phải xóa hàng đợi âm thanh cũ.
- Các ảnh cần nền trong suốt, nét sắc; không hạ chất lượng chỉ để giảm dung lượng.
- Màn nhận thưởng dùng lời chúc/phần thưởng riêng, tuyệt đối không phát lại thoại ngọn đèn cũ. Sticker phải là vật phẩm minh họa thực tế để đặt vào Cảnh của bé; Tủ sticker hiển thị các thẻ hình, không hiển thị chuỗi chữ đơn điệu.
- Thanh tới rương quà phải có chặng pha lê tương phản cao và hình rương băng minh họa rõ ràng, không dùng ô vuông ký tự thay thế.

## 5. Quy tắc thay đổi và kiểm thử

Trước khi phát hành thay đổi bài học, bắt buộc kiểm tra:

1. Mở A và một chữ có dấu (Ă/Â/Đ); đối chiếu chữ, ảnh, nhãn và file âm thanh.
2. Xác nhận dòng 0/3, 1/3, 2/3, 3/3 xuất hiện theo đúng thứ tự.
3. Dùng đồng hồ hoặc log để xác nhận khoảng nghỉ 2 giây sau từng lần phát âm.
4. Xác nhận nút chơi chỉ mở sau khi đọc xong tên hình và lời chúc mừng.
5. Chạm nút loa, ảnh và nhãn từ; cả ba phải cùng đọc một từ.
6. Build APK và xác minh chữ ký v1/v2/v3 trước khi tạo GitHub Release.

## 6. Quy tắc phát hành

1. Tăng `versionCode` và `versionName` trong `AndroidManifest.xml`.
2. Cập nhật `RELEASE_NOTES.md`.
3. Build APK bằng `build.sh`, kiểm tra chữ ký.
4. Chia APK vào `release/parts-v<version>/` và cập nhật checksum trong `.github/workflows/publish-release.yml`.
5. Commit, push `main`; GitHub Actions sẽ tạo Release và upload APK.
