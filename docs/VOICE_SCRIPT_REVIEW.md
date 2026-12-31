# Kịch bản Âm thanh Toàn Ứng dụng — Làng Chibi Chữ & Số (Bản Review từng Module)

> Tài liệu xuất toàn bộ văn bản sẽ đưa vào **Gemini 2.5 TTS** để bạn duyệt, sửa câu chữ hoặc đánh dấu bỏ bớt trước khi tạo file thực (tiết kiệm tối đa chi phí API và dung lượng APK).
> - **Cô giáo miền Nam (`Aoede`)**: Đọc chậm rãi, tròn vành rõ chữ (âm mẫu, từ vựng, số đếm, phép tính).
> - **Trợ giảng Cáo Nhỏ / Bé Thỏ (`Leda`)**: Giọng miền Nam vui tươi, ấm áp dẫn dắt & cổ vũ bé.

---

## Tóm tắt Rà soát & Tối ưu Chi phí

| Module / Phần | Bản đầy đủ (566 file) | Bản tinh gọn đề xuất (~388 file) | Cách tiết kiệm không ảnh hưởng UX |
| --- | ---: | ---: | --- |
| **Phần 1** · Trang chủ & Trợ giảng Cáo Nhỏ | 19 | 12 | Gộp các câu chào/khen trùng ý |
| **Phần 2** · Module 1 — Bảng 29 Chữ cái | 471 | **297** | **Cắt 174 file thừa**: Bỏ 145 file `_next0..4` lặp lại + tái sử dụng `_phoneme` thay vì tạo riêng 29 file `_letter` |
| **Phần 3** · Module 2 — Học từ, Chữ dễ nhầm & 5 Dấu thanh | 15 | 15 | Giữ đủ 5 mẹo chữ dễ nhầm + 5 mẹo dấu thanh + 5 câu game từ |
| **Phần 4** · Module 3 & 4 — Học Toán & Tính toán | 42 | 42 | Số `0–20` (21 file) + phép tính/so sánh + lời dẫn Bé Thỏ |
| **Phần 5** · Module 5 — Cảnh của bé & 6 Quà Chặng | 17 | 13 | Bỏ 4 `chapter_story0..3` cũ, dùng thẳng 6 lời mở khóa Vật phẩm Vườn |
| **Phần 6** · Module 6 — Vẽ Sáng tạo & Tập viết tay | 2 | 4 | Thêm 2 câu hướng dẫn & khen khi tô màu tranh |
| **TỔNG CỘNG** | **566 file** | **~383 file** | **Tiết kiệm ~32% chi phí & nhẹ hơn cho APK, vẫn đủ 100% 6 Module** |

---

## Phần 1 · Trang chủ & Trợ giảng Cáo Nhỏ (Home & Coach)

Lời chào khi mở app, lời khen chung, nhắc bé bấm loa khi khựng lại, và nhắc nghỉ bảo vệ mắt.

