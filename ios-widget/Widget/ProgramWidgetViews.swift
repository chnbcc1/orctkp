import SwiftUI
import WidgetKit

enum ProgramPalette: Equatable {
    case green, cream, navy

    var ink: Color {
        self == .cream ? Color(red: 0.09, green: 0.22, blue: 0.18) : .white
    }

    var accent: Color {
        self == .cream ? Color(red: 0.18, green: 0.39, blue: 0.30) : Color(red: 1, green: 0.82, blue: 0.45)
    }

    var background: [Color] {
        switch self {
        case .green: [Color(red: 0.09, green: 0.28, blue: 0.23), Color(red: 0.03, green: 0.16, blue: 0.13)]
        case .cream: [Color(red: 0.99, green: 0.97, blue: 0.91), Color(red: 0.87, green: 0.92, blue: 0.86)]
        case .navy: [Color(red: 0.16, green: 0.26, blue: 0.42), Color(red: 0.06, green: 0.11, blue: 0.22)]
        }
    }
}

struct ProgramWidgetView: View {
    @Environment(\.widgetFamily) private var family
    @Environment(\.widgetRenderingMode) private var renderingMode
    let entry: ProgramEntry
    let palette: ProgramPalette

    private var isAccessory: Bool {
        switch family {
        case .accessoryInline, .accessoryCircular, .accessoryRectangular: true
        default: false
        }
    }

    private var ink: Color { renderingMode == .fullColor ? palette.ink : .primary }
    private var accent: Color { renderingMode == .fullColor ? palette.accent : .primary }

    var body: some View {
        Group {
            if isAccessory {
                LockProgramView(entry: entry)
            } else {
                home
            }
        }
        .privacySensitive()
        .environment(\.locale, ProgramText.locale)
        .widgetURL(URL(string: "muallimate-widget://program"))
        .containerBackground(for: .widget) {
            if isAccessory {
                Color.clear
            } else {
                LinearGradient(colors: palette.background, startPoint: .topLeading, endPoint: .bottomTrailing)
            }
        }
    }

    private var home: some View {
        VStack(alignment: .leading, spacing: family == .systemSmall ? 4 : 7) {
            HStack(spacing: 4) {
                Label("MualliMate+", systemImage: "book.closed")
                    .font(.system(size: family == .systemSmall ? 10 : 12, weight: .bold))
                    .foregroundStyle(accent).widgetAccentable()
                Spacer(minLength: 0)
                Text(ProgramText.weekday(entry.date, abbreviated: true))
                    .font(.system(size: 10, weight: .semibold))
            }
            if let program = entry.program {
                switch family {
                case .systemSmall: small(program)
                case .systemLarge: large(program)
                default: medium(program)
                }
            } else {
                Text(entry.groupAvailable ? "Program aktarın" : "Program bekleniyor")
                    .font(.headline).minimumScaleFactor(0.8)
                Text(entry.groupAvailable ? "Uygulamada program dosyasını seçin." : "MualliMate+ uygulamasını açın ve widget eşitlemesini kontrol edin.")
                    .font(.caption).foregroundStyle(ink.opacity(0.78)).lineLimit(3)
                Spacer(minLength: 0)
            }
        }
        .foregroundStyle(ink)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    }

    private func currentLabel(_ program: SchoolClock.DayView) -> String {
        program.lessonsFinished ? "Dersler bitti" : program.lessons.isEmpty ? "Bugün ders yok" : "Şu an ders yok"
    }

