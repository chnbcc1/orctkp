import Foundation

// Separate from the schedule payload: existing iPhone widgets and old backups stay compatible.
struct WatchAppearance: Codable, Equatable {
    struct Panel: Codable, Equatable {
        var background: String
        var foreground: String
        var automaticText = true
        var textColor: String {
            guard automaticText, let n = UInt32(background.dropFirst(), radix: 16) else { return foreground }
            let components = [Double((n >> 16) & 255), Double((n >> 8) & 255), Double(n & 255)].map { v -> Double in
                let s = v / 255
                return s <= 0.04045 ? s / 12.92 : pow((s + 0.055) / 1.055, 2.4)
            }
            let luminance = 0.2126 * components[0] + 0.7152 * components[1] + 0.0722 * components[2]
            return luminance > 0.179 ? "#000000" : "#FFFFFF"
        }
        var valid: Bool { WatchAppearance.validColor(background) && WatchAppearance.validColor(foreground) }
    }
    struct Holiday: Codable, Equatable, Identifiable {
        var id = UUID()
        var start: String
        var end: String
        var valid: Bool {
            guard let a = SchoolClock.day(start), let b = SchoolClock.day(end) else { return false }
            return a <= b
        }
        func contains(_ date: Date) -> Bool {
            guard let a = SchoolClock.day(start), let b = SchoolClock.day(end) else { return false }
            let d = SchoolClock.calendar.startOfDay(for: date)
            return a <= d && d <= b
        }
    }
    var title = "MualliMate+"
    var showsTitle = true
    var clockSize: Double = 1
    // Optional for backwards-compatible decoding of 1.4.0 settings and presets.
    var showsLargeClock: Bool? = nil
    var largeClockEnabled: Bool { showsLargeClock ?? true }
    var clock = Panel(background: "#09211C", foreground: "#F7F1DF", automaticText: false)
    var current = Panel(background: "#145142", foreground: "#FFFFFF")
    var next = Panel(background: "#102E35", foreground: "#FFFFFF")
    var school = Panel(background: "#403720", foreground: "#F5D68C")
    var boarding = Panel(background: "#203C48", foreground: "#D9E8FA")
    var accent = "#C6AA66"
    var showUpcomingDuties = true
    var holidayClockOnly = false
    var holidayCountdown = false
    var holidayMessage = "İyi tatiller Hocam!"
    var holidays: [Holiday] = []
    static let defaults = Self()
    static func validColor(_ value: String) -> Bool {
        value.count == 7 && value.first == "#" && value.dropFirst().utf8.allSatisfy {
            (48...57).contains($0) || (65...70).contains($0) || (97...102).contains($0)
        }
    }
    var valid: Bool {
        title.count <= 40 && holidayMessage.count <= 60 && (0.8...1.2).contains(clockSize)
        && [clock, current, next, school, boarding].allSatisfy(\.valid)
        && Self.validColor(accent) && holidays.count <= 40 && holidays.allSatisfy(\.valid)
    }
    func isHoliday(_ date: Date) -> Bool { holidays.contains { $0.contains(date) } }
    mutating func applyPalette(_ colors: [String]) {
        guard colors.count == 7, colors.allSatisfy(Self.validColor) else { return }
        clock = Panel(background: colors[0], foreground: colors[1], automaticText: false)
        current = Panel(background: colors[2], foreground: "#FFFFFF")
        next = Panel(background: colors[3], foreground: "#FFFFFF")
        school = Panel(background: colors[4], foreground: "#FFFFFF")
        boarding = Panel(background: colors[5], foreground: "#FFFFFF")
        accent = colors[6]
    }
    static let palettes: [(String, [String])] = [
        ("Yeşil", ["#09211C","#F7F1DF","#145142","#102E35","#403720","#203C48","#C6AA66"]),
        ("Krem", ["#F3E8D1","#25443B","#E0D1AC","#C9D6C8","#E0C894","#CAD7DF","#90733D"]),
        ("Lacivert", ["#101C38","#F7F1DF","#233D64","#304E78","#59472B","#263D59","#C6AA66"]),
        ("Siyah", ["#080808","#FFFFFF","#222222","#303030","#453E31","#29383F","#AAAAAA"]),
        ("Mor", ["#241633","#F5E6FF","#51346B","#39335F","#67415B","#3C426D","#C5A4E8"]),
        ("Bordo", ["#30131B","#FFF0DC","#702C3E","#4B2536","#614529","#3B3B50","#D9B078"]),
        ("Okyanus", ["#072936","#DFF9FF","#155E75","#174A75","#69552B","#284C4A","#77D6DB"]),
        ("Gece", ["#151525","#F4F3FF","#373750","#242445","#644438","#384B55","#B5A7DD"])
    ]
}
enum WatchAppearanceStore {
    static let key = "muallimate.watch.appearance.v1"
    static let presetKey = "muallimate.watch.presets.v1"
    static let maxBytes = 64_000
    private static var defaults: UserDefaults { UserDefaults(suiteName: "group.tr.muallimate.pilot") ?? .standard }
    static func decode(_ data: Data) -> WatchAppearance? {
        guard data.count <= maxBytes, let value = try? JSONDecoder().decode(WatchAppearance.self, from: data), value.valid else { return nil }
        return value
    }
    static func load() -> WatchAppearance { defaults.data(forKey: key).flatMap(decode) ?? .defaults }
    static func payload() -> Data? {
        let encoder = JSONEncoder()
        encoder.outputFormatting = [.sortedKeys]
        return try? encoder.encode(load())
    }
    @discardableResult static func save(_ value: WatchAppearance) -> Bool {
        guard value.valid, let data = try? JSONEncoder().encode(value), data.count <= maxBytes else { return false }
        defaults.set(data, forKey: key)
        return true
    }
    struct Preset: Codable, Identifiable {
        var id = UUID()
        var name: String
        var appearance: WatchAppearance
    }
    static func presets() -> [Preset] {
        guard let data = defaults.data(forKey: presetKey), let values = try? JSONDecoder().decode([Preset].self, from: data) else { return [] }
        return values.filter { $0.appearance.valid }
    }
    static func savePresets(_ values: [Preset]) {
        if let data = try? JSONEncoder().encode(Array(values.prefix(30))) { defaults.set(data, forKey: presetKey) }
    }
}

