import Foundation

struct ScheduleSnapshot: Codable, Equatable, Sendable {
    static let format = "muallimate-widget-v1"
    var format = ScheduleSnapshot.format
    let exportedAt: Date
    let lessons: [Lesson]
    let duties: [Duty]
    let boarding: Boarding?

    struct Lesson: Codable, Equatable, Sendable {
        let weekday: Int
        let course: String
        let className: String
        let start: String
        let end: String
    }

    struct Duty: Codable, Equatable, Sendable {
        let date: String
        let place: String
        let start: String
        let end: String
    }

    struct Boarding: Codable, Equatable, Sendable {
        let startDate: String
        let place: String
        let start: String
        let end: String
    }

    enum ImportError: LocalizedError {
        case invalidBackup, invalidSchedule, oldBackup, fileTooLarge
        var errorDescription: String? {
            switch self {
            case .invalidBackup: "MualliMate cihaz aktarım yedeğini veya widget program dosyasını seçin."
            case .invalidSchedule: "Ders veya nöbet programında geçersiz tarih ya da saat var."
            case .oldBackup: "Bu dosya daha önce aktarılan programdan eski."
            case .fileTooLarge: "Yedek 64 MB sınırını aşıyor."
            }
        }
    }

    private struct WebBackup: Decodable {
        let backupType: String
        let version: Int
        let exportedAt: Date
        let settings: Settings

        struct Settings: Decodable {
            let schedule: Schedule
            let dutySchedule: DutySchedule
        }

        struct Schedule: Decodable {
            let periods: [Period]
            let entries: [Entry]
        }

        struct Period: Decodable {
            let no: Int
            let start: String
            let end: String
        }

        struct Entry: Decodable {
            let day: String
            let startPeriod: Int
            let endPeriod: Int
            let course: String
            let className: String
        }

        struct DutySchedule: Decodable {
            let entries: [EntryDuty]
            let boarding: BoardingRule?
        }

        struct EntryDuty: Decodable {
            let type: String
            let date: String
            let place: String
            let start: String
            let end: String
        }

        struct BoardingRule: Decodable {
            let enabled: Bool
            let startDate: String
            let start: String
            let end: String
            let place: String
        }
    }

    static func decode(_ data: Data) throws -> Self {
        let decoder = JSONDecoder()
        decoder.dateDecodingStrategy = .custom { decoder in
            let container = try decoder.singleValueContainer()
            let string = try container.decode(String.self)
            let formatter = ISO8601DateFormatter()
            formatter.formatOptions = [.withInternetDateTime, .withFractionalSeconds]
            if let date = formatter.date(from: string) { return date }
            formatter.formatOptions = [.withInternetDateTime]
            guard let date = formatter.date(from: string) else { throw ImportError.invalidBackup }
            return date
        }
        if let snapshot = try? decoder.decode(Self.self, from: data), snapshot.format == format {
            return try snapshot.validated()
        }
        guard let raw = try? decoder.decode(WebBackup.self, from: data),
              raw.backupType == "ogrenci-takip-tam-yedek", (6...7).contains(raw.version) else {
            throw ImportError.invalidBackup
        }
        var periods: [Int: WebBackup.Period] = [:]
        for period in raw.settings.schedule.periods where periods[period.no] == nil { periods[period.no] = period }
        let labels = ["Pa": 2, "Pazartesi": 2, "Sa": 3, "Salı": 3, "Ça": 4, "Çarşamba": 4,
                      "Pe": 5, "Perşembe": 5, "Cu": 6, "Cuma": 6]
        let lessons = try raw.settings.schedule.entries.map { entry in
            guard let day = labels[entry.day], let start = periods[entry.startPeriod]?.start,
                  let end = periods[entry.endPeriod]?.end, entry.startPeriod <= entry.endPeriod else {
                throw ImportError.invalidSchedule
            }
            return Lesson(weekday: day, course: entry.course, className: entry.className, start: start, end: end)
        }
        let duties = raw.settings.dutySchedule.entries.filter { $0.type != "boarding" }.map {
            Duty(date: $0.date, place: $0.place.isEmpty ? "Okul nöbeti" : $0.place, start: $0.start, end: $0.end)
        }
        let boarding = raw.settings.dutySchedule.boarding.flatMap { rule in
            rule.enabled && !rule.startDate.isEmpty
                ? Boarding(startDate: rule.startDate, place: rule.place.isEmpty ? "Pansiyon" : rule.place,
                           start: rule.start, end: rule.end)
                : nil
        }
        return try Self(exportedAt: raw.exportedAt, lessons: lessons, duties: duties, boarding: boarding).validated()
    }