    @ViewBuilder private func lessonLine(_ label: String, _ lesson: SchoolClock.Slot?, empty: String, compact: Bool) -> some View {
        VStack(alignment: .leading, spacing: 1) {
            if compact {
                HStack(spacing: 3) {
                    Text(label).font(.system(size: 9, weight: .semibold))
                        .foregroundStyle(accent).lineLimit(1).minimumScaleFactor(0.7)
                    Spacer(minLength: 0)
                    if let lesson {
                        Text(ProgramText.time(lesson.start) + "–" + ProgramText.time(lesson.end))
                            .font(.system(size: 8, weight: .medium).monospacedDigit())
                            .lineLimit(1).minimumScaleFactor(0.7)
                    }
                }
            } else {
                Text(label).font(.system(size: 10, weight: .semibold)).foregroundStyle(accent)
            }
            if let lesson {
                Text(slotTitle(lesson)).font(.system(size: compact ? 11 : 14, weight: .bold))
                    .lineLimit(1).minimumScaleFactor(0.65)
                if !compact {
                    Text(ProgramText.lessonHours(lesson, relativeTo: entry.date))
                        .font(.system(size: 11, weight: .medium).monospacedDigit())
                        .foregroundStyle(ink.opacity(0.85)).lineLimit(1).minimumScaleFactor(0.7)
                }
            } else {
                Text(empty).font(.system(size: compact ? 10 : 13, weight: .medium))
                    .lineLimit(1).minimumScaleFactor(0.7)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    private func nextLabel(_ program: SchoolClock.DayView) -> String {
        guard let next = program.next, !SchoolClock.calendar.isDate(next.start, inSameDayAs: entry.date) else { return "Sıradaki" }
        let tomorrow = SchoolClock.addDays(1, to: SchoolClock.calendar.startOfDay(for: entry.date))
        return SchoolClock.calendar.isDate(next.start, inSameDayAs: tomorrow) ? "Yarın · İlk" : ProgramText.weekday(next.start, abbreviated: true) + " · İlk ders"
    }

    private func summary(_ duties: [SchoolClock.DutyInfo], kind: SchoolClock.DutyKind, tomorrow: Bool = false) -> String? {
        let relevant = duties.filter { $0.kind == kind }
        guard !relevant.isEmpty else { return nil }
        // Preserve separate duty types; no choice of one can hide the other.
        let ordered = relevant.sorted { a, b in
            let rank: (SchoolClock.DutyInfo) -> Int = { $0.active(at: entry.date) ? 0 : ($0.slot.start > entry.date ? 1 : 2) }
            let ra = rank(a), rb = rank(b)
            return ra == rb ? a.slot.start < b.slot.start : ra < rb
        }
        let names = ordered.map { duty -> String in
            let title = duty.slot.title
            let status = tomorrow ? ProgramText.time(duty.slot.start) : ProgramText.dutyStatus(duty, relativeTo: entry.date)
            return "\(title) · \(status)"
        }
        return names.joined(separator: " / ")
    }

    @ViewBuilder private func dutyLine(_ text: String, icon: String, compact: Bool) -> some View {
        Label(text, systemImage: icon)
            .font(.system(size: compact ? 9 : 11, weight: .semibold))
            .lineLimit(compact ? 1 : 2).minimumScaleFactor(0.65)
            .foregroundStyle(accent).widgetAccentable()
    }

    @ViewBuilder private func duties(_ program: SchoolClock.DayView, compact: Bool) -> some View {
        let todaySchool = summary(program.todayDuties, kind: .school)
        let todayBoarding = summary(program.todayDuties, kind: .boarding)
        let tomorrowSchool = summary(program.tomorrowDuties, kind: .school, tomorrow: true)
        let tomorrowBoarding = summary(program.tomorrowDuties, kind: .boarding, tomorrow: true)
        VStack(alignment: .leading, spacing: compact ? 2 : 4) {
            if let todaySchool { dutyLine("Nöbet: " + todaySchool, icon: "building.2", compact: compact) }
            if let todayBoarding { dutyLine("Pansiyon: " + todayBoarding, icon: "moon.stars", compact: compact) }
            if tomorrowSchool != nil || tomorrowBoarding != nil {
                if !compact { Text("Yarın").font(.system(size: 10, weight: .bold)).foregroundStyle(ink.opacity(0.8)) }
                if let tomorrowSchool { dutyLine((compact ? "Yarın: " : "") + tomorrowSchool, icon: "building.2", compact: compact) }
                if let tomorrowBoarding { dutyLine((compact ? "Yarın pans.: " : "Pansiyon: ") + tomorrowBoarding, icon: "moon.stars", compact: compact) }
            }
            if todaySchool == nil && todayBoarding == nil && tomorrowSchool == nil && tomorrowBoarding == nil {
                Text("Bugün ve yarın nöbet yok").font(.system(size: compact ? 9 : 11)).foregroundStyle(ink.opacity(0.75)).lineLimit(1).minimumScaleFactor(0.65)
            }
        }
    }

    private func small(_ program: SchoolClock.DayView) -> some View {
        VStack(alignment: .leading, spacing: 3) {
            lessonLine("Şu an", program.current, empty: currentLabel(program), compact: true)
            lessonLine(nextLabel(program), program.next, empty: "Ders yok", compact: true)
            Spacer(minLength: 0)
            duties(program, compact: true)
        }
    }

    private func medium(_ program: SchoolClock.DayView) -> some View {
        HStack(alignment: .top, spacing: 10) {
            VStack(alignment: .leading, spacing: 5) {
                lessonLine("Şu an", program.current, empty: currentLabel(program), compact: false)
                lessonLine(nextLabel(program), program.next, empty: "Ders yok", compact: false)
                if program.isFutureAgenda && program.agenda.count > 1 {
                    Text("+\(program.agenda.count - 1) ders daha").font(.caption2).foregroundStyle(ink.opacity(0.8))
                }
                Spacer(minLength: 0)
            }.frame(maxWidth: .infinity, alignment: .leading)
            Divider()
            VStack(alignment: .leading, spacing: 4) {
                if !program.todayDuties.isEmpty || !program.tomorrowDuties.isEmpty {
                    Text("Nöbetler").font(.caption.bold()).foregroundStyle(accent)
                }
                duties(program, compact: false)
                Spacer(minLength: 0)
            }.frame(maxWidth: .infinity, alignment: .leading)
        }
    }

    private func large(_ program: SchoolClock.DayView) -> some View {
        VStack(alignment: .leading, spacing: 7) {
            HStack(alignment: .top, spacing: 10) {
                lessonLine("Şu an", program.current, empty: currentLabel(program), compact: false)
                Divider().frame(height: 40)
                lessonLine(nextLabel(program), program.next, empty: "Ders yok", compact: false)
            }
            Divider()
            HStack {
                Text(ProgramText.agendaLabel(program)).font(.caption.bold()).foregroundStyle(accent)
                Spacer(minLength: 0)
                Text("\(program.agenda.count) ders").font(.caption2).foregroundStyle(ink.opacity(0.8))
            }
            agendaRows(program.agenda, limit: program.todayDuties.count + program.tomorrowDuties.count > 2 ? 6 : 8)
            Spacer(minLength: 0)
            Divider()
            duties(program, compact: false)
        }
    }

    @ViewBuilder private func agendaRows(_ lessons: [SchoolClock.Slot], limit: Int) -> some View {
        if lessons.isEmpty { Text("Programda ders yok").font(.caption) }
        ForEach(Array(lessons.prefix(limit).enumerated()), id: \.offset) { row in
            HStack(spacing: 5) {
                Image(systemName: row.element.start <= entry.date && row.element.end > entry.date ? "play.circle.fill" : "circle")
                    .font(.system(size: 8)).foregroundStyle(accent)
                Text(slotTitle(row.element)).lineLimit(1).minimumScaleFactor(0.7)
                Spacer(minLength: 0)
                Text(row.element.hours).monospacedDigit().lineLimit(1).layoutPriority(1)
            }.font(.system(size: 11))
        }
        if lessons.count > limit {
            Text("+\(lessons.count - limit) ders").font(.caption2).foregroundStyle(ink.opacity(0.8))
        }
    }
}

private struct LockProgramView: View {
    @Environment(\.widgetFamily) private var family
    let entry: ProgramEntry
    private var lesson: SchoolClock.Slot? { entry.program?.current ?? entry.program?.next }
    private var icon: String { entry.program?.current != nil ? "play.circle" : "book.closed" }
    private var empty: String {
        if entry.program != nil { return "Ders yok" }
        return entry.groupAvailable ? "Program aktarın" : "Program bekleniyor"
    }
    private var duties: String {
        guard let program = entry.program else { return "" }
        let today = program.todayDuties.map { ($0.kind == .boarding ? "P: " : "N: ") + $0.slot.title }
        let tomorrow = program.tomorrowDuties.map { ($0.kind == .boarding ? "Yarın P: " : "Yarın N: ") + $0.slot.title }
        return (today + tomorrow).joined(separator: " · ")
    }

    var body: some View {
        switch family {
        case .accessoryInline:
            let info = lesson.map { "\($0.detail.isEmpty ? $0.title : $0.detail) · \(ProgramText.time(entry.program?.current != nil ? $0.end : $0.start))" } ?? empty
            Label(duties.isEmpty ? info : info + " · " + duties, systemImage: icon)
        case .accessoryCircular:
            ZStack {
                AccessoryWidgetBackground()
                VStack(spacing: 2) {
                    Image(systemName: icon).font(.caption2)
                    Text(lesson.map { $0.detail.isEmpty ? $0.title : $0.detail } ?? "Ders")
                        .font(.caption.bold()).lineLimit(1).minimumScaleFactor(0.6)
                    Text(lesson.map { ProgramText.time(entry.program?.current != nil ? $0.end : $0.start) } ?? "—")
                        .font(.system(size: 9, weight: .medium).monospacedDigit())
                        .lineLimit(1)
                    if !duties.isEmpty { Image(systemName: "calendar.badge.clock").font(.system(size: 8)) }
                }.padding(3)
            }
            .accessibilityElement(children: .ignore)
            .accessibilityLabel([lesson.map(slotTitle) ?? empty, duties].filter { !$0.isEmpty }.joined(separator: ", "))
        default:
            VStack(alignment: .leading, spacing: 2) {
                if let program = entry.program {
                    if let current = program.current {
                        Text("Şu an: " + slotTitle(current)).font(.caption.bold()).lineLimit(1)
                    }
                    if let next = program.next {
                        Text("→ " + slotTitle(next) + " " + ProgramText.lessonHours(next, relativeTo: entry.date))
                            .font(.caption2).lineLimit(1).minimumScaleFactor(0.65)
                    } else if program.current == nil { Text(empty).font(.caption.bold()) }
                    if !duties.isEmpty { Text(duties).font(.caption2).lineLimit(1).minimumScaleFactor(0.65) }
                } else { Label(empty, systemImage: icon).font(.caption.bold()) }
            }.frame(maxWidth: .infinity, alignment: .leading)
        }
    }
}

private func slotTitle(_ slot: SchoolClock.Slot) -> String {
    slot.detail.isEmpty ? slot.title : "\(slot.detail) · \(slot.title)"
}