// Pure presentation rules; the established SchoolClock remains responsible for duties and lesson boundaries.
struct WatchDashboard {
    struct Card {
        var label: String
        var slot: SchoolClock.Slot?
        var message: String = ""
        var countdown: Date? = nil
    }
    var status: String
    var left: Card
    var right: Card
    var agenda: [SchoolClock.Slot]
    var school: SchoolClock.DutyInfo?
    var boarding: SchoolClock.DutyInfo?
    var clockOnly: Bool
    var now: Date
    static func make(_ snapshot: ScheduleSnapshot?, appearance: WatchAppearance, at now: Date, todayDutiesOnly: Bool = false) -> Self {
        let empty = Card(label: "Ders", slot: nil, message: "Ders yok")
        guard let snapshot else {
            return Self(status: "Program bekleniyor", left: empty, right: empty, agenda: [], school: nil, boarding: nil, clockOnly: false, now: now)
        }
        let day = SchoolClock.view(snapshot, at: now)
        let today = SchoolClock.calendar.startOfDay(for: now)
        let holiday = appearance.isHoliday(now)
        let weekend = [1,7].contains(SchoolClock.calendar.component(.weekday, from: now))
        let current = holiday ? nil : day.current
        var future: [SchoolClock.Slot] = holiday ? [] : day.lessons.filter { $0.start > now }
        var agendaDate = today
        if future.isEmpty {
            for offset in 1...370 {
                let date = SchoolClock.addDays(offset, to: today)
                if appearance.isHoliday(date) { continue }
                let lessons = SchoolClock.lessons(in: snapshot, on: date)
                if !lessons.isEmpty { future = lessons; agendaDate = date; break }
                if snapshot.lessons.isEmpty { break }
            }
        }
        let isFuture = agendaDate != today
        let tomorrow = SchoolClock.addDays(1, to: today)
        let prefix = isFuture ? (agendaDate == tomorrow ? "Yarın" : ProgramText.weekday(agendaDate, abbreviated: true)) : "Bugün"
        var status = ""
        var left = empty
        var right = empty
        if let current {
            left = Card(label: "Şimdiki ders", slot: current, countdown: current.end)
            right = Card(label: "Sıradaki ders", slot: future.first, message: "Ders yok")
        } else if !holiday && !isFuture && !future.isEmpty && day.lessons.contains(where: { $0.end <= now }) {
            // Existing schedule carries lesson intervals, not bell/period metadata; label this gap neutrally.
            left = Card(label: "Ders arası", slot: nil, message: "Boş zaman", countdown: future.first?.start)
            right = Card(label: "Sıradaki ders", slot: future.first)
        } else {
            left = Card(label: prefix + " ilk ders", slot: future.first, message: "Ders yok")
            right = Card(label: prefix + " 2. ders", slot: future.dropFirst().first, message: "Ders yok")
            if holiday { status = appearance.holidayMessage }
            else if weekend { status = "İyi hafta sonları" }
            else if day.lessonsFinished { status = "Bugünkü dersler bitti" }
            else if !isFuture && !future.isEmpty { status = "Dersler henüz başlamadı"; left.countdown = future.first?.start }
            else { status = "Bugün ders yok" }
            if holiday && appearance.holidayCountdown && isFuture {
                let n = SchoolClock.calendar.dateComponents([.day], from: today, to: agendaDate).day ?? 0
                status = "İlk derse \(n) gün"
            }
        }
        func duty(_ kind: SchoolClock.DutyKind) -> SchoolClock.DutyInfo? {
            if todayDutiesOnly {
                let entries = day.todayDuties.filter { $0.kind == kind && $0.slot.start < SchoolClock.addDays(1, to: today) }
                return entries.first(where: { $0.active(at: now) }) ?? entries.first(where: { $0.slot.start > now }) ?? entries.last
            }
            let todayEntries = day.todayDuties.filter { $0.kind == kind && $0.slot.end > now }
            if let value = todayEntries.first(where: { $0.active(at: now) }) ?? todayEntries.first { return value }
            guard appearance.showUpcomingDuties else { return nil }
            if kind == .school {
                let dates = snapshot.duties.compactMap { SchoolClock.day($0.date) }.filter { $0 > today }
                guard let date = dates.min() else { return nil }
                return SchoolClock.view(snapshot, at: date).todayDuties.first { $0.kind == kind && $0.slot.start >= date }
            }
            guard snapshot.boarding != nil else { return nil }
            for offset in 1...8 {
                let date = SchoolClock.addDays(offset, to: today)
                if let d = SchoolClock.view(snapshot, at: date).todayDuties.first(where: { $0.kind == kind && $0.slot.start >= date }) { return d }
            }
            return nil
        }
        return Self(status: status, left: left, right: right, agenda: current.map { [$0] + future } ?? future,
                    school: duty(.school), boarding: duty(.boarding),
                    clockOnly: appearance.holidayClockOnly && holiday, now: now)
    }
}

 
// Native watch-face complications use the same schedule and holiday rules as the full watch app.
enum WatchFaceSlot: String, CaseIterable {
    case current, next, countdown, school, boarding, duties
    var name: String {
        switch self {
        case .current: return "Şimdiki ders"
        case .next: return "Sıradaki ders"
        case .countdown: return "Derse kalan süre"
        case .school: return "Kat nöbeti"
        case .boarding: return "Pansiyon nöbeti"
        case .duties: return "Bugünkü nöbetler"
        }
    }
    var icon: String {
        switch self {
        case .current: return "book.closed"
        case .next: return "arrow.right.circle"
        case .countdown: return "clock"
        case .school: return "building.2"
        case .boarding: return "bed.double"
        case .duties: return "checklist"
        }
    }
}
struct WatchFaceContent {
    var label: String
    var primary: String
    var detail: String = ""
    var timing: String = ""
    var until: Date? = nil

