# Chibi Học v3.1.0 (Android & iOS)

- **Đổi tên ứng dụng sang Chibi Học**: Tên ngắn gọn, hiển thị trọn vẹn trên màn hình chính Android & iOS (đồng bộ cho cả 2 biểu tượng động Làng Cáo Nhỏ & Xứ Tuyết).
- **Phát hành đồng thời Android & iOS**:
  - **Android**: `Chibi Học v3.1.0.apk` (đã ký v1/v2/v3, `zipalign` 16KB).
  - **iOS (ESign)**: `Chibi Học v3.1.0 (iOS).ipa` (IPA chưa ký, Bundle ID `A4.alexd.ios.beta`, dùng chung 100% giao diện & âm thanh `WKWebView` + `AVAudioPlayer`).
- **Hoàn thiện 479 tệp giọng đọc Hoài My Neural có sắc thái + 14 SFX WAV**:
  - Bổ sung đủ 80 số mới `21–100` (trọn bộ `0–100`), đọc số khi chạm khối đếm và Bảng 100.
  - Đọc trọn phép tính thật ở Game Tính nhẩm (cộng, trừ, nhân, chia), khen chuỗi 3 câu đúng, chúc mừng hoàn thành 5/5 sao.
  - Bổ sung lời dẫn & khen ở Tập viết tay, lời chào theo chủ đề Cáo Nhỏ / Công chúa Tuyết, phòng Vẽ & Tô màu, mở quà Xứ Tuyết / Khu Vườn và giọng nhắc nghỉ mắt dịu dàng ở Góc Phụ huynh.

SHA-256 APK: `ff29bbbadc327a548f815e840e73019d1869263a0874a929eb52ebb02373d8f9`

# Làng Chibi Chữ & Số v3.0.0

- Thiết kế lại toàn bộ nhận diện sang thế giới **Làng Chibi Chữ & Số** phong cách đất sét 3D Chibi ban ngày dịu mắt cho điện thoại & máy tính bảng, kèm **icon ứng dụng 3D Chibi Cáo Nhỏ** mới.
- Ra mắt nền tảng **UiKit3D** (bóng mềm khuếch tán, hiệu ứng nhấn mượt) và **QuestEngine** (Trợ giảng Cáo Nhỏ gợi ý nhiệm vụ ngắn 6 chặng mở khóa 6 vật phẩm Khu Vườn Chibi).
- Tối ưu bố cục Tablet (lưới bảng chữ cái 5 cột cân đối, đánh dấu sao hoàn thành) và Bước 1 học chữ (chữ mới giữ 3 lượt đọc nghỉ 2 giây; bài ôn tập mở trò chơi sau lượt 1; bỏ câu hướng dẫn lặp & biểu tượng emoji/tam giác cũ).
- Dọn sạch âm thanh cũ và xây mới hoàn toàn **392 tệp MP3 Microsoft Neural TTS** (tách 2 sắc thái giọng Cô giáo & Cáo Nhỏ/Bé Thỏ) kèm câu dẫn tự nhiên giữa âm và từ ví dụ.
- Bổ sung **14 âm thanh tương tác SFX** (`assets/sfx/`) chạy độ trễ thấp qua `SoundManager` (`SoundPool`), thay thế hoàn toàn tiếng bíp `ToneGenerator` cũ.

# Vương quốc Tuyết v2.10.9

- Tạo lại toàn bộ 553 clip thoại bằng VieNeu v3.8.7, giọng nữ miền Nam Kim Thanh.
- Chuẩn hóa âm O thành “Âm o.”; Bước 1 đọc ba lượt riêng biệt, mỗi lượt cách 2 giây, không lẫn âm Ô hoặc cách đọc tiếng Anh.
- Đồng bộ lời dẫn, mini-game, phần thưởng và phản hồi sai sang cùng một giọng; lời phản hồi sai nói rõ âm bé vừa chọn.
- Phát hành APK Android và IPA iOS chưa ký để ký lại bằng ESign với Bundle ID `A4.alexd.ios.beta`.

# Vương quốc Tuyết v2.10.8

- Thay clip phát âm chữ O bằng bản ghi mẫu do phụ huynh cung cấp; không dùng TTS cho `Âm O` trong bài học và game.

# Vương quốc Tuyết v2.10.7

