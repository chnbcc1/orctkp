import SwiftUI
import WidgetKit

enum ProgramDesign: Equatable {
    case classic, agenda, duty

    var name: String {
        switch self {
        case .classic: "MualliMate+"
        case .agenda: "Günlük program"
        case .duty: "Nöbet kartı"
        }
    }

    var icon: String {
        switch self {
        case .classic: "book.closed"
        case .agenda: "list.bullet.rectangle"
        case .duty: "calendar.badge.clock"
        }
    }

    var ink: Color {
        self == .agenda ? Color(red: 0.09, green: 0.22, blue: 0.18) : .white
    }

    var accent: Color {
        self == .agenda ? Color(red: 0.18, green: 0.39, blue: 0.30) : Color(red: 1, green: 0.82, blue: 0.45)
    }

    var background: [Color] {
        switch self {
        case .classic: [Color(red: 0.09, green: 0.28, blue: 0.23), Color(red: 0.03, green: 0.16, blue: 0.13)]
        case .agenda: [Color(red: 0.99, green: 0.97, blue: 0.91), Color(red: 0.87, green: 0.92, blue: 0.86)]
        case .duty: [Color(red: 0.16, green: 0.26, blue: 0.42), Color(red: 0.06, green: 0.11, blue: 0.22)]
        }
    }
}

struct ProgramWidgetView: View {
    @Environment(\.widgetFamily) private var family
    @Environment(\.widgetRenderingMode) private var renderingMode
    let entry: ProgramEntry
    let design: ProgramDesign

    private var isAccessory: Bool {
        switch family {
        case .accessoryInline, .accessoryCircular, .accessoryRectangular: true
        default: false
        }
    }

    private var ink: Color { renderingMode == .fullColor ? design.ink : .primary }
    private var accent: Color { renderingMode == .fullColor ? design.accent : .primary }

    var body: some View {
        Group {
            if isAccessory {
                LockProgramView(entry: entry, dutyOnly: design == .duty)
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
                LinearGradient(colors: design.background, startPoint: .topLeading, endPoint: .bottomTrailing)
            }
        }
    }

    private var home: some View {
        VStack(alignment: .leading, spacing: family == .systemLarge ? 7 : 5) {
            Label(design.name, systemImage: design.icon)
                .font(.caption.bold()).foregroundStyle(accent).widgetAccentable()
            if let program = entry.program {
                switch design {
                case .classic: classic(program)
                case .agenda: agenda(program)
                case .duty: duty(program.duty)
                }
            } else {
                Text(entry.groupAvailable ? "Program aktarın" : "Veri bağlantısı kapalı")
                    .font(.headline).minimumScaleFactor(0.8)
                Text(entry.groupAvailable ? "Pilot uygulamasında program dosyasını seçin." : "Pilot uygulamasında widget bağlantısını kontrol edin.")
                    .font(.caption).foregroundStyle(ink.opacity(0.78)).lineLimit(3)
            }
        }
        .foregroundStyle(ink)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    }

    @ViewBuilder private func classic(_ program: SchoolClock.DayView) -> some View {
        let lesson = program.next ?? program.current
        Text(program.next == nil && program.current != nil ? "Devam eden ders" : "Sıradaki ders")
            .font(.caption).foregroundStyle(ink.opacity(0.8))
        Text(lesson.map(slotTitle) ?? "Ders yok").font(.headline).lineLimit(1).minimumScaleFactor(0.7)
        if let lesson {
            Text(ProgramText.lessonHours(lesson, relativeTo: entry.date))
                .font(.caption).monospacedDigit().lineLimit(1).minimumScaleFactor(0.75)
        }
        if family == .systemLarge {
            Divider()
            Text("Günlük program").font(.caption.bold())
            agendaRows(program.lessons, limit: 8)
        }
        Spacer(minLength: 0)
        if let duty = program.duty {
            Label("\(duty.title) · \(duty.hours)", systemImage: "calendar.badge.clock")
                .font(.caption2).lineLimit(2).foregroundStyle(accent).widgetAccentable()
        } else if family != .systemSmall {
            Text("Bugün nöbet yok").font(.caption2).foregroundStyle(ink.opacity(0.8))
        }
    }

    @ViewBuilder private func agenda(_ program: SchoolClock.DayView) -> some View {
        let weekday = ProgramText.weekday(entry.date, abbreviated: family == .systemSmall)
        Text("\(weekday), \(ProgramText.date(entry.date))")
            .font(.caption).foregroundStyle(ink.opacity(0.8)).lineLimit(1)
        Divider()
        agendaRows(program.lessons, limit: family == .systemLarge ? 8 : 3)
        if family == .systemLarge, let duty = program.duty {
            Spacer(minLength: 0)
            Label("\(duty.title) · \(duty.hours)", systemImage: "calendar.badge.clock")
                .font(.caption).lineLimit(2).foregroundStyle(accent)
        }
    }

    @ViewBuilder private func agendaRows(_ lessons: [SchoolClock.Slot], limit: Int) -> some View {
        if lessons.isEmpty { Text("Bugün ders yok").font(.caption) }
        ForEach(Array(lessons.prefix(limit).enumerated()), id: \.offset) { row in
            HStack(spacing: 8) {
                Text(slotTitle(row.element)).lineLimit(1)
                Spacer(minLength: 0)
                Text(family == .systemSmall ? ProgramText.time(row.element.start) : row.element.hours)
                    .monospacedDigit().lineLimit(1).layoutPriority(1)
            }.font(.caption2)
        }
        if lessons.count > limit {
            Text("+\(lessons.count - limit) ders").font(.caption2).foregroundStyle(ink.opacity(0.8))
        }
    }

