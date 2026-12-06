#!/usr/bin/env python3
"""Rebuild every bundled voice clip with VieNeu v3.8.7 / Kim Thanh.

The app deliberately plays local MP3 assets, so it remains usable without a
network connection.  This script stages all clips first and only replaces the
app assets after every expected file has been rendered and validated.
"""

from __future__ import annotations

import json
import pathlib
import re
import shutil
import subprocess
import time

import numpy as np
from vieneu import Vieneu


ROOT = pathlib.Path(__file__).resolve().parents[1]
VOICE_DIR = ROOT / "assets" / "voice"
STAGING = pathlib.Path("/workspace/scratch/voice-upgrade/kim-thanh-v387")
LESSON_SOURCE = (ROOT / "src/vn/vuongquoctuyet/hocchu/Lesson.java").read_text(encoding="utf-8")
RATE = 48_000
SPEAKER = "Kim Thanh"

# Do not give raw glyphs to the synthesizer.  These are Vietnamese preschool
# phonics, including "ka" for K.  O is intentionally plain "o", never "ô".
PHONICS = {
    "a": "a", "aw": "á", "aa": "ớ", "b": "bờ", "c": "cờ", "d": "dờ",
    "dd": "đờ", "e": "e", "ee": "ê", "g": "gờ", "h": "hờ", "i": "i",
    "k": "ka", "l": "lờ", "m": "mờ", "n": "nờ", "o": "o", "oo": "ô",
    "ow": "ơ", "p": "pờ", "q": "quờ", "r": "rờ", "s": "sờ", "t": "tờ",
    "u": "u", "uw": "ư", "v": "vờ", "x": "xờ", "y": "i",
}


def tidy(marked: str) -> str:
    return " ".join(piece.strip() for piece in marked.split("|") if piece.strip())


def lessons() -> list[tuple[str, str, list[str]]]:
    output = []
    for line in LESSON_SOURCE.splitlines():
        if "new Lesson(\"" not in line:
            continue
        match = re.search(r'new Lesson\("([^"]+)", "([^"]+)", "([^"]+)"', line)
        if not match:
            continue
        key, letter, _sound = match.groups()
        examples = [tidy(value) for value in re.findall(r'ex\("([^"]+)"', line)]
        if len(examples) != 2:
            raise RuntimeError(f"Expected two examples for {key}, got {examples!r}")
        output.append((key, letter, examples))
    if len(output) != 29 or {key for key, _, _ in output} != set(PHONICS):
        raise RuntimeError("Lesson source no longer matches the 29-letter phonics map")
    return output


def lesson_dialogues() -> dict[str, str]:
    result: dict[str, str] = {}
    for key, _letter, examples in lessons():
        sound = PHONICS[key]
        result.update({
            f"{key}_phoneme": f"Âm {sound}.",
            f"{key}_letter": f"Âm {sound}.",
            f"{key}_listen": f"Con nghe nhé: âm {sound}.",
            f"{key}_pick": f"Con tìm âm {sound} nào!",
            f"{key}_intro": f"Chào con! Hôm nay, mình bắt đầu với âm {sound} nhé!",
            f"{key}_next0": f"Bây giờ, mình cùng làm quen với âm {sound} nhé!",
            f"{key}_next1": f"Tiếp theo, mình cùng khám phá âm {sound} nào con!",
            f"{key}_next2": f"Giờ thì, chúng mình chuyển sang âm {sound} nha!",
            f"{key}_next3": f"Âm mới tiếp theo của con là âm {sound} đấy!",
            f"{key}_next4": f"Sẵn sàng chưa nào? Mình cùng học âm {sound} nhé!",
            f"{key}_review": f"Mình cùng ôn lại âm {sound}, cho thật nhớ nhé!",
            f"{key}_bridge": f"Giỏi lắm! Tiếp theo, mình khám phá âm {sound}, qua {examples[0]} nhé!",
            f"{key}_sample0": f"Con nghe nhé! Âm {sound}. Âm {sound}. Âm {sound}. Âm {sound} có trong từ gì nhỉ? Bé xem này: {examples[0]}!",
            f"{key}_sample1": f"Con nghe nhé! Âm {sound}. Âm {sound}. Âm {sound}. Âm {sound} có trong từ gì nhỉ? Bé xem này: {examples[1]}!",
            f"{key}_word0": f"{examples[0][:1].upper()}{examples[0][1:]}.",
            f"{key}_word1": f"{examples[1][:1].upper()}{examples[1][1:]}.",
        })

    # This explicit sentence prevents the old O / Ô ambiguity.  The lesson
    # flow repeats o_phoneme three times with its own two-second pause.
    result["o_phoneme"] = "Âm o."
    result["o_letter"] = "Âm o."
    result["o_listen"] = "Con nghe nhé: âm o."
    result["o_pick"] = "Con tìm âm o nào!"
    result["o_sample0"] = "Âm o. Âm o. Âm o. Chữ o có trong từ con ong."
    result["o_sample1"] = "Âm o. Âm o. Âm o. Chữ o có trong từ con bò."
    return result


