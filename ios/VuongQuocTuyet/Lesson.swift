import Foundation

struct Lesson: Identifiable, Codable, Hashable {
    let id: String
    let upper: String
    let lower: String
    let sound: String
    let word: String
    let emoji: String

    static let all: [Lesson] = [
        .init(id: "a", upper: "A", lower: "a", sound: "a", word: "quả táo", emoji: "🍎"),
        .init(id: "aw", upper: "Ă", lower: "ă", sound: "á", word: "cái khăn", emoji: "🧣"),
        .init(id: "aa", upper: "Â", lower: "â", sound: "ớ", word: "cái cân", emoji: "⚖️"),
        .init(id: "b", upper: "B", lower: "b", sound: "bờ", word: "bánh mì", emoji: "🍞"),
        .init(id: "c", upper: "C", lower: "c", sound: "cờ", word: "con cá", emoji: "🐟"),
        .init(id: "d", upper: "D", lower: "d", sound: "dờ", word: "quả dừa", emoji: "🥥"),
        .init(id: "dd", upper: "Đ", lower: "đ", sound: "đờ", word: "cái đèn", emoji: "💡"),
        .init(id: "e", upper: "E", lower: "e", sound: "e", word: "xe đạp", emoji: "🚲"),
        .init(id: "ee", upper: "Ê", lower: "ê", sound: "ê", word: "con dê", emoji: "🐐"),
        .init(id: "g", upper: "G", lower: "g", sound: "gờ", word: "con gà", emoji: "🐔"),
        .init(id: "h", upper: "H", lower: "h", sound: "hờ", word: "bông hoa", emoji: "🌼"),
        .init(id: "i", upper: "I", lower: "i", sound: "i", word: "cái kim", emoji: "🪡"),
        .init(id: "k", upper: "K", lower: "k", sound: "ka", word: "thước kẻ", emoji: "📏"),
        .init(id: "l", upper: "L", lower: "l", sound: "lờ", word: "quả lê", emoji: "🍐"),
        .init(id: "m", upper: "M", lower: "m", sound: "mờ", word: "con mèo", emoji: "🐱"),
        .init(id: "n", upper: "N", lower: "n", sound: "nờ", word: "cái nón", emoji: "👒"),
        .init(id: "o", upper: "O", lower: "o", sound: "o", word: "con ong", emoji: "🐝"),
        .init(id: "oo", upper: "Ô", lower: "ô", sound: "ô", word: "cái ô", emoji: "☂️"),
        .init(id: "ow", upper: "Ơ", lower: "ơ", sound: "ơ", word: "quả mơ", emoji: "🍑"),
        .init(id: "p", upper: "P", lower: "p", sound: "pờ", word: "viên pin", emoji: "🔋"),
        .init(id: "q", upper: "Q", lower: "q", sound: "quờ", word: "cái quạt", emoji: "🪭"),
        .init(id: "r", upper: "R", lower: "r", sound: "rờ", word: "con rắn", emoji: "🐍"),
        .init(id: "s", upper: "S", lower: "s", sound: "sờ", word: "ngôi sao", emoji: "⭐️"),
        .init(id: "t", upper: "T", lower: "t", sound: "tờ", word: "con tôm", emoji: "🦐"),
        .init(id: "u", upper: "U", lower: "u", sound: "u", word: "ống hút", emoji: "🥤"),
        .init(id: "uw", upper: "Ư", lower: "ư", sound: "ư", word: "con cừu", emoji: "🐑"),
        .init(id: "v", upper: "V", lower: "v", sound: "vờ", word: "cuộn vải", emoji: "🧵"),
        .init(id: "x", upper: "X", lower: "x", sound: "xờ", word: "máy xúc", emoji: "🚜"),
        .init(id: "y", upper: "Y", lower: "y", sound: "i", word: "y tá", emoji: "🧑‍⚕️")
    ]
}