    func encoded() throws -> Data {
        let encoder = JSONEncoder()
        encoder.dateEncodingStrategy = .custom { date, encoder in
            let formatter = ISO8601DateFormatter()
            formatter.formatOptions = [.withInternetDateTime, .withFractionalSeconds]
            var container = encoder.singleValueContainer()
            try container.encode(formatter.string(from: date))
        }
        encoder.outputFormatting = [.prettyPrinted, .sortedKeys]
        return try encoder.encode(self)
    }

    private func validated() throws -> Self {
        guard lessons.count <= 100, duties.count <= 5000,
              lessons.allSatisfy({ lesson in
                  guard let start = SchoolClock.minutes(lesson.start), let end = SchoolClock.minutes(lesson.end) else { return false }
                  return (2...6).contains(lesson.weekday) && start < end
                      && lesson.course.count <= 160 && lesson.className.count <= 80
              }),
              duties.allSatisfy({ SchoolClock.day($0.date) != nil && Self.validDuty($0.start, $0.end, $0.place) }),
              boarding.map({ SchoolClock.day($0.startDate) != nil && Self.validDuty($0.start, $0.end, $0.place) }) ?? true
        else { throw ImportError.invalidSchedule }
        return self
    }

    private static func validDuty(_ start: String, _ end: String, _ place: String) -> Bool {
        SchoolClock.minutes(start) != nil && SchoolClock.minutes(end) != nil && place.count <= 160
    }
}

enum SchoolClock {
    static var calendar: Calendar {
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = TimeZone(identifier: "Europe/Istanbul") ?? .gmt
        return calendar
    }

    static func minutes(_ time: String) -> Int? {
        let parts = time.split(separator: ":", omittingEmptySubsequences: false)
        guard parts.count == 2, (1...2).contains(parts[0].count), parts[1].count == 2,
              let hour = Int(parts[0]), let minute = Int(parts[1]),
              (0...23).contains(hour), (0...59).contains(minute) else { return nil }
        return hour * 60 + minute
    }

    static func day(_ iso: String) -> Date? {
        let parts = iso.split(separator: "-")
        guard parts.count == 3, parts[0].count == 4, parts[1].count == 2, parts[2].count == 2,
              let year = Int(parts[0]), let month = Int(parts[1]), let day = Int(parts[2]),
              (1900...2200).contains(year),
              let date = calendar.date(from: DateComponents(year: year, month: month, day: day)),
              calendar.component(.day, from: date) == day, calendar.component(.month, from: date) == month else { return nil }
        return date
    }

    static func addDays(_ n: Int, to date: Date) -> Date {
        calendar.date(byAdding: .day, value: n, to: date) ?? date
    }

    struct Slot: Identifiable {
        let title: String
        let detail: String
        let start: Date
        let end: Date
        let hours: String
        var id: String { "\(start.timeIntervalSince1970)-\(title)-\(detail)" }
    }

    enum DutyKind: String, Codable { case school, boarding }

    struct DutyInfo: Identifiable {
        let slot: Slot
        let kind: DutyKind
        var id: String { kind.rawValue + "-" + slot.id }
        func active(at date: Date) -> Bool { slot.start <= date && slot.end > date }
    }

    struct DayView {
        let lessons: [Slot]
        let current: Slot?
        let next: Slot?
        let agenda: [Slot]
        let agendaDate: Date
        let todayDuties: [DutyInfo]
        let tomorrowDuties: [DutyInfo]
        let date: Date
        var schoolDuties: [DutyInfo] { todayDuties.filter { $0.kind == .school } }
        var boardingDuties: [DutyInfo] { todayDuties.filter { $0.kind == .boarding } }
        var tomorrowSchoolDuties: [DutyInfo] { tomorrowDuties.filter { $0.kind == .school } }
        var tomorrowBoardingDuties: [DutyInfo] { tomorrowDuties.filter { $0.kind == .boarding } }
        var isFutureAgenda: Bool { !SchoolClock.calendar.isDate(agendaDate, inSameDayAs: date) }
        var lessonsFinished: Bool { current == nil && !lessons.contains { $0.start > date } && !lessons.isEmpty }
        // Preserve the original single-duty accessor for compatible clients.
        var duty: Slot? {
            todayDuties.first { $0.active(at: date) }?.slot
                ?? todayDuties.first { $0.slot.start > date }?.slot
                ?? todayDuties.last?.slot
        }
    }

    private static func slot(day: Date, title: String, detail: String = "", start: String, end: String) -> Slot? {
        guard let a = minutes(start), let b = minutes(end),
              let from = calendar.date(byAdding: .minute, value: a, to: day),
              let until = calendar.date(byAdding: .minute, value: b, to: a < b ? day : addDays(1, to: day))
        else { return nil }
        return Slot(title: title, detail: detail, start: from, end: until, hours: "\(start)–\(end)")
    }