| STT | Mã file (`.mp3`) | Nhân vật | Nội dung đọc (có thể sửa trực tiếp) |
| ---: | --- | --- | --- |
| 1 | `world_welcome` | Cáo Nhỏ (`Leda`) | Chào bé đến với Làng Chibi! Hôm nay mình cùng học và sưu tầm quà cho Khu Vườn nhé! |
| 2 | `home` | Cáo Nhỏ (`Leda`) | Con muốn chọn chữ nào trong Bảng 29 chữ cái nào? |
| 3 | `mentor_home` | Cáo Nhỏ (`Leda`) | Cáo Nhỏ ở đây nè! Con bấm vào chữ cái hoặc trò chơi để mình cùng khám phá nha! |
| 4 | `coach_welcome_0` | Cáo Nhỏ (`Leda`) | Chào bé đến với Làng Chibi! Hôm nay mình cùng khám phá một nhiệm vụ nhỏ nhé! |
| 5 | `coach_welcome_1` | Cáo Nhỏ (`Leda`) | Cáo Nhỏ chờ bé nãy giờ rồi! Mình bắt đầu học và sưu tầm quà cho Khu Vườn nha! |
| 6 | `coach_welcome_2` | Cáo Nhỏ (`Leda`) | Sẵn sàng chưa nào? Chỉ cần vài phút thôi là bé lại mở thêm món quà mới đó! |
| 7 | `praise_correct0` | Cáo Nhỏ (`Leda`) | Giỏi quá! Chính xác luôn! |
| 8 | `praise_correct1` | Cáo Nhỏ (`Leda`) | Cáo Nhỏ vỗ tay khen bé nè! Đúng rồi! |
| 9 | `praise_correct2` | Cáo Nhỏ (`Leda`) | Siêu quá đi! Bé nhận ra nhanh thật đó! |
| 10 | `praise_streak3` | Cáo Nhỏ (`Leda`) | Đỉnh quá! Bé trả lời đúng ba câu liên tiếp luôn rồi! |
| 11 | `praise_wrong0` | Cáo Nhỏ (`Leda`) | Suýt đúng rồi! Bé nhìn kỹ lại một chút rồi thử lại nha! |
| 12 | `praise_wrong1` | Cáo Nhỏ (`Leda`) | Không sao đâu nè, mình thử lại lần nữa nhé bé! |
| 13 | `praise_wrong2` | Cáo Nhỏ (`Leda`) | Gần đúng rồi đó, con nghe lại rồi chọn nha! |
| 14 | `praise_fox_0` | Cáo Nhỏ (`Leda`) | Cáo Nhỏ vỗ tay khen bé nè! Chính xác luôn! |
| 15 | `praise_fox_1` | Cáo Nhỏ (`Leda`) | Quá siêu! Bé nhận ra nhanh thật đó! |
| 16 | `praise_fox_2` | Cáo Nhỏ (`Leda`) | Đúng rồi! Tặng bé thêm ngôi sao lấp lánh nha! |
| 17 | `nudge_idle_0` | Cáo Nhỏ (`Leda`) | Bé bấm vào nút loa màu xanh để nghe lại nhé! |
| 18 | `nudge_idle_1` | Cáo Nhỏ (`Leda`) | Cáo Nhỏ đang đợi bé chạm vào đáp án đúng đó! |
| 19 | `coach_rest_eyes` | Cáo Nhỏ (`Leda`) | Bé học chăm chỉ lắm rồi! Mình cho mắt nghỉ ngơi một chút rồi mai học tiếp nhé! |

---

## Phần 2 · Module 1 — Bảng 29 Chữ cái (Học mới, Ôn tập & Tìm chữ)

### 2A. Câu dùng chung trong Bài học (7 file)

| STT | Mã file | Nhân vật | Nội dung đọc |
| ---: | --- | --- | --- |
| 1 | `study_ready` | Cáo Nhỏ (`Leda`) | Giỏi quá! Con bấm Bắt đầu chơi để tìm chữ nhé! |
| 2 | `study_listen_choose` | Cáo Nhỏ (`Leda`) | Con lắng nghe kỹ rồi chọn đúng chữ nhé! |
| 3 | `study_stay` | Cáo Nhỏ (`Leda`) | Mình cùng nghe lại một lần nữa nha bé! |
| 4 | `found` | Cáo Nhỏ (`Leda`) | Đúng rồi! Bé tìm chuẩn quá đi thôi! |
| 5 | `celebrate` | Cáo Nhỏ (`Leda`) | Hoan hô! Bé hoàn thành bài học xuất sắc luôn! |
| 6 | `coach_fast_review` | Cáo Nhỏ (`Leda`) | Chữ này bé học rồi nè! Nghe lại một lượt là chơi trò chơi được ngay nhé! |
| 7 | `coach_word_bridge` | Cáo Nhỏ (`Leda`) | Đố bé biết âm vừa rồi có trong từ nào nhỉ? Mình cùng nghe tên hình nhé! |

