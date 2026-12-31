/**
 * Builds the 100% complete, zero-legacy audio manifest (scripts/audio_manifest_full.json)
 * matching every single voice clip called by Android (MainActivity, LearningGame, WordPlay,
 * WordPlayScreen, SceneStudio), iOS, and the 3D Chibi Prototype.
 *
 * Theme: Làng Chibi Chữ & Số (Southern Vietnamese, 2 voices: teacher_south & coach_fox).
 */
import fs from 'fs';
import path from 'path';

const LESSONS = [
  { key: 'a',  u: 'A', l: 'a',  sound: 'a',   w0: 'quả táo',   w1: 'quả cam' },
  { key: 'aw', u: 'Ă', l: 'ă',  sound: 'á',   w0: 'cái khăn',  w1: 'mặt trăng' },
  { key: 'aa', u: 'Â', l: 'â',  sound: 'ớ',   w0: 'cái cân',   w1: 'sân chơi' },
  { key: 'b',  u: 'B', l: 'b',  sound: 'bờ',  w0: 'bánh mì',   w1: 'quả bóng' },
  { key: 'c',  u: 'C', l: 'c',  sound: 'cờ',  w0: 'con cá',    w1: 'con cáo' },
  { key: 'd',  u: 'D', l: 'd',  sound: 'dờ',  w0: 'quả dừa',   w1: 'con dê' },
  { key: 'dd', u: 'Đ', l: 'đ',  sound: 'đờ',  w0: 'cái đèn',   w1: 'đôi đũa' },
  { key: 'e',  u: 'E', l: 'e',  sound: 'e',   w0: 'xe đạp',    w1: 'cái kẹo' },
  { key: 'ee', u: 'Ê', l: 'ê',  sound: 'ê',   w0: 'con dê',    w1: 'cái ghế' },
  { key: 'g',  u: 'G', l: 'g',  sound: 'gờ',  w0: 'con gà',    w1: 'con gấu' },
  { key: 'h',  u: 'H', l: 'h',  sound: 'hờ',  w0: 'bông hoa',  w1: 'cái hộp' },
  { key: 'i',  u: 'I', l: 'i',  sound: 'i',   w0: 'cái kim',   w1: 'bút chì' },
  { key: 'k',  u: 'K', l: 'k',  sound: 'ca',  w0: 'thước kẻ',  w1: 'cái kéo' },
  { key: 'l',  u: 'L', l: 'l',  sound: 'lờ',  w0: 'quả lê',    w1: 'con lợn' },
  { key: 'm',  u: 'M', l: 'm',  sound: 'mờ',  w0: 'con mèo',   w1: 'con mực' },
  { key: 'n',  u: 'N', l: 'n',  sound: 'nờ',  w0: 'cái nón',   w1: 'quả na' },
  { key: 'o',  u: 'O', l: 'o',  sound: 'o tròn', w0: 'con ong', w1: 'con bò' },
  { key: 'oo', u: 'Ô', l: 'ô',  sound: 'ô',   w0: 'cái ô',     w1: 'con ốc' },
  { key: 'ow', u: 'Ơ', l: 'ơ',  sound: 'ơ',   w0: 'quả mơ',    w1: 'quả bơ' },
  { key: 'p',  u: 'P', l: 'p',  sound: 'pờ',  w0: 'viên pin',  w1: 'đèn pin' },
  { key: 'q',  u: 'Q', l: 'q',  sound: 'quờ', w0: 'cái quạt',  w1: 'quả quýt' },
  { key: 'r',  u: 'R', l: 'r',  sound: 'rờ',  w0: 'con rắn',   w1: 'củ cà rốt' },
  { key: 's',  u: 'S', l: 's',  sound: 'sờ',  w0: 'ngôi sao',  w1: 'hoa sen' },
  { key: 't',  u: 'T', l: 't',  sound: 'tờ',  w0: 'con tôm',   w1: 'con thỏ' },
  { key: 'u',  u: 'U', l: 'u',  sound: 'u',   w0: 'ống hút',   w1: 'cái lu' },
  { key: 'uw', u: 'Ư', l: 'ư',  sound: 'ư',   w0: 'con cừu',   w1: 'sư tử' },
  { key: 'v',  u: 'V', l: 'v',  sound: 'vờ',  w0: 'cuộn vải',  w1: 'con vịt' },
  { key: 'x',  u: 'X', l: 'x',  sound: 'xờ',  w0: 'máy xúc',   w1: 'xích đu' },
  { key: 'y',  u: 'Y', l: 'y',  sound: 'i dài', w0: 'y tá',    w1: 'chim yến' }
];