    @ViewBuilder private func duty(_ slot: SchoolClock.Slot?) -> some View {
        if family == .systemLarge {
            largeDuty(slot)
        } else {
            Text(ProgramText.weekday(entry.date)).font(.caption).foregroundStyle(ink.opacity(0.8))
            Spacer(minLength: 0)
            Text(slot?.title ?? "Bugün nöbet yok").font(.title3.bold()).lineLimit(2).minimumScaleFactor(0.75)
            if let slot {
                Text(slot.hours).font(.subheadline.monospacedDigit()).foregroundStyle(accent).lineLimit(1)
            }
            Spacer(minLength: 0)
        }
    }

    @ViewBuilder private func largeDuty(_ slot: SchoolClock.Slot?) -> some View {
        Text("\(ProgramText.weekday(entry.date)), \(ProgramText.date(entry.date))")
            .font(.subheadline).foregroundStyle(ink.opacity(0.8))
        Spacer(minLength: 0)
        Text(slot?.title ?? "Bugün nöbet yok").font(.title2.bold()).lineLimit(3).minimumScaleFactor(0.75)
        if let slot {
            Divider().padding(.vertical, 5)
            HStack(alignment: .top, spacing: 12) {
                dutyTime("Başlangıç", at: slot.start)
                dutyTime("Bitiş", at: slot.end)
            }
        }
        Spacer(minLength: 0)
    }

    private func dutyTime(_ label: String, at date: Date) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(label).font(.caption).foregroundStyle(ink.opacity(0.8))
            Text(ProgramText.time(date)).font(.title2.monospacedDigit().bold())
                .foregroundStyle(accent).widgetAccentable()
            if !SchoolClock.calendar.isDate(date, inSameDayAs: entry.date) {
                Text(ProgramText.weekday(date)).font(.caption).lineLimit(1)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

private struct LockProgramView: View {
    @Environment(\.widgetFamily) private var family
    let entry: ProgramEntry
    let dutyOnly: Bool

    private var lesson: SchoolClock.Slot? { entry.program?.next ?? entry.program?.current }
    private var duty: SchoolClock.Slot? { entry.program?.duty }
    private var icon: String { dutyOnly ? "calendar.badge.clock" : "book.closed" }
    private var empty: String {
        if entry.program != nil { return dutyOnly ? "Bugün nöbet yok" : "Ders yok" }
        return entry.groupAvailable ? "Program aktarın" : "Bağlantı kapalı"
    }

    var body: some View {
        switch family {
        case .accessoryInline:
            inline
        case .accessoryCircular:
            circular
        default:
            rectangular
        }
    }

    private var inline: some View {
        let info: String
        if dutyOnly, let duty {
            info = "\(duty.title) · \(duty.hours)"
        } else if !dutyOnly, let lesson {
            let title = lesson.detail.isEmpty ? lesson.title : lesson.detail
            info = "\(title) · \(ProgramText.lessonHours(lesson, relativeTo: entry.date))"
        } else {
            info = empty
        }
        return Label(info, systemImage: icon)
    }

    private var circular: some View {
        let slot = dutyOnly ? duty : lesson
        let className = lesson.flatMap { $0.detail.isEmpty ? nil : $0.detail }
        let title = dutyOnly ? "Nöbet" : (className ?? "Ders")
        let time = slot.map { value in
            if !dutyOnly && !SchoolClock.calendar.isDate(value.start, inSameDayAs: entry.date) {
                return "\(ProgramText.weekday(value.start, abbreviated: true)) \(ProgramText.time(value.start))"
            }
            return ProgramText.time(value.start)
        }
        return ZStack {
            AccessoryWidgetBackground()
            VStack(spacing: 2) {
                Image(systemName: icon).font(.caption2)
                Text(title).font(.caption.bold()).lineLimit(1).minimumScaleFactor(0.7)
                Text(time ?? (entry.program == nil ? "—" : "Yok"))
                    .font(.system(size: 9, weight: .medium).monospacedDigit())
                    .lineLimit(1).minimumScaleFactor(0.75)
            }
            .padding(4)
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(slot.map { "\(slotTitle($0)), \(ProgramText.lessonHours($0, relativeTo: entry.date))" } ?? empty)
    }

    private var rectangular: some View {
        VStack(alignment: .leading, spacing: 2) {
            if dutyOnly, let duty {
                Label("Bugünkü nöbet", systemImage: icon).font(.caption2.bold()).widgetAccentable()
                Text(duty.title).font(.caption.bold()).lineLimit(1)
                Text(duty.hours).font(.caption2.monospacedDigit())
            } else if !dutyOnly, let lesson {
                Text(slotTitle(lesson)).font(.caption.bold()).lineLimit(1)
                Text(ProgramText.lessonHours(lesson, relativeTo: entry.date)).font(.caption2.monospacedDigit())
                if let duty { Label(duty.title, systemImage: "calendar.badge.clock").font(.caption2).lineLimit(1) }
            } else {
                Label(empty, systemImage: icon).font(.caption.bold()).lineLimit(2)
                if !dutyOnly, let duty { Text(duty.title).font(.caption2).lineLimit(1) }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

private func slotTitle(_ slot: SchoolClock.Slot) -> String {
    slot.detail.isEmpty ? slot.title : "\(slot.detail) · \(slot.title)"
}