### 2B. Chi tiết 29 Chữ cái (Âm mẫu · Từ vựng · Câu dẫn Ví dụ · Mời tìm · Phản hồi chọn sai)

> **Gợi ý tiết kiệm**: Giữ 10 file cốt lõi/chữ (`_phoneme`, `_word0`, `_word1`, `_sample0`, `_sample1`, `_intro`, `_review`, `_pick`, `_bridge`, `wrong_<key>`). Cắt bỏ 145 file `_next0..4` lặp lại & 29 file `_letter` trùng với `_phoneme` → **tiết kiệm ngay 174 file**!

| Chữ | `_phoneme` (Cô giáo) | `_word0` / `_word1` (Cô giáo) | `_sample0` (Câu dẫn Ví dụ 1) | `_pick` (Mời tìm) | `wrong_<key>` (Chọn sai) |
| :---: | --- | --- | --- | --- | --- |
| **A** (`a`) | Âm a. | quả táo. / quả cam. | Đố bé âm a có trong từ nào nè? Đó là từ quả táo! | Con tìm âm a nào! | Chữ này là âm a rồi. Suýt đúng rồi, con thử lại nhé! |
| **Ă** (`aw`) | Âm á. | cái khăn. / mặt trăng. | Đố bé âm á có trong từ nào nè? Đó là từ cái khăn! | Con tìm âm á nào! | Chữ này là âm á rồi. Suýt đúng rồi, con thử lại nhé! |
| **Â** (`aa`) | Âm ớ. | cái cân. / sân chơi. | Đố bé âm ớ có trong từ nào nè? Đó là từ cái cân! | Con tìm âm ớ nào! | Chữ này là âm ớ rồi. Suýt đúng rồi, con thử lại nhé! |
| **B** (`b`) | Âm bờ. | bánh mì. / quả bóng. | Đố bé âm bờ có trong từ nào nè? Đó là từ bánh mì! | Con tìm âm bờ nào! | Chữ này là âm bờ rồi. Suýt đúng rồi, con thử lại nhé! |
| **C** (`c`) | Âm cờ. | con cá. / con cáo. | Đố bé âm cờ có trong từ nào nè? Đó là từ con cá! | Con tìm âm cờ nào! | Chữ này là âm cờ rồi. Suýt đúng rồi, con thử lại nhé! |
| **D** (`d`) | Âm dờ. | quả dừa. / con dê. | Đố bé âm dờ có trong từ nào nè? Đó là từ quả dừa! | Con tìm âm dờ nào! | Chữ này là âm dờ rồi. Suýt đúng rồi, con thử lại nhé! |
| **Đ** (`dd`) | Âm đờ. | cái đèn. / đôi đũa. | Đố bé âm đờ có trong từ nào nè? Đó là từ cái đèn! | Con tìm âm đờ nào! | Chữ này là âm đờ rồi. Suýt đúng rồi, con thử lại nhé! |
| **E** (`e`) | Âm e. | xe đạp. / cái kẹo. | Đố bé âm e có trong từ nào nè? Đó là từ xe đạp! | Con tìm âm e nào! | Chữ này là âm e rồi. Suýt đúng rồi, con thử lại nhé! |
| **Ê** (`ee`) | Âm ê. | con dê. / cái ghế. | Đố bé âm ê có trong từ nào nè? Đó là từ con dê! | Con tìm âm ê nào! | Chữ này là âm ê rồi. Suýt đúng rồi, con thử lại nhé! |
| **G** (`g`) | Âm gờ. | con gà. / con gấu. | Đố bé âm gờ có trong từ nào nè? Đó là từ con gà! | Con tìm âm gờ nào! | Chữ này là âm gờ rồi. Suýt đúng rồi, con thử lại nhé! |
| **H** (`h`) | Âm hờ. | bông hoa. / cái hộp. | Đố bé âm hờ có trong từ nào nè? Đó là từ bông hoa! | Con tìm âm hờ nào! | Chữ này là âm hờ rồi. Suýt đúng rồi, con thử lại nhé! |
| **I** (`i`) | Âm i. | cái kim. / bút chì. | Đố bé âm i có trong từ nào nè? Đó là từ cái kim! | Con tìm âm i nào! | Chữ này là âm i rồi. Suýt đúng rồi, con thử lại nhé! |
| **K** (`k`) | Âm ca. | thước kẻ. / cái kéo. | Đố bé âm ca có trong từ nào nè? Đó là từ thước kẻ! | Con tìm âm ca nào! | Chữ này là âm ca rồi. Suýt đúng rồi, con thử lại nhé! |
| **L** (`l`) | Âm lờ. | quả lê. / con lợn. | Đố bé âm lờ có trong từ nào nè? Đó là từ quả lê! | Con tìm âm lờ nào! | Chữ này là âm lờ rồi. Suýt đúng rồi, con thử lại nhé! |
| **M** (`m`) | Âm mờ. | con mèo. / con mực. | Đố bé âm mờ có trong từ nào nè? Đó là từ con mèo! | Con tìm âm mờ nào! | Chữ này là âm mờ rồi. Suýt đúng rồi, con thử lại nhé! |
| **N** (`n`) | Âm nờ. | cái nón. / quả na. | Đố bé âm nờ có trong từ nào nè? Đó là từ cái nón! | Con tìm âm nờ nào! | Chữ này là âm nờ rồi. Suýt đúng rồi, con thử lại nhé! |
| **O** (`o`) | Âm o. Ò ó o. Âm o. | con ong. / con bò. | Đố bé âm o tròn có trong từ nào nè? Đó là từ con ong! | Con tìm âm o tròn nào! | Chữ này là âm o tròn rồi. Suýt đúng rồi, con thử lại nhé! |
| **Ô** (`oo`) | Âm ô. | cái ô. / con ốc. | Đố bé âm ô có trong từ nào nè? Đó là từ cái ô! | Con tìm âm ô nào! | Chữ này là âm ô rồi. Suýt đúng rồi, con thử lại nhé! |
| **Ơ** (`ow`) | Âm ơ. | quả mơ. / quả bơ. | Đố bé âm ơ có trong từ nào nè? Đó là từ quả mơ! | Con tìm âm ơ nào! | Chữ này là âm ơ rồi. Suýt đúng rồi, con thử lại nhé! |
| **P** (`p`) | Âm pờ. | viên pin. / đèn pin. | Đố bé âm pờ có trong từ nào nè? Đó là từ viên pin! | Con tìm âm pờ nào! | Chữ này là âm pờ rồi. Suýt đúng rồi, con thử lại nhé! |
| **Q** (`q`) | Âm quờ. | cái quạt. / quả quýt. | Đố bé âm quờ có trong từ nào nè? Đó là từ cái quạt! | Con tìm âm quờ nào! | Chữ này là âm quờ rồi. Suýt đúng rồi, con thử lại nhé! |
| **R** (`r`) | Âm rờ. | con rắn. / củ cà rốt. | Đố bé âm rờ có trong từ nào nè? Đó là từ con rắn! | Con tìm âm rờ nào! | Chữ này là âm rờ rồi. Suýt đúng rồi, con thử lại nhé! |
| **S** (`s`) | Âm sờ. | ngôi sao. / hoa sen. | Đố bé âm sờ có trong từ nào nè? Đó là từ ngôi sao! | Con tìm âm sờ nào! | Chữ này là âm sờ rồi. Suýt đúng rồi, con thử lại nhé! |
| **T** (`t`) | Âm tờ. | con tôm. / con thỏ. | Đố bé âm tờ có trong từ nào nè? Đó là từ con tôm! | Con tìm âm tờ nào! | Chữ này là âm tờ rồi. Suýt đúng rồi, con thử lại nhé! |
| **U** (`u`) | Âm u. | ống hút. / cái lu. | Đố bé âm u có trong từ nào nè? Đó là từ ống hút! | Con tìm âm u nào! | Chữ này là âm u rồi. Suýt đúng rồi, con thử lại nhé! |
| **Ư** (`uw`) | Âm ư. | con cừu. / sư tử. | Đố bé âm ư có trong từ nào nè? Đó là từ con cừu! | Con tìm âm ư nào! | Chữ này là âm ư rồi. Suýt đúng rồi, con thử lại nhé! |
| **V** (`v`) | Âm vờ. | cuộn vải. / con vịt. | Đố bé âm vờ có trong từ nào nè? Đó là từ cuộn vải! | Con tìm âm vờ nào! | Chữ này là âm vờ rồi. Suýt đúng rồi, con thử lại nhé! |
| **X** (`x`) | Âm xờ. | máy xúc. / xích đu. | Đố bé âm xờ có trong từ nào nè? Đó là từ máy xúc! | Con tìm âm xờ nào! | Chữ này là âm xờ rồi. Suýt đúng rồi, con thử lại nhé! |
| **Y** (`y`) | Âm i dài. | y tá. / chim yến. | Đố bé âm i dài có trong từ nào nè? Đó là từ y tá! | Con tìm âm i dài nào! | Chữ này là âm i dài rồi. Suýt đúng rồi, con thử lại nhé! |