const clips = [];
const add = (id, relPath, voice, text, style = '') => clips.push({ id, path: relPath, voice, text, style });

// 1. Per-letter clips (29 letters)
for (const l of LESSONS) {
  const isO = l.key === 'o';
  const phonemeText = isO
    ? 'Âm o. Ò ó o. Âm o.'
    : `Âm ${l.sound}.`;

  add(`${l.key}_phoneme`, `assets/voice/${l.key}_phoneme.mp3`, 'teacher_south', phonemeText, 'Đọc thật chậm, tròn vành rõ chữ, nghỉ nhẹ cuối âm.');
  add(`${l.key}_word0`,   `assets/voice/${l.key}_word0.mp3`,   'teacher_south', `${l.w0}.`, 'Đọc rõ từng tiếng, tự nhiên, ấm áp.');
  add(`${l.key}_word1`,   `assets/voice/${l.key}_word1.mp3`,   'teacher_south', `${l.w1}.`, 'Đọc rõ từng tiếng, tự nhiên, ấm áp.');
  add(`${l.key}_sample0`, `assets/voice/${l.key}_sample0.mp3`, 'teacher_south', `Đố bé âm ${l.sound} có trong từ nào nè? Đó là từ ${l.w0}!`, 'Ngắt nhịp nhẹ trước đáp án, giọng vui tươi dẫn dắt trẻ.');
  add(`${l.key}_sample1`, `assets/voice/${l.key}_sample1.mp3`, 'teacher_south', `Đố bé âm ${l.sound} có trong từ nào nè? Đó là từ ${l.w1}!`, 'Ngắt nhịp nhẹ trước đáp án, giọng vui tươi dẫn dắt trẻ.');
  add(`${l.key}_intro`,   `assets/voice/${l.key}_intro.mp3`,   'coach_fox',     `Chào bé! Hôm nay mình cùng làm quen với chữ ${l.sound} nhé!`, 'Giọng Cáo Nhỏ vui tươi, thân thiện.');
  add(`${l.key}_review`,  `assets/voice/${l.key}_review.mp3`,  'coach_fox',     `Mình cùng ôn nhanh lại chữ ${l.sound} nhé bé!`, 'Giọng Cáo Nhỏ nhanh nhẹn, hào hứng.');
  add(`${l.key}_pick`,    `assets/voice/${l.key}_pick.mp3`,    'coach_fox',     `Con tìm âm ${l.sound} nào!`, 'Giọng vui tươi, nhấn rõ âm mục tiêu.');
  add(`${l.key}_bridge`,  `assets/voice/${l.key}_bridge.mp3`,  'coach_fox',     `Giỏi quá! Tiếp theo mình cùng khám phá chữ ${l.sound} nha!`, 'Giọng khích lệ.');
  add(`wrong_${l.key}`,   `assets/voice/wrong_${l.key}.mp3`,   'coach_fox',     `Chữ này là âm ${l.sound} rồi. Suýt đúng rồi, con thử lại nhé!`, 'Giọng dịu dàng, động viên, tuyệt đối không trách mắng.');
}

