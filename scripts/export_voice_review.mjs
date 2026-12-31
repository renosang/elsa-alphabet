import fs from 'fs';

const m = JSON.parse(fs.readFileSync('scripts/audio_manifest_full.json', 'utf8'));
const byId = Object.fromEntries(m.clips.map(c => [c.id, c]));

const lines = [];
lines.push('# Kịch bản Âm thanh Toàn Ứng dụng — Làng Chibi Chữ & Số (Bản Review từng Module)');
lines.push('');
lines.push('> Tài liệu xuất toàn bộ văn bản sẽ đưa vào **Gemini 2.5 TTS** để bạn duyệt, sửa câu chữ hoặc đánh dấu bỏ bớt trước khi tạo file thực (tiết kiệm tối đa chi phí API và dung lượng APK).');
lines.push('> - **Cô giáo miền Nam (`Aoede`)**: Đọc chậm rãi, tròn vành rõ chữ (âm mẫu, từ vựng, số đếm, phép tính).');
lines.push('> - **Trợ giảng Cáo Nhỏ / Bé Thỏ (`Leda`)**: Giọng miền Nam vui tươi, ấm áp dẫn dắt & cổ vũ bé.');
lines.push('');
lines.push('---');
lines.push('');
lines.push('## Tóm tắt Rà soát & Tối ưu Chi phí');
lines.push('');
lines.push('| Module / Phần | Bản đầy đủ (566 file) | Bản tinh gọn đề xuất (~388 file) | Cách tiết kiệm không ảnh hưởng UX |');
lines.push('| --- | ---: | ---: | --- |');
lines.push('| **Phần 1** · Trang chủ & Trợ giảng Cáo Nhỏ | 19 | 12 | Gộp các câu chào/khen trùng ý |');
lines.push('| **Phần 2** · Module 1 — Bảng 29 Chữ cái | 471 | **297** | **Cắt 174 file thừa**: Bỏ 145 file `_next0..4` lặp lại + tái sử dụng `_phoneme` thay vì tạo riêng 29 file `_letter` |');
lines.push('| **Phần 3** · Module 2 — Học từ, Chữ dễ nhầm & 5 Dấu thanh | 15 | 15 | Giữ đủ 5 mẹo chữ dễ nhầm + 5 mẹo dấu thanh + 5 câu game từ |');
lines.push('| **Phần 4** · Module 3 & 4 — Học Toán & Tính toán | 42 | 42 | Số `0–20` (21 file) + phép tính/so sánh + lời dẫn Bé Thỏ |');
lines.push('| **Phần 5** · Module 5 — Cảnh của bé & 6 Quà Chặng | 17 | 13 | Bỏ 4 `chapter_story0..3` cũ, dùng thẳng 6 lời mở khóa Vật phẩm Vườn |');
lines.push('| **Phần 6** · Module 6 — Vẽ Sáng tạo & Tập viết tay | 2 | 4 | Thêm 2 câu hướng dẫn & khen khi tô màu tranh |');
lines.push('| **TỔNG CỘNG** | **566 file** | **~383 file** | **Tiết kiệm ~32% chi phí & nhẹ hơn cho APK, vẫn đủ 100% 6 Module** |');
lines.push('');

function renderTable(title, desc, ids) {
  lines.push('---');
  lines.push('');
  lines.push(`## ${title}`);
  if (desc) { lines.push(''); lines.push(desc); }
  lines.push('');
  lines.push('| STT | Mã file (`.mp3`) | Nhân vật | Nội dung đọc (có thể sửa trực tiếp) |');
  lines.push('| ---: | --- | --- | --- |');
  let i = 1;
  for (const id of ids) {
    const c = byId[id];
    if (!c) continue;
    const role = c.voice === 'teacher_south' ? 'Cô giáo (`Aoede`)' : 'Cáo Nhỏ (`Leda`)';
    lines.push(`| ${i++} | \`${c.id}\` | ${role} | ${c.text} |`);
  }
  lines.push('');
}

renderTable(
  'Phần 1 · Trang chủ & Trợ giảng Cáo Nhỏ (Home & Coach)',
  'Lời chào khi mở app, lời khen chung, nhắc bé bấm loa khi khựng lại, và nhắc nghỉ bảo vệ mắt.',
  ['world_welcome','home','mentor_home','coach_welcome_0','coach_welcome_1','coach_welcome_2',
   'praise_correct0','praise_correct1','praise_correct2','praise_streak3',
   'praise_wrong0','praise_wrong1','praise_wrong2','praise_fox_0','praise_fox_1','praise_fox_2',
   'nudge_idle_0','nudge_idle_1','coach_rest_eyes']
);