    static func make(_ role: WatchFaceSlot, dashboard: WatchDashboard?) -> Self {
        guard let d = dashboard else { return .init(label: role.name, primary: "—", detail: "Program bekleniyor") }
        func lesson(_ card: WatchDashboard.Card) -> Self {
            guard let slot = card.slot else {
                return .init(label: card.label, primary: card.message.isEmpty ? "—" : card.message, until: card.countdown)
            }
            return .init(label: card.label, primary: slot.detail.isEmpty ? slot.title : slot.detail,
                         detail: slot.detail.isEmpty ? "" : slot.title,
                         timing: ProgramText.lessonHours(slot, relativeTo: d.now),
                         until: card.countdown)
        }
        func duty(_ item: SchoolClock.DutyInfo?, label: String) -> Self {
            guard let item else { return .init(label: label, primary: "—") }
            return .init(label: label, primary: item.slot.title, timing: item.slot.hours + " · " + ProgramText.dutyStatus(item, relativeTo: d.now))
        }
        switch role {
        case .current: return lesson(d.left)
        case .next: return lesson(d.right)
        case .countdown:
            if let until = d.left.countdown, until > d.now {
                return .init(label: d.left.label == "Şimdiki ders" ? "Dersin bitmesine" : "Derse kalan süre", primary: d.left.slot?.detail ?? d.right.slot?.detail ?? "", until: until)
            }
            return .init(label: role.name, primary: "—", detail: d.left.slot.map { ProgramText.lessonHours($0, relativeTo: d.now) } ?? "")
        case .school: return duty(d.school, label: role.name)
        case .boarding: return duty(d.boarding, label: role.name)
        case .duties:
            if let school = d.school, let boarding = d.boarding {
                return .init(label: role.name, primary: "2 nöbet", detail: school.slot.title + " · " + school.slot.hours, timing: "Pansiyon · " + boarding.slot.hours)
            }
            if let school = d.school { return duty(school, label: "Kat nöbeti") }
            if let boarding = d.boarding { return duty(boarding, label: "Pansiyon nöbeti") }
            return .init(label: role.name, primary: "—")
        }
    }
}