> **Mẫu 4 file còn lại của mỗi chữ**:
> - `_sample1`: *"Đố bé âm `<âm>` có trong từ nào nè? Đó là từ `<word1>`!"* (Ví dụ chữ **Ă**: *"Đố bé âm á có trong từ nào nè? Đó là từ mặt trăng!"*)
> - `_intro`: *"Chào bé! Hôm nay mình cùng làm quen với chữ `<âm>` nhé!"*
> - `_review`: *"Mình cùng ôn nhanh lại chữ `<âm>` nhé bé!"*
> - `_bridge`: *"Giỏi quá! Tiếp theo mình cùng khám phá chữ `<âm>` nha!"*

---

## Phần 3 · Module 2 — Học từ, Chữ dễ nhầm & 5 Dấu thanh

Lời dẫn game Nối chữ / Điền chữ / Hái sao và bộ mẹo sư phạm phân biệt chữ dễ nhầm + 5 dấu thanh cho bé 5–10 tuổi.

| STT | Mã file (`.mp3`) | Nhân vật | Nội dung đọc (có thể sửa trực tiếp) |
| ---: | --- | --- | --- |
| 1 | `world_pairs` | Cáo Nhỏ (`Leda`) | Mình cùng chơi nối chữ hoa với chữ thường nha bé! |
| 2 | `world_fill` | Cáo Nhỏ (`Leda`) | Đố bé tìm đúng chữ còn thiếu để ghép thành từ hoàn chỉnh nhé! |
| 3 | `world_words` | Cáo Nhỏ (`Leda`) | Nghe tên hình thật kỹ rồi chạm vào ngôi sao chứa chữ đúng nha! |
| 4 | `world_hint` | Cáo Nhỏ (`Leda`) | Cáo Nhỏ gợi ý nè: bé nhìn kỹ hình và nghe lại âm thanh nhé! |
| 5 | `world_hint_fill` | Cáo Nhỏ (`Leda`) | Bé nghe lại từ này để tìm chữ còn thiếu nha! |
| 6 | `hint_o_oo_ow` | Cáo Nhỏ (`Leda`) | Mẹo nhỏ nè: chữ O tròn như quả trứng, chữ Ô đội chiếc mũ nhỏ, còn chữ Ơ có chiếc râu xinh nhé! |
| 7 | `hint_a_aw_aa` | Cáo Nhỏ (`Leda`) | Bé nhìn kỹ nhé: chữ A không có mũ, chữ Ă có mặt trăng nhỏ, còn chữ Â đội chiếc mũ nhọn! |
| 8 | `hint_d_dd` | Cáo Nhỏ (`Leda`) | Chữ D không có gạch ngang, còn chữ Đ có một nét gạch ngang ở thân đó bé! |
| 9 | `hint_e_ee` | Cáo Nhỏ (`Leda`) | Chữ E không có mũ, còn chữ Ê đội thêm chiếc mũ xinh ở trên đầu nhé! |
| 10 | `hint_u_uw` | Cáo Nhỏ (`Leda`) | Chữ U trơn láng, còn chữ Ư có thêm chiếc râu nhỏ bên phải nè! |
| 11 | `hint_tone_sac` | Cáo Nhỏ (`Leda`) | Dấu sắc đi lên cao, đọc nghe thật sắc nét nhé bé! |
| 12 | `hint_tone_huyen` | Cáo Nhỏ (`Leda`) | Dấu huyền đi xuống thấp, đọc nhẹ nhàng trầm xuống nha! |
| 13 | `hint_tone_hoi` | Cáo Nhỏ (`Leda`) | Dấu hỏi giống như chiếc móc nhỏ, đọc hơi uốn giọng lên nhé! |
| 14 | `hint_tone_nga` | Cáo Nhỏ (`Leda`) | Dấu ngã cong như làn sóng, đọc ngắt nhẹ rồi lên cao nè! |
| 15 | `hint_tone_nang` | Cáo Nhỏ (`Leda`) | Dấu nặng là một chấm tròn nằm dưới chân chữ đó bé! |