lines.push('---');
lines.push('');
lines.push('## Phần 2 · Module 1 — Bảng 29 Chữ cái (Học mới, Ôn tập & Tìm chữ)');
lines.push('');
lines.push('### 2A. Câu dùng chung trong Bài học (7 file)');
lines.push('');
lines.push('| STT | Mã file | Nhân vật | Nội dung đọc |');
lines.push('| ---: | --- | --- | --- |');
['study_ready','study_listen_choose','study_stay','found','celebrate','coach_fast_review','coach_word_bridge'].forEach((id, idx) => {
  const c = byId[id];
  if (c) lines.push(`| ${idx + 1} | \`${c.id}\` | Cáo Nhỏ (\`Leda\`) | ${c.text} |`);
});
lines.push('');
lines.push('### 2B. Chi tiết 29 Chữ cái (Âm mẫu · Từ vựng · Câu dẫn Ví dụ · Mời tìm · Phản hồi chọn sai)');
lines.push('');
lines.push('> **Gợi ý tiết kiệm**: Giữ 10 file cốt lõi/chữ (`_phoneme`, `_word0`, `_word1`, `_sample0`, `_sample1`, `_intro`, `_review`, `_pick`, `_bridge`, `wrong_<key>`). Cắt bỏ 145 file `_next0..4` lặp lại & 29 file `_letter` trùng với `_phoneme` → **tiết kiệm ngay 174 file**!');
lines.push('');
lines.push('| Chữ | `_phoneme` (Cô giáo) | `_word0` / `_word1` (Cô giáo) | `_sample0` (Câu dẫn Ví dụ 1) | `_pick` (Mời tìm) | `wrong_<key>` (Chọn sai) |');
lines.push('| :---: | --- | --- | --- | --- | --- |');
const keys = ['a','aw','aa','b','c','d','dd','e','ee','g','h','i','k','l','m','n','o','oo','ow','p','q','r','s','t','u','uw','v','x','y'];
const labels = ['A','Ă','Â','B','C','D','Đ','E','Ê','G','H','I','K','L','M','N','O','Ô','Ơ','P','Q','R','S','T','U','Ư','V','X','Y'];
keys.forEach((k, idx) => {
  lines.push(`| **${labels[idx]}** (\`${k}\`) | ${byId[k+'_phoneme'].text} | ${byId[k+'_word0'].text} / ${byId[k+'_word1'].text} | ${byId[k+'_sample0'].text} | ${byId[k+'_pick'].text} | ${byId['wrong_'+k].text} |`);
});
lines.push('');
lines.push('> **Mẫu 4 file còn lại của mỗi chữ**:');
lines.push('> - `_sample1`: *"Đố bé âm `<âm>` có trong từ nào nè? Đó là từ `<word1>`!"* (Ví dụ chữ **Ă**: *"Đố bé âm á có trong từ nào nè? Đó là từ mặt trăng!"*)');
lines.push('> - `_intro`: *"Chào bé! Hôm nay mình cùng làm quen với chữ `<âm>` nhé!"*');
lines.push('> - `_review`: *"Mình cùng ôn nhanh lại chữ `<âm>` nhé bé!"*');
lines.push('> - `_bridge`: *"Giỏi quá! Tiếp theo mình cùng khám phá chữ `<âm>` nha!"*');
lines.push('');

renderTable(
  'Phần 3 · Module 2 — Học từ, Chữ dễ nhầm & 5 Dấu thanh',
  'Lời dẫn game Nối chữ / Điền chữ / Hái sao và bộ mẹo sư phạm phân biệt chữ dễ nhầm + 5 dấu thanh cho bé 5–10 tuổi.',
  ['world_pairs','world_fill','world_words','world_hint','world_hint_fill',
   'hint_o_oo_ow','hint_a_aw_aa','hint_d_dd','hint_e_ee','hint_u_uw',
   'hint_tone_sac','hint_tone_huyen','hint_tone_hoi','hint_tone_nga','hint_tone_nang']
);

renderTable(
  'Phần 4 · Module 3 & 4 — Học Toán & Game Tính toán (Bé Thỏ & Cô giáo)',
  'Số đếm 0–20, từ khóa phép tính cộng/trừ/so sánh và lời dẫn/gợi ý trực quan của Bé Thỏ.',
  ['game_count','game_compare','game_pattern','game_odd','game_memory','game_correct','game_try','game_hint','game_pair','game_more_pair','game_complete',
   'math_plus','math_minus','math_equals_ask','math_compare_ask','math_lt','math_gt','math_eq','math_hint_count','math_hint_add','math_hint_sub',
   'num_0','num_1','num_2','num_3','num_4','num_5','num_6','num_7','num_8','num_9','num_10',
   'num_11','num_12','num_13','num_14','num_15','num_16','num_17','num_18','num_19','num_20']
);

renderTable(
  'Phần 5 · Module 5 — Cảnh của bé & Chúc mừng Mở khóa 6 Quà Chặng',
  'Hướng dẫn đặt vật phẩm trong Khu Vườn Chibi và 6 lời chúc mừng riêng khi mở từng món quà cuối chặng.',
  ['world_scene','world_scene_pick','world_pick_place','world_scene_placed','gift_celebrate','world_reward','chapter_done',
   'chapter_story0','chapter_story1','chapter_story2','chapter_story3',
   'unlock_1_mushroom','unlock_2_rainbow','unlock_3_sheep','unlock_4_duckpond','unlock_5_swing','unlock_6_startree']
);

renderTable(
  'Phần 6 · Module 6 — Vẽ Sáng tạo & Tập viết tay',
  'Lời hướng dẫn và khen ngợi khi bé dùng ngón tay tô nét chữ hoặc tô màu tranh.',
  ['coach_trace_intro','coach_trace_great']
);

fs.writeFileSync('docs/VOICE_SCRIPT_REVIEW.md', lines.join('\n'), 'utf8');
console.log(`Exported docs/VOICE_SCRIPT_REVIEW.md (${lines.length} lines)`);