STATIC = {
    "academy_welcome": "Chào con! Mình cùng chơi những trò thật vui nhé!",
    "again": "Con nghe lại cùng cô nhé.",
    "celebrate": "Giỏi quá! Con làm tốt lắm!",
    "chapter_done": "Con đã hoàn thành chặng này rồi! Mình cùng nhận quà nhé!",
    "chapter_story0": "Mỗi chữ con học sẽ mang đến một món quà nhỏ. Mình cùng bắt đầu nhé!",
    "chapter_story1": "Con đang sưu tập thật nhiều sticker xinh xắn đấy. Mình cùng học tiếp nào!",
    "chapter_story2": "Còn nhiều điều thú vị đang chờ con khám phá. Sẵn sàng chưa nào?",
    "chapter_story3": "Con đã đi rất xa rồi. Cùng cô tìm những chữ còn lại nhé!",
    "find_good": "Con tìm đúng rồi! Giỏi lắm!",
    "find_try_again": "Suýt đúng rồi. Con thử lại nhé!",
    "finished": "Con đã hoàn thành bảng chữ cái! Cô rất tự hào về con!",
    "found": "Giỏi quá! Con tìm đúng chữ rồi!",
    "game_compare": "Con hãy chọn nhóm có nhiều hình hơn nhé.",
    "game_complete": "Con đã hoàn thành trò chơi! Tuyệt vời!",
    "game_correct": "Chính xác! Con giỏi lắm!",
    "game_count": "Con chạm từng hình để đếm, rồi chọn số đúng nhé.",
    "game_hint": "Mình cùng nhìn thật kỹ rồi thử lại nhé.",
    "game_memory": "Con lật hai thẻ giống nhau nhé.",
    "game_more_pair": "Con tìm thêm một cặp nữa nhé.",
    "game_odd": "Con tìm hình khác với các hình còn lại nhé.",
    "game_pair": "Đúng rồi! Đây là một cặp giống nhau!",
    "game_pattern": "Con nhìn dãy hình và chọn hình tiếp theo nhé.",
    "game_try": "Không sao đâu. Con thử lại nhé!",
    "gift_celebrate": "Chúc mừng con! Con nhận được một sticker mới và ba ngôi sao!",
    "guide_full": "Cô sẽ đọc chậm từng âm. Con nghe cùng cô nhé.",
    "heard": "Cô nghe thấy rồi. Giỏi lắm!",
    "home": "Con chọn một chữ có hình con thích, rồi mình cùng học nhé.",
    "intro_full": "Chào con! Mình cùng khám phá những chữ cái thật vui nhé!",
    "match_intro": "Con nghe âm, rồi tìm chữ tương ứng nhé.",
    "mentor_home": "Con muốn học chữ hay chơi trò nào trước nhỉ?",
    "parent": "Con nhờ người lớn giúp mở khu vực phụ huynh nhé.",
    "praise_correct0": "Chính xác! Con tìm đúng rồi!",
    "praise_correct1": "Tuyệt vời! Con làm rất tốt!",
    "praise_correct2": "Chuẩn luôn! Mình tiếp tục nhé!",
    "praise_streak3": "Con giỏi quá! Đúng liền ba câu luôn!",
    "praise_wrong0": "Suýt đúng rồi. Con thử lại nhé!",
    "praise_wrong1": "Chưa phải bạn này rồi. Mình tìm lại nào!",
    "praise_wrong2": "Ối, nhầm chút xíu thôi. Con thử lại nhé!",
    "reading_close": "Mình nghỉ một chút nhé. Lát nữa mình học tiếp!",
    "reading_perfect": "Con phát âm rất rõ! Cô khen con!",
    "reading_progress": "Con đang tiến bộ từng ngày đấy!",
    "reading_unclear": "Con đọc chậm lại một chút, rồi thử lại nhé.",
    "study_listen_choose": "Con nghe âm, rồi chọn chữ giống mẫu nhé.",
    "study_next": "Mình sang bài tiếp theo nhé!",
    "study_play": "Bây giờ, con bấm bắt đầu chơi nhé!",
    "study_ready": "Giỏi quá! Con bấm Bắt đầu chơi để tìm chữ nhé!",
    "study_stay": "Mình cùng ôn lại thêm một lần nữa nhé!",
    "together": "Mình đọc cùng nhau nhé.",
    "unavailable": "Mình nghe cùng nhau rồi chơi tiếp nhé.",
    "world_fill": "Con tìm chữ còn thiếu trong từ nhé.",
    "world_hint": "Con nhìn kỹ thêm một chút nhé.",
    "world_hint_fill": "Con nghe lại tên hình, rồi chọn chữ đúng nhé.",
    "world_pairs": "Con ghép chữ hoa với chữ thường giống nhau nhé.",
    "world_pick_place": "Con chọn sticker rồi đặt vào cảnh của bé nhé.",
    "world_reward": "Con nhận được một món quà mới! Mình cùng xem nhé!",
    "world_scene": "Đây là cảnh của bé. Con dùng sticker để trang trí nhé!",
    "world_scene_pick": "Con chọn một sticker xinh xắn nhé.",
    "world_scene_placed": "Đẹp quá! Con đã trang trí thật khéo!",
    "world_welcome": "Chào mừng con đến Cảnh của bé! Mình cùng trang trí nào!",
    "world_words": "Con nghe tên hình, rồi nối với từ đúng nhé.",
}


