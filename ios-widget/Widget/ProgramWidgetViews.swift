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
        VStack(alignment: .leading, spacing: family == .systemLarge ? 7 : 5) {
            Label("MualliMate+", systemImage: "book.closed")
                .font(.caption.bold()).foregroundStyle(accent).widgetAccentable()
            if let program = entry.program {
                schedule(program)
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

    @ViewBuilder private func schedule(_ program: SchoolClock.DayView) -> some View {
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

    @ViewBuilder private func agendaRows(_ lessons: [SchoolClock.Slot], limit: Int) -> some View {
        if lessons.isEmpty { Text("Bugün ders yok").font(.caption) }
        ForEach(Array(lessons.prefix(limit).enumerated()), id: \.offset) { row in
            HStack(spacing: 8) {
                Text(slotTitle(row.element)).lineLimit(1)
                Spacer(minLength: 0)
                Text(row.element.hours)
                    .monospacedDigit().lineLimit(1).layoutPriority(1)
            }.font(.caption2)
        }
        if lessons.count > limit {
            Text("+\(lessons.count - limit) ders").font(.caption2).foregroundStyle(ink.opacity(0.8))
        }
    }
}

private struct LockProgramView: View {
    @Environment(\.widgetFamily) private var family
    let entry: ProgramEntry

    private var lesson: SchoolClock.Slot? { entry.program?.next ?? entry.program?.current }
    private var duty: SchoolClock.Slot? { entry.program?.duty }
    private let icon = "book.closed"
    private var empty: String {
        if entry.program != nil { return "Ders yok" }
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
        if let lesson {
            let title = lesson.detail.isEmpty ? lesson.title : lesson.detail
            info = "\(title) · \(ProgramText.lessonHours(lesson, relativeTo: entry.date))"
        } else {
            info = empty
        }
        return Label(info, systemImage: icon)
    }

    private var circular: some View {
        let className = lesson.flatMap { $0.detail.isEmpty ? nil : $0.detail }
        let title = className ?? "Ders"
        let time = lesson.map { value in
            if !SchoolClock.calendar.isDate(value.start, inSameDayAs: entry.date) {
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
        .accessibilityLabel(lesson.map { "\(slotTitle($0)), \(ProgramText.lessonHours($0, relativeTo: entry.date))" } ?? empty)
    }

    private var rectangular: some View {
        VStack(alignment: .leading, spacing: 2) {
            if let lesson {
                Text(slotTitle(lesson)).font(.caption.bold()).lineLimit(1)
                Text(ProgramText.lessonHours(lesson, relativeTo: entry.date)).font(.caption2.monospacedDigit())
                if let duty { Label(duty.title, systemImage: "calendar.badge.clock").font(.caption2).lineLimit(1) }
            } else {
                Label(empty, systemImage: icon).font(.caption.bold()).lineLimit(2)
                if let duty { Text(duty.title).font(.caption2).lineLimit(1) }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

private func slotTitle(_ slot: SchoolClock.Slot) -> String {
    slot.detail.isEmpty ? slot.title : "\(slot.detail) · \(slot.title)"
}