// 2. System, Quest & Game clips (100% Làng Chibi — ZERO old Snow Kingdom / Princess references!)
const systemClips = [
  ['world_welcome', 'coach_fox', 'Chào bé đến với Làng Chibi Chữ và Số! Hôm nay mình cùng học và sưu tầm quà cho Khu Vườn nhé!'],
  ['home', 'coach_fox', 'Con muốn chọn chữ nào trong Bảng 29 chữ cái nào?'],
  ['mentor_home', 'coach_fox', 'Cáo Nhỏ ở đây nè! Con bấm vào chữ cái hoặc trò chơi để mình cùng khám phá nha!'],
  ['study_ready', 'coach_fox', 'Giỏi quá! Con bấm Bắt đầu chơi để tìm chữ nhé!'],
  ['study_listen_choose', 'coach_fox', 'Con lắng nghe kỹ rồi chọn đúng chữ nhé!'],
  ['study_stay', 'coach_fox', 'Mình cùng nghe lại một lần nữa nha bé!'],
  ['found', 'coach_fox', 'Đúng rồi! Bé tìm chuẩn quá đi thôi!'],
  ['celebrate', 'coach_fox', 'Hoan hô! Bé hoàn thành bài học xuất sắc luôn!'],
  ['gift_celebrate', 'coach_fox', 'Chúc mừng bé! Thêm một món quà xinh xắn cho Khu Vườn Chibi của bé rồi!'],
  ['world_reward', 'coach_fox', 'Tuyệt vời! Bé vừa nhận được ngôi sao và quà mới cho Khu Vườn rồi!'],
  ['chapter_done', 'coach_fox', 'Siêu quá! Bé đã chinh phục trọn vẹn chặng này và mở khóa vật phẩm mới!'],
  ['chapter_story0', 'coach_fox', 'Chào mừng đến Đồi Nắng Mai! Hoàn thành 5 chữ đầu tiên để mở khóa Nhà Nấm Pastel nhé!'],
  ['chapter_story1', 'coach_fox', 'Đây là Thung Lũng Hoa rực rỡ! Học tiếp để rước Cầu Vồng Nhỏ về Khu Vườn nha!'],
  ['chapter_story2', 'coach_fox', 'Khu Rừng Xanh có Bạn Cừu Chibi đang chờ bé khám phá đó!'],
  ['chapter_story3', 'coach_fox', 'Đỉnh Ngôi Sao lấp lánh! Cố lên nhà thám hiểm nhí, sắp hoàn thành hết 29 chữ rồi!'],
  ['world_pairs', 'coach_fox', 'Mình cùng chơi nối chữ hoa với chữ thường nha bé!'],
  ['world_fill', 'coach_fox', 'Đố bé tìm đúng chữ còn thiếu để ghép thành từ hoàn chỉnh nhé!'],
  ['world_words', 'coach_fox', 'Nghe tên hình thật kỹ rồi chạm vào ngôi sao chứa chữ đúng nha!'],
  ['world_hint', 'coach_fox', 'Cáo Nhỏ gợi ý nè: bé nhìn kỹ hình và nghe lại âm thanh nhé!'],
  ['world_hint_fill', 'coach_fox', 'Bé nghe lại từ này để tìm chữ còn thiếu nha!'],
  ['praise_correct0', 'coach_fox', 'Giỏi quá! Chính xác luôn!'],
  ['praise_correct1', 'coach_fox', 'Cáo Nhỏ vỗ tay khen bé nè! Đúng rồi!'],
  ['praise_correct2', 'coach_fox', 'Siêu quá đi! Bé nhận ra nhanh thật đó!'],
  ['praise_streak3', 'coach_fox', 'Đỉnh quá! Bé trả lời đúng ba câu liên tiếp luôn rồi!'],
  ['praise_wrong0', 'coach_fox', 'Suýt đúng rồi! Bé nhìn kỹ lại một chút rồi thử lại nha!'],
  ['praise_wrong1', 'coach_fox', 'Không sao đâu nè, mình thử lại lần nữa nhé bé!'],
  ['praise_wrong2', 'coach_fox', 'Gần đúng rồi đó, con nghe lại rồi chọn nha!'],
  ['world_scene', 'coach_fox', 'Chào mừng đến Khu Vườn Chibi của bé! Chạm vào vật phẩm để trang trí theo ý thích nhé!'],
  ['world_scene_pick', 'coach_fox', 'Bé chọn một món đồ xinh rồi chạm vào vị trí muốn đặt trong Khu Vườn nha!'],
  ['world_pick_place', 'coach_fox', 'Bây giờ bé chạm vào chỗ đẹp nhất trong Khu Vườn để đặt món đồ này nhé!'],
  ['world_scene_placed', 'coach_fox', 'Đẹp quá! Khu Vườn của bé càng lúc càng rực rỡ rồi!'],
  ['game_count', 'coach_fox', 'Bé Thỏ đố con: chạm vào từng khối để đếm rồi chọn số đúng nhé!'],
  ['game_compare', 'coach_fox', 'Bé Thỏ hỏi nè: bên nào có nhiều khối hơn? Con chọn dấu bé hơn, bằng nhau hay lớn hơn nhé!'],
  ['game_pattern', 'coach_fox', 'Bé nhìn quy luật dãy hình rồi chọn hình đứng tiếp theo nhé!'],
  ['game_odd', 'coach_fox', 'Tinh mắt tìm xem hình nào khác với các hình còn lại nha bé!'],
  ['game_memory', 'coach_fox', 'Mình cùng lật các thẻ để tìm hai hình giống nhau nhé!'],
  ['game_correct', 'coach_fox', 'Chính xác luôn! Bé Thỏ khen con giỏi quá!'],
  ['game_try', 'coach_fox', 'Chưa đúng rồi, bé đếm chậm lại một chút rồi thử lại nha!'],
  ['game_hint', 'coach_fox', 'Gợi ý nhỏ nè: bé chạm vào từng hình để đếm cho thật chắc nhé!'],
  ['game_pair', 'coach_fox', 'Trúng phóc! Tìm được một cặp giống nhau rồi!'],
  ['game_more_pair', 'coach_fox', 'Hai hình này chưa giống nhau, bé nhớ vị trí để lật cặp khác nha!'],
  ['game_complete', 'coach_fox', 'Hoan hô! Bé hoàn thành trò chơi xuất sắc quá!']
];
for (const [id, voice, text] of systemClips) {
  add(id, `assets/voice/${id}.mp3`, voice, text);
}