- Chữ O dùng mẫu phát âm dễ nhận biết: `Âm o. Ò ó o. Âm o.`; các lời mời/nhắc sai của O cũng đồng bộ mẫu này.
- Sửa game Nối chữ: tiến độ hiển thị theo số cặp của bàn hiện tại, chỉ kích hoạt khen ba cặp sau khi hoàn thành 3/3, không dùng streak tích lũy cũ.
- Cấp 1–2 của Nối chữ đi theo thứ tự các chữ bé đã học; thẻ chữ phát âm bằng clip tiếng Việt `Âm …`; bỏ thẻ Công chúa lặp ở đáy.

# Vương quốc Tuyết v2.10.6

- Thiết kế lại màn nhận thưởng: sticker mới là vật phẩm trang trí thật, hiệu ứng mở khóa/nảy và lời chúc mừng mới cho Cảnh của bé.
- Thay thanh tiến trình rương quà bằng pha lê lớn tương phản cao cùng rương băng vẽ riêng.
- Tủ sticker trở thành lưới thẻ hình minh họa; chạm vào sticker để đi đến Cảnh của bé.
- Bỏ hoàn toàn audio “ngọn đèn đã sáng” cũ khỏi màn quà.

# Vương quốc Tuyết v2.10.5

- Thu lại toàn bộ lời thoại của bài chữ O bằng cách phát âm `âm o tròn`, gồm nghe mẫu, lời mời tìm chữ, chuyển bài, lời ôn và phản hồi khi chọn sai; không còn đọc nhầm thành âm Ô.

# Vương quốc Tuyết v2.10.4

- Thiết kế lại biểu tượng loa theo phong cách game 3D cute: thân loa nổi, bóng mềm, điểm sáng và sóng âm hoạt ảnh.
- Sau khi đọc xong câu mời Bắt đầu chơi, nút Bắt đầu chơi mới nảy nhẹ để hướng bé tới thao tác tiếp theo.
- Khóa đáp án ở Tìm chữ cho đến khi lời mời và phát âm tiếng Việt hoàn tất; thu lại toàn bộ clip “Con tìm âm … nào!” rõ ràng hơn.
- Thêm 29 lời thoại phản hồi sai theo âm đã chọn, ví dụ: `Chữ này là âm O rồi. Suýt đúng rồi, con thử lại nhé!`.

# Vương quốc Tuyết v2.10.3

- Màn Tìm chữ bắt đầu với các đáp án trung tính; chỉ tô xanh đáp án đúng sau khi bé chọn, hoặc gợi ý sau hai lần thử.
- Lời khen nay khớp hành động (`Giỏi quá! Con đã tìm đúng chữ A a rồi!`), đặt ngay trên nút Ghép âm tương phản cao.
- Làm nổi bật ký tự mục tiêu trong nhãn từ vựng; màn Tìm chữ dùng clip phát âm tiếng Việt rõ ràng `Âm …`.
- Thêm lời thoại khích lệ khi chọn sai; thống nhất nút loa có sóng âm ở màn Nghe mẫu, Tìm chữ và Nhận quà.

# Vương quốc Tuyết v2.10.2

- Khôi phục bộ đếm nghe trực quan trong Bước 1: sau từng lượt hiện lần lượt `Đã nghe 1/3 lần`, `Đã nghe 2/3 lần` và `Đã nghe đủ 3/3 lần`.
- Thêm `docs/PROJECT_GUIDE.md` làm quy ước chuẩn cho luồng nghe mẫu, ánh xạ chữ–hình–âm thanh, UX trẻ mầm non, kiểm thử và phát hành.

# Vương quốc Tuyết v2.10.1

- Khôi phục bài mẫu theo đúng nhịp: đọc rõ “Âm A” (và từng âm tương ứng) ba lần; chỉ đọc lượt tiếp theo sau khi lượt trước kết thúc và nghỉ 2 giây. Sau lượt ba, ứng dụng cũng nghỉ 2 giây rồi mới đọc tên hình.
- Khi đang nghe 0/3–2/3, câu hướng dẫn giữ nguyên; hoàn tất bài mẫu sẽ phát file thoại mới: “Giỏi quá! Con bấm Bắt đầu chơi để tìm chữ nhé!” và mở nút chơi.
- Thay nút tam giác bằng nút loa vẽ riêng, vùng chạm 58dp; sóng âm chuyển động khi cô đang đọc để bé dễ nhận biết.

# Vương quốc Tuyết v2.10.0