---

## Phần 4 · Module 3 & 4 — Học Toán & Game Tính toán (Bé Thỏ & Cô giáo)

Số đếm 0–20, từ khóa phép tính cộng/trừ/so sánh và lời dẫn/gợi ý trực quan của Bé Thỏ.

| STT | Mã file (`.mp3`) | Nhân vật | Nội dung đọc (có thể sửa trực tiếp) |
| ---: | --- | --- | --- |
| 1 | `game_count` | Cáo Nhỏ (`Leda`) | Bé Thỏ đố con: chạm vào từng khối để đếm rồi chọn số đúng nhé! |
| 2 | `game_compare` | Cáo Nhỏ (`Leda`) | Bé Thỏ hỏi nè: bên nào có nhiều khối hơn? Con chọn dấu bé hơn, bằng nhau hay lớn hơn nhé! |
| 3 | `game_pattern` | Cáo Nhỏ (`Leda`) | Bé nhìn quy luật dãy hình rồi chọn hình đứng tiếp theo nhé! |
| 4 | `game_odd` | Cáo Nhỏ (`Leda`) | Tinh mắt tìm xem hình nào khác với các hình còn lại nha bé! |
| 5 | `game_memory` | Cáo Nhỏ (`Leda`) | Mình cùng lật các thẻ để tìm hai hình giống nhau nhé! |
| 6 | `game_correct` | Cáo Nhỏ (`Leda`) | Chính xác luôn! Bé Thỏ khen con giỏi quá! |
| 7 | `game_try` | Cáo Nhỏ (`Leda`) | Chưa đúng rồi, bé đếm chậm lại một chút rồi thử lại nha! |
| 8 | `game_hint` | Cáo Nhỏ (`Leda`) | Gợi ý nhỏ nè: bé chạm vào từng hình để đếm cho thật chắc nhé! |
| 9 | `game_pair` | Cáo Nhỏ (`Leda`) | Trúng phóc! Tìm được một cặp giống nhau rồi! |
| 10 | `game_more_pair` | Cáo Nhỏ (`Leda`) | Hai hình này chưa giống nhau, bé nhớ vị trí để lật cặp khác nha! |
| 11 | `game_complete` | Cáo Nhỏ (`Leda`) | Hoan hô! Bé hoàn thành trò chơi xuất sắc quá! |
| 12 | `math_plus` | Cô giáo (`Aoede`) | cộng |
| 13 | `math_minus` | Cô giáo (`Aoede`) | trừ |
| 14 | `math_equals_ask` | Cô giáo (`Aoede`) | bằng mấy nào? |
| 15 | `math_compare_ask` | Cáo Nhỏ (`Leda`) | Bên nào có nhiều khối hơn? Bé chọn dấu bé hơn, bằng nhau hay lớn hơn nhé! |
| 16 | `math_lt` | Cô giáo (`Aoede`) | bé hơn |
| 17 | `math_gt` | Cô giáo (`Aoede`) | lớn hơn |
| 18 | `math_eq` | Cô giáo (`Aoede`) | bằng |
| 19 | `math_hint_count` | Cáo Nhỏ (`Leda`) | Bé chạm vào từng khối để đếm cùng Cáo Nhỏ nha! |
| 20 | `math_hint_add` | Cáo Nhỏ (`Leda`) | Mẹo tính nhanh: mình giữ số lớn hơn rồi đếm thêm nhé! |
| 21 | `math_hint_sub` | Cáo Nhỏ (`Leda`) | Mình bớt đi từng khối rồi đếm phần còn lại nha bé! |
| 22 | `num_0` | Cô giáo (`Aoede`) | Không |
| 23 | `num_1` | Cô giáo (`Aoede`) | Một |
| 24 | `num_2` | Cô giáo (`Aoede`) | Hai |
| 25 | `num_3` | Cô giáo (`Aoede`) | Ba |
| 26 | `num_4` | Cô giáo (`Aoede`) | Bốn |
| 27 | `num_5` | Cô giáo (`Aoede`) | Năm |
| 28 | `num_6` | Cô giáo (`Aoede`) | Sáu |
| 29 | `num_7` | Cô giáo (`Aoede`) | Bảy |
| 30 | `num_8` | Cô giáo (`Aoede`) | Tám |
| 31 | `num_9` | Cô giáo (`Aoede`) | Chín |
| 32 | `num_10` | Cô giáo (`Aoede`) | Mười |
| 33 | `num_11` | Cô giáo (`Aoede`) | Mười một |
| 34 | `num_12` | Cô giáo (`Aoede`) | Mười hai |
| 35 | `num_13` | Cô giáo (`Aoede`) | Mười ba |
| 36 | `num_14` | Cô giáo (`Aoede`) | Mười bốn |
| 37 | `num_15` | Cô giáo (`Aoede`) | Mười lăm |
| 38 | `num_16` | Cô giáo (`Aoede`) | Mười sáu |
| 39 | `num_17` | Cô giáo (`Aoede`) | Mười bảy |
| 40 | `num_18` | Cô giáo (`Aoede`) | Mười tám |
| 41 | `num_19` | Cô giáo (`Aoede`) | Mười chín |
| 42 | `num_20` | Cô giáo (`Aoede`) | Hai mươi |

