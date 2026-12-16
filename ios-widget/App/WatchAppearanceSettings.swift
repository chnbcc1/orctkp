import SwiftUI
import UIKit

struct WatchAppearanceSettings: View {
    @State private var appearance = WatchAppearanceStore.load()
    @State private var presets = WatchAppearanceStore.presets()
    @State private var presetName = ""
    @State private var start = Date()
    @State private var end = Date()
    @State private var feedback = ""
    @State private var previewMode = 0
    private let previewModes = ["Ders", "Ders öncesi", "Ders sonrası", "Hafta sonu", "Tatil"]
    private var preview: WatchDashboard {
        let monday = SchoolClock.day("2026-12-14")!
        let offset: Int
        switch previewMode {
        case 3: offset = 5
        case 4: offset = 1
        default: offset = 0
        }
        let seconds: TimeInterval
        switch previewMode {
        case 1: seconds = 25_200
        case 2: seconds = 57_600
        default: seconds = 31_500
        }
        let previewDay = SchoolClock.addDays(offset, to: monday)
        let now = previewDay.addingTimeInterval(seconds)
        let sample = ScheduleSnapshot(exportedAt: monday, lessons: [
            .init(weekday: 2, course: "Matematik", className: "9/D", start: "08:30", end: "09:10"),
            .init(weekday: 2, course: "Matematik", className: "10/A", start: "09:20", end: "10:00"),
            .init(weekday: 3, course: "Matematik", className: "9/A", start: "08:30", end: "09:10"),
            .init(weekday: 3, course: "Matematik", className: "10/B", start: "09:20", end: "10:00")
        ], duties: [.init(date: "2026-12-14", place: "2. Kat", start: "08:00", end: "15:30")],
        boarding: .init(startDate: "2026-12-14", place: "Pansiyon", start: "17:00", end: "08:00"))
        var style = appearance
        if previewMode == 4 { style.holidays.append(.init(start: "2026-12-15", end: "2026-12-15")) }
        return WatchDashboard.make(sample, appearance: style, at: now, todayDutiesOnly: true)
    }
    var body: some View {
        Form {
            Section("Canlı örnek") {
                VStack(spacing: 0) {
                    WatchFaceView(appearance: appearance, dashboard: preview, openDetails: {})
                }
                    .background(Color(watchHex: appearance.clock.background))
                    .frame(width: 198, height: 242).clipShape(RoundedRectangle(cornerRadius: 32))
                    .frame(maxWidth: .infinity).padding(.vertical, 8)
                Picker("Örnek durum", selection: $previewMode) {
                    ForEach(0..<previewModes.count, id: \.self) { i in Text(previewModes[i]).tag(i) }
                }
            }
            Section("Apple Watch sistem kadranı") {
                Text("Modüler Duo kadranında iki geniş alanı MualliMate+ ders bilgilerine ayırabilirsiniz.")
                Text("Watch uygulaması → Kadran Galerisi → Modüler Duo. Orta alanda Şimdiki ders, alt alanda Sıradaki ders ve küçük alanda Bugünkü nöbetler seçeneklerini belirleyin.").font(.footnote).foregroundStyle(.secondary)
                Text("Kadranın saatini, yerleşimini ve renklerini watchOS yönetir. Aşağıdaki kişiselleştirmeler MualliMate+ uygulamasının kendi saat ekranına aittir.").font(.footnote).foregroundStyle(.secondary)
            }
            Section("Başlık ve saat") {
                Toggle("Üst başlığı göster", isOn: $appearance.showsTitle)
                if appearance.showsTitle {
                    TextField("Üst başlık", text: $appearance.title)
                        .onChange(of: appearance.title) { _, value in appearance.title = String(value.prefix(40)) }
                }
                Toggle("Büyük saati göster", isOn: Binding(get: { appearance.largeClockEnabled }, set: { appearance.showsLargeClock = $0 }))
                if appearance.largeClockEnabled {
                    HStack { Text("Saat boyutu"); Slider(value: $appearance.clockSize, in: 0.8...1.2, step: 0.05) }
                } else {
                    Text("Büyük saat kapalıyken Apple Watch sistem saati kullanılır.").font(.footnote).foregroundStyle(.secondary)
                }
            }
            Section("Hazır temalar") {
                ForEach(Array(WatchAppearance.palettes.enumerated()), id: \.offset) { row in
                    let palette = row.element
                    Button { appearance.applyPalette(palette.1) } label: {
                        HStack {
                            Text(palette.0)
                            Spacer()
                            ForEach(Array(palette.1.prefix(5).enumerated()), id: \.offset) { item in
                                Circle().fill(Color(watchHex: item.element)).frame(width: 18, height: 18)
                            }
                        }
                    }
                }
            }
            Section("Bölme renkleri") {
                panel("Saat ve tarih", value: $appearance.clock)
                panel("Şimdiki ders", value: $appearance.current)
                panel("Sıradaki ders", value: $appearance.next)
                panel("Kat nöbeti", value: $appearance.school)
                panel("Pansiyon nöbeti", value: $appearance.boarding)
                color("Başlık rengi", value: $appearance.accent)
            }
            Section("Tatil ve nöbet") {
                Toggle("Komplikasyonlarda yaklaşan nöbetleri göster", isOn: $appearance.showUpcomingDuties)
                Text("Ana saat ekranında yalnızca bugünkü nöbetler görünür.").font(.footnote).foregroundStyle(.secondary)
                Toggle("Tatilde ders kartlarını gizle", isOn: $appearance.holidayClockOnly)
                Toggle("İlk derse kalan gün", isOn: $appearance.holidayCountdown)
                TextField("Tatil mesajı", text: $appearance.holidayMessage)
                    .onChange(of: appearance.holidayMessage) { _, value in appearance.holidayMessage = String(value.prefix(60)) }
                DatePicker("Başlangıç", selection: $start, displayedComponents: .date)
                DatePicker("Bitiş", selection: $end, in: SchoolClock.calendar.startOfDay(for: start)..., displayedComponents: .date)
                Button("Ders olmayan tarih aralığı ekle") {
                    let a = iso(start), b = iso(max(start, end))
                    appearance.holidays.append(.init(start: a, end: b))
                }.disabled(appearance.holidays.count >= 40)
                ForEach(appearance.holidays) { holiday in Text(holiday.start + " – " + holiday.end) }
                    .onDelete { appearance.holidays.remove(atOffsets: $0) }
                Text("Resmî tatil, ara tatil veya okulunuza özel ders olmayan günleri ekleyin. Nöbetler ayrı değerlendirilir.")
                    .font(.footnote).foregroundStyle(.secondary)
            }
            Section("Temalarım") {
                TextField("Tema adı", text: $presetName)
                Button("Temayı kaydet") {
                    var value = appearance
                    value.holidays = []
                    presets.append(.init(name: String(presetName.prefix(40)), appearance: value))
                    WatchAppearanceStore.savePresets(presets)
                    presetName = ""
                }.disabled(presetName.trimmingCharacters(in: .whitespaces).isEmpty || !appearance.valid || presets.count >= 30)
                ForEach(presets) { preset in
                    Button(preset.name) {
                        let holidays = appearance.holidays
                        appearance = preset.appearance
                        appearance.holidays = holidays
                    }
                }.onDelete { presets.remove(atOffsets: $0); WatchAppearanceStore.savePresets(presets) }
            }
            Section {
                Button("Varsayılan görünümü geri yükle", role: .destructive) {
                    let holidays = appearance.holidays
                    appearance = .defaults
                    appearance.holidays = holidays
                }
                Button("Kaydet ve saate gönder") {
                    if WatchAppearanceStore.save(appearance) {
                        WatchScheduleSender.shared.sync()
                        feedback = "Ayar kaydedildi. Saat bağlantısı kurulduğunda aktarılır."
                    } else { feedback = "Renk kodlarını ve tarihleri kontrol edin." }
                }.disabled(!appearance.valid)
                if !appearance.valid { Text("Renkler #RRGGBB biçiminde olmalıdır.").foregroundStyle(.red) }
                if !feedback.isEmpty { Text(feedback).font(.footnote) }
            }
        }
        .navigationTitle("Apple Watch Görünümü")
        .environment(\.locale, ProgramText.locale)
        .environment(\.timeZone, SchoolClock.calendar.timeZone)
    }
    private func iso(_ date: Date) -> String {
        let f = DateFormatter(); f.calendar = SchoolClock.calendar; f.timeZone = SchoolClock.calendar.timeZone
        f.locale = Locale(identifier: "en_US_POSIX"); f.dateFormat = "yyyy-MM-dd"
        return f.string(from: date)
    }
    private func panel(_ label: String, value: Binding<WatchAppearance.Panel>) -> some View {
        DisclosureGroup(label) {
            color("Arka plan", value: value.background)
            Toggle("Otomatik yazı rengi", isOn: value.automaticText)
            if !value.wrappedValue.automaticText { color("Yazı rengi", value: value.foreground) }
        }
    }
    private func color(_ label: String, value: Binding<String>) -> some View {
        VStack(alignment: .leading) {
            ColorPicker(label, selection: Binding(get: { Color(watchHex: value.wrappedValue) }, set: { c in
                var r: CGFloat = 0, g: CGFloat = 0, b: CGFloat = 0, a: CGFloat = 0
                if UIColor(c).getRed(&r, green: &g, blue: &b, alpha: &a) {
                    value.wrappedValue = String(format: "#%02X%02X%02X", Int((min(1,max(0,r))*255).rounded()), Int((min(1,max(0,g))*255).rounded()), Int((min(1,max(0,b))*255).rounded()))
                }
            }), supportsOpacity: false)
            TextField("#RRGGBB", text: value).textInputAutocapitalization(.characters).autocorrectionDisabled()
                .font(.caption.monospaced())
        }
    }
}