- Bài mẫu phát âm tách thành ba lượt riêng biệt: chỉ phát lượt kế tiếp sau khi lượt trước kết thúc và nghỉ đúng 2 giây; sau lượt ba cũng nghỉ 2 giây rồi mới đọc tên hình.
- Sửa ánh xạ audio của chữ A: mọi điểm chạm ở nút, hình và nhãn “quả táo” đều đọc quả táo; quả cam ở ví dụ thứ hai dùng clip riêng.
- Thiết kế lại nút loa ở tiêu đề thành nút tròn gradient xanh ngọc–tím, biểu tượng trắng tối giản và vùng bấm rõ ràng.

# Vương quốc Tuyết v2.9.9

- Tinh gọn Bước 1: tự phát bài mẫu khi vào bài, bộ đếm nghe 1/3–3/3 rõ ràng và khóa trò chơi diễn đạt nhất quán.
- Bỏ thẻ Công chúa/nút hướng dẫn lặp ở cuối màn Nghe mẫu; thêm một nút loa nhỏ cạnh tiêu đề.
- Hai nút phát âm đổi thành “Nghe chữ …” và “Nghe …”, trực quan cho trẻ chưa biết đọc.
- Bỏ dòng khóa bài tiếp theo gây phân tâm; giữ trọng tâm ở thẻ chữ và nút Bắt đầu chơi.
- Câu ôn tập rút gọn tự nhiên hơn: “Mình cùng ôn lại chữ … nhé!”.

# Vương quốc Tuyết v2.9.8

- Thiết kế lại màn nhận quà: sticker chữ cái kèm hình minh họa nằm giữa khung cảnh, có ba hạt pha lê bay quanh và Công chúa chúc mừng cạnh bên.
- Bỏ hoàn toàn lời thoại phần thưởng/ngọn đèn cũ; màn này chỉ phát âm thanh chúc mừng.
- Thêm nút loa chúc mừng và nút Tủ sticker của bé.
- Đổi dãy emoji quà/cúp thành thanh pha lê tiến tới một rương duy nhất, diễn đạt rõ “còn bao nhiêu chữ tới rương quà”.
- Thống nhất cách viết chữ hoa–thường trên màn quà: A - a, Ă - ă.
- Nút Bài tiếp theo dùng nền xanh ngọc–tím nổi bật hơn.

# Vương quốc Tuyết v2.9.7

- Tối ưu lại màn Tìm chữ: chỉ còn một Công chúa Tuyết và một nút loa duy nhất; bỏ thẻ hướng dẫn lặp ở đáy và khoảng trống dư thừa.
- Bỏ tên khu vực “Hồ Băng” khỏi góc phải trong bài học.
- Chữ mẫu là viên pha lê băng phát sáng viền xanh ngọc–tím; lựa chọn hiển thị cả cặp chữ hoa/chữ thường, ví dụ “A a”.
- Bổ sung tên hình minh họa dưới ảnh; ký tự mục tiêu trong từ được tô màu và gạch chân.
- Đáp án đúng bật nảy, bung hoa tuyết/ngôi sao; đáp án sai rung nhẹ và nêu rõ chữ vừa chọn để bé thử lại.
- Nút loa phát trọn câu lệnh rồi phát âm chữ mẫu. Màn phần thưởng dùng thoại phần thưởng thay cho câu của Hồ Băng.

# Vương quốc Tuyết v2.9.6

- Làm nổi bật chữ đang học/đang ôn ngay trong câu dẫn; chữ có kích thước lớn, màu riêng và hiệu ứng nảy nhẹ để bé dễ đối chiếu.
- Mini-game Tìm chữ hiển thị một thẻ chữ mục tiêu thật lớn trước các đáp án.
- Sticker chữ cái đã biến thành đồ trang trí thật: học chữ sẽ mở khóa vật phẩm để đặt trong Cảnh của bé.
- Thêm ba cảnh mới: Lâu đài Băng, Bãi biển Kẹo và Vườn Ngôi Sao. Mỗi cảnh có bộ sticker khởi đầu khác nhau.
- Sticker trong cảnh có thể được chọn, kéo thả, di chuyển, thu nhỏ hoặc phóng to; bố cục và kích thước được lưu lại.
- Mở hộp quà đưa bé trực tiếp đến một cảnh có vật phẩm quà mới.

# Vương quốc Tuyết v2.9.5