def expected_asset_names() -> set[str]:
    return {path.stem for path in VOICE_DIR.glob("*.mp3")}


def all_dialogues() -> dict[str, str]:
    result = lesson_dialogues()
    result.update(STATIC)
    for key in PHONICS:
        result[f"wrong_{key}"] = f"Chữ này là âm {PHONICS[key]} rồi. Suýt đúng rồi, con thử lại nhé!"
    return result


def encode(path: pathlib.Path, audio: np.ndarray) -> None:
    audible = np.flatnonzero(np.abs(audio) >= 0.006)
    if len(audible) < 200:
        raise RuntimeError(f"Audio too quiet: {path.stem}")
    pad = int(RATE * 0.11)
    audio = audio[max(0, int(audible[0]) - pad):min(len(audio), int(audible[-1]) + pad)]
    peak = float(np.max(np.abs(audio)))
    audio = audio * np.float32(min(0.88 / peak, 2.0))
    subprocess.run([
        "ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error", "-y",
        "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "pipe:0",
        "-ar", "24000", "-ac", "1", "-codec:a", "libmp3lame", "-b:a", "64k", str(path),
    ], input=audio.astype(np.float32).tobytes(), check=True)


def main() -> None:
    dialogues = all_dialogues()
    expected = expected_asset_names()
    missing_text = expected - dialogues.keys()
    extra_text = dialogues.keys() - expected
    if missing_text or extra_text:
        raise RuntimeError(f"Asset/text mismatch: missing={sorted(missing_text)}, extra={sorted(extra_text)}")
    STAGING.mkdir(parents=True, exist_ok=True)
    (STAGING / "manifest.json").write_text(json.dumps({
        "engine": "VieNeu v3.8.7", "voice": SPEAKER, "locale": "vi-VN",
        "special_o": "Âm o. Âm o. Âm o. (O as in con ong; never ô or English O)",
        "clips": dialogues,
    }, ensure_ascii=False, indent=2), encoding="utf-8")

    model = Vieneu(mode="v3turbo", backend="onnx", precision="int8", threads=2)
    voices = dict(model.list_preset_voices())
    if SPEAKER not in voices.values():
        raise RuntimeError(f"Preset {SPEAKER!r} is not present in this VieNeu installation")
    started = time.monotonic()
    for number, name in enumerate(sorted(dialogues), 1):
        output = STAGING / f"{name}.mp3"
        if not output.exists() or output.stat().st_size < 900:
            audio = np.asarray(model.infer(dialogues[name], voice=SPEAKER, temperature=0.56), dtype=np.float32).reshape(-1)
            if not np.isfinite(audio).all():
                raise RuntimeError(f"Invalid samples: {name}")
            encode(output, audio)
        if number == 1 or number % 20 == 0 or number == len(dialogues):
            print(f"{number}/{len(dialogues)} {name} ({time.monotonic() - started:.0f}s)", flush=True)
    staged = {path.stem for path in STAGING.glob("*.mp3") if path.stat().st_size >= 900}
    if staged != expected:
        raise RuntimeError(f"Incomplete staging: missing={sorted(expected - staged)}")
    for name in sorted(expected):
        shutil.copyfile(STAGING / f"{name}.mp3", VOICE_DIR / f".{name}.kim-thanh.mp3")
        (VOICE_DIR / f".{name}.kim-thanh.mp3").replace(VOICE_DIR / f"{name}.mp3")
    print(f"Installed {len(expected)} clips using VieNeu v3.8.7 / {SPEAKER}.", flush=True)


if __name__ == "__main__":
    main()
