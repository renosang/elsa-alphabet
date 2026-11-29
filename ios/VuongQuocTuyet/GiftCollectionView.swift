import SwiftUI

struct GiftCollectionView: View {
    @EnvironmentObject private var model: AppModel
    var body: some View {
        ZStack {
            SnowTheme.background.ignoresSafeArea()
            ScrollView { VStack(alignment: .leading, spacing: 16) {
                Text("Kho báu của bé").font(.system(size: 34, weight: .bold, design: .rounded))
                SnowCard { HStack { Text("⭐").font(.system(size: 42)); VStack(alignment: .leading) { Text("\(model.stars) ngôi sao").font(.title2.bold()); Text("Mỗi chữ hoàn thành tặng 3 sao và sticker.") } } }
                Text("Hộp quà bất ngờ").font(.title2.bold())
                ForEach(Array(AppModel.giftMilestones.enumerated()), id: \.offset) { index, milestone in
                    let opened = model.openedGifts.contains(index)
                    SnowCard { HStack { Text(opened ? String(AppModel.gifts[index].prefix(1)) : "🔒").font(.system(size: 34)); VStack(alignment: .leading) { Text(opened ? AppModel.gifts[index] : "Hộp quà mốc \(milestone) chữ").font(.headline); Text(opened ? "Đã mở" : "Hoàn thành \(milestone) chữ để mở") }; Spacer()
                        if model.completed.count >= milestone && !opened { Button("Mở quà") { model.openGift(index) }.buttonStyle(KidButtonStyle(color: SnowTheme.mint)) }
                    } }
                }
                SnowCard {
                    VStack(alignment: .leading, spacing: 6) {
                        Text("Gợi ý cho phụ huynh").font(.headline)
                        Text("Không cần mua quà: cho bé chọn truyện trước khi ngủ, cùng làm sticker giấy hoặc thêm 10 phút ở công viên.")
                            .foregroundStyle(SnowTheme.ink)
                    }
                }
            }.padding() }
        }.navigationTitle("Kho báu")
    }
}