- Thay cơ chế “thắp sáng ngọn đèn” bằng **Kho báu của bé**: hoàn thành chữ mới nhận 3 sao và sticker chữ cái.
- Thêm hộp quà bất ngờ tại mốc 5, 10, 15, 20, 25 và đủ 29 chữ: sticker, vương miện, bạn Thỏ Tuyết, hình nền, truyện ngắn và huy hiệu.
- Thêm kho lưu sticker/quà trong khu vực của bé; không có mua sắm hay phần thưởng trả phí.
- Góc phụ huynh hiển thị sao, quà đã mở và cho phép chọn gợi ý quà ngoài đời phù hợp.
- iOS có màn Kho báu, hộp quà ngay sau khi hoàn thành mốc và lưu tiến độ ngoại tuyến.


- Đồng bộ một ví dụ chuẩn duy nhất cho mỗi chữ trên bảng chữ, màn bài học, trò chơi và thoại; không còn trường hợp ngoài là quả táo nhưng trong bài là quả cam.
- Sửa phát âm chữ K thành “âm ka” ở toàn bộ câu dẫn, nút phát lại và trò chơi.
- Đọc mẫu được định nhịp chính xác: “Âm …” ba lần, cách nhau 2 giây; sau lượt thứ ba nghỉ 2 giây rồi mới hỏi về hình.
- Đồng bộ dữ liệu iOS với Android và tiếp tục dùng Bundle ID ESign `A4.alexd.ios.beta`.

- Tạo lại 377 đoạn thoại bằng một giọng nữ miền Nam thống nhất và đọc trọn câu, không còn ghép các mảnh âm thanh gây khựng.
- Dùng bảng âm vị tiếng Việt độc lập với ký tự hiển thị: B đọc “bờ”, Ă đọc “á”; không còn nguy cơ TTS đọc B theo tiếng Anh.
- Chuẩn hóa âm học vần: K “cờ”, P “pờ”, Q “quờ”, Y “i”.
- Câu mẫu mới có nhịp nghỉ và ngữ điệu tự nhiên: đọc âm ba lần, đặt câu hỏi rồi mới giới thiệu hình.
- Bỏ kéo chậm âm thanh bằng Android để giữ nguyên cao độ và ngữ điệu của bản thu.
- Đã kiểm thử mở bài B và Ă trên Android 15; phát âm thanh thành công và không có `FATAL EXCEPTION`.

- Sửa đúng nguyên nhân khiến app đóng ngay khi mở “Học chữ”: ví dụ “cái khăn” của chữ Ă không có bitmap riêng nhưng giao diện cũ vẫn cố đọc `card-1.webp`.
- Bảng chữ giờ tự động dùng hình bitmap sắc nét khi có và dùng emoji an toàn khi chưa có ảnh riêng.
- Đã chạy kiểm thử thật trên Android 15: mở “Học chữ”, hiển thị đủ bảng chữ và mở bài chữ A thành công, không có `FATAL EXCEPTION`.

- Sửa lỗi ứng dụng bị đóng đột ngột khi chạm vào một chữ để bắt đầu bài học trên một số thiết bị Android.
- Bộ phát âm thanh giờ tự động dùng tốc độ gốc nếu thiết bị không hỗ trợ thay đổi tốc độ MP3.
- Bảo vệ quá trình bắt đầu và giải phóng âm thanh để lỗi codec của thiết bị không làm đóng ứng dụng.
- Giữ nguyên toàn bộ câu chuyển bài và cách phát âm chữ cái đã sửa ở bản 2.9.0.

- Sửa toàn bộ câu chuyển bài để chữ cái được phát âm bằng clip chuẩn riêng, không còn để TTS tự đoán ký tự Ă, Â, Đ và các chữ khác.
- Đổi ví dụ chính của chữ Ă thành “cái khăn” và đồng bộ hình, từ, câu mẫu.
- Cải thiện trình tự học và ôn tập 29 chữ cái tiếng Việt.
- Thoại dẫn tự nhiên, đa dạng theo phiên học với giọng nữ miền Nam.
- Đọc mẫu “Âm A” ba lần và giới thiệu từ minh họa rõ ràng.
- Khóa mini-game cho đến khi bé hoàn thành phần nghe mẫu.
- Thêm hiệu ứng phép thuật, gợi ý thông minh và chuỗi trả lời đúng.
- Cải thiện giao diện responsive, góc phụ huynh và các module trò chơi.

SHA-256 APK: `8bed30756788f4e75e96ae491c49734ceb43b614cff01f0231ab1d3827865481`