// 3. New Coach Fox Pedagogical Hints & Math 0-20 (from audio_manifest.json)
const existingExtras = JSON.parse(fs.readFileSync(path.resolve('scripts/audio_manifest.json'), 'utf8')).clips;
for (const c of existingExtras) {
  const mappedVoice = c.voice === 'teacher_kimthanh' ? 'teacher_south' : 'coach_fox';
  add(c.id, c.path, mappedVoice, c.text);
}

const out = {
  project: 'Làng Chibi Chữ & Số',
  engine: 'gemini-2.5-flash-preview-tts',
  total_clips: clips.length,
  voices: {
    teacher_south: {
      gemini_voice: 'Aoede',
      director_prompt: 'Đọc bằng giọng nữ miền Nam Việt Nam ấm áp, dịu dàng như cô giáo mầm non đang dạy bé 5 tuổi. Tốc độ chậm rãi, tròn vành rõ chữ, phát âm chuẩn tiếng Việt, không ngân nga quá đà.'
    },
    coach_fox: {
      gemini_voice: 'Leda',
      director_prompt: 'Đọc bằng giọng nữ miền Nam Việt Nam trẻ trung, vui tươi, lanh lợi và trìu mến như bạn Cáo Nhỏ 3D Chibi đang cổ vũ bé 5 đến 10 tuổi học bài. Tự nhiên, truyền cảm, giàu năng lượng tích cực.'
    }
  },
  clips
};

fs.writeFileSync(path.resolve('scripts/audio_manifest_full.json'), JSON.stringify(out, null, 2), 'utf8');
console.log(`Built scripts/audio_manifest_full.json with ${clips.length} clean clips.`);