    private static func lessons(in snapshot: ScheduleSnapshot, on day: Date) -> [Slot] {
        snapshot.lessons.filter { $0.weekday == calendar.component(.weekday, from: day) }.compactMap { lesson in
            slot(day: day, title: lesson.course.isEmpty ? "Ders" : lesson.course,
                 detail: lesson.className, start: lesson.start, end: lesson.end)
        }.sorted { $0.start < $1.start }
    }

    private static func duties(in snapshot: ScheduleSnapshot, around day: Date) -> [DutyInfo] {
        let previous = addDays(-1, to: day)
        var slots = snapshot.duties.compactMap { duty -> DutyInfo? in
            guard let date = self.day(duty.date), date == day || date == previous,
                  let value = slot(day: date, title: duty.place, start: duty.start, end: duty.end) else { return nil }
            return DutyInfo(slot: value, kind: .school)
        }
        if let rule = snapshot.boarding, let anchor = self.day(rule.startDate) {
            for date in [previous, day] {
                let distance = calendar.dateComponents([.day], from: anchor, to: date).day ?? 0
                // Keep the confirmed web rotation: eight-day steps before the anchor,
                // six-day steps after it. Weekend shifts last until 08:00 next day.
                guard distance % (distance < 0 ? 8 : 6) == 0 else { continue }
                let weekend = [1, 7].contains(calendar.component(.weekday, from: date))
                if let duty = slot(day: date, title: rule.place,
                                   start: weekend ? "08:00" : rule.start, end: weekend ? "08:00" : rule.end) {
                    slots.append(DutyInfo(slot: duty, kind: .boarding))
                }
            }
        }
        return slots.sorted { a, b in
            a.slot.start == b.slot.start ? a.id < b.id : a.slot.start < b.slot.start
        }
    }

    static func view(_ snapshot: ScheduleSnapshot, at date: Date) -> DayView {
        let today = calendar.startOfDay(for: date)
        let tomorrow = addDays(1, to: today)
        let daily = lessons(in: snapshot, on: today)
        let current = daily.first { $0.start <= date && $0.end > date }
        let remaining = daily.filter { $0.end > date }
        let nextToday = daily.first { $0.start > date }
        let futureDay = (1...7).lazy.map { addDays($0, to: today) }.first { !lessons(in: snapshot, on: $0).isEmpty }
        let agendaDate = remaining.isEmpty ? (futureDay ?? today) : today
        let agenda = remaining.isEmpty ? lessons(in: snapshot, on: agendaDate) : remaining
        let next = nextToday ?? futureDay.flatMap { lessons(in: snapshot, on: $0).first }
        // Today's completed duties remain labelled as completed, but a previous-day
        // shift disappears immediately when its overnight period ends.
        let todayDuties = duties(in: snapshot, around: today).filter {
            $0.slot.start >= today || $0.slot.end > date
        }
        let tomorrowDuties = duties(in: snapshot, around: tomorrow).filter { $0.slot.start >= tomorrow }
        return DayView(lessons: daily, current: current, next: next, agenda: agenda,
                       agendaDate: agendaDate, todayDuties: todayDuties,
                       tomorrowDuties: tomorrowDuties, date: date)
    }

    static func transitions(_ snapshot: ScheduleSnapshot, after date: Date) -> [Date] {
        let start = calendar.startOfDay(for: date)
        let tomorrow = addDays(1, to: start)
        let times = lessons(in: snapshot, on: start).flatMap { [$0.start, $0.end] }
            + duties(in: snapshot, around: start).flatMap { [$0.slot.start, $0.slot.end] }
        return Set(times.filter { $0 > date && $0 < tomorrow }).sorted()
    }

    // Precompute entries across midnight as well as all known school boundaries.
    // WidgetKit can keep displaying the timeline even if the containing app is closed.
    static func timelineDates(_ snapshot: ScheduleSnapshot?, after date: Date, days: Int = 3) -> [Date] {
        let today = calendar.startOfDay(for: date)
        var dates = Set([date])
        for offset in 0..<max(1, days) {
            let day = addDays(offset, to: today)
            if day > date { dates.insert(day) }
            if let snapshot {
                let startsAndEnds = lessons(in: snapshot, on: day).flatMap { [$0.start, $0.end] }
                    + duties(in: snapshot, around: day).flatMap { [$0.slot.start, $0.slot.end] }
                let nextDay = addDays(1, to: day)
                for value in startsAndEnds where value > date && value < nextDay { dates.insert(value) }
            }
        }
        return dates.sorted()
    }
}