---

## Phần 5 · Module 5 — Cảnh của bé & Chúc mừng Mở khóa 6 Quà Chặng

Hướng dẫn đặt vật phẩm trong Khu Vườn Chibi và 6 lời chúc mừng riêng khi mở từng món quà cuối chặng.

| STT | Mã file (`.mp3`) | Nhân vật | Nội dung đọc (có thể sửa trực tiếp) |
| ---: | --- | --- | --- |
| 1 | `world_scene` | Cáo Nhỏ (`Leda`) | Chào mừng đến Khu Vườn Chibi của bé! Chạm vào vật phẩm để trang trí theo ý thích nhé! |
| 2 | `world_scene_pick` | Cáo Nhỏ (`Leda`) | Bé chọn một món đồ xinh rồi chạm vào vị trí muốn đặt trong Khu Vườn nha! |
| 3 | `world_pick_place` | Cáo Nhỏ (`Leda`) | Bây giờ bé chạm vào chỗ đẹp nhất trong Khu Vườn để đặt món đồ này nhé! |
| 4 | `world_scene_placed` | Cáo Nhỏ (`Leda`) | Đẹp quá! Khu Vườn của bé càng lúc càng rực rỡ rồi! |
| 5 | `gift_celebrate` | Cáo Nhỏ (`Leda`) | Chúc mừng bé! Thêm một món quà xinh xắn cho Khu Vườn Chibi của bé rồi! |
| 6 | `world_reward` | Cáo Nhỏ (`Leda`) | Tuyệt vời! Bé vừa nhận được ngôi sao và quà mới cho Khu Vườn rồi! |
| 7 | `chapter_done` | Cáo Nhỏ (`Leda`) | Siêu quá! Bé đã chinh phục trọn vẹn chặng này và mở khóa vật phẩm mới! |
| 8 | `chapter_story0` | Cáo Nhỏ (`Leda`) | Chào mừng đến Đồi Nắng Mai! Hoàn thành 5 chữ đầu tiên để mở khóa Nhà Nấm Pastel nhé! |
| 9 | `chapter_story1` | Cáo Nhỏ (`Leda`) | Đây là Thung Lũng Hoa rực rỡ! Học tiếp để rước Cầu Vồng Nhỏ về Khu Vườn nha! |
| 10 | `chapter_story2` | Cáo Nhỏ (`Leda`) | Khu Rừng Xanh có Bạn Cừu Chibi đang chờ bé khám phá đó! |
| 11 | `chapter_story3` | Cáo Nhỏ (`Leda`) | Đỉnh Ngôi Sao lấp lánh! Cố lên nhà thám hiểm nhí, sắp hoàn thành hết 29 chữ rồi! |
| 12 | `unlock_1_mushroom` | Cáo Nhỏ (`Leda`) | Tuyệt vời! Bé hoàn thành chặng 1 và mở khóa Nhà Nấm Pastel cho Khu Vườn rồi! |
| 13 | `unlock_2_rainbow` | Cáo Nhỏ (`Leda`) | Hoan hô! Bé đã mở khóa Cầu Vồng Nhỏ rực rỡ cho Khu Vườn Chibi! |
| 14 | `unlock_3_sheep` | Cáo Nhỏ (`Leda`) | Giỏi quá! Bạn Cừu Chibi dễ thương đã về chơi trong Khu Vườn của bé rồi! |
| 15 | `unlock_4_duckpond` | Cáo Nhỏ (`Leda`) | Siêu quá! Bé vừa mở khóa Ao Vịt Xanh mát lành cho Khu Vườn! |
| 16 | `unlock_5_swing` | Cáo Nhỏ (`Leda`) | Xuất sắc! Đu Quay Gỗ đã sẵn sàng trong Khu Vườn Chibi rồi nè! |
| 17 | `unlock_6_startree` | Cáo Nhỏ (`Leda`) | Chúc mừng nhà thám hiểm nhí! Bé đã thuộc hết 29 chữ cái và mở khóa Cây Hoa Sao lấp lánh! |

---

## Phần 6 · Module 6 — Vẽ Sáng tạo & Tập viết tay

Lời hướng dẫn và khen ngợi khi bé dùng ngón tay tô nét chữ hoặc tô màu tranh.

| STT | Mã file (`.mp3`) | Nhân vật | Nội dung đọc (có thể sửa trực tiếp) |
| ---: | --- | --- | --- |
| 1 | `coach_trace_intro` | Cáo Nhỏ (`Leda`) | Bé dùng ngón tay tô theo nét chữ mờ cùng Cáo Nhỏ nào! |
| 2 | `coach_trace_great` | Cáo Nhỏ (`Leda`) | Bé viết đẹp quá! Nét chữ rất rõ ràng luôn! |
