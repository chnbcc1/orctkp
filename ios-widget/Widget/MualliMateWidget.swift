import SwiftUI
import WidgetKit

struct ProgramEntry: TimelineEntry {
    let date: Date
    let program: SchoolClock.DayView?
    let groupAvailable: Bool

    static let example = ScheduleSnapshot(
        exportedAt: .distantPast,
        lessons: (2...6).flatMap { weekday in [
            .init(weekday: weekday, course: "Matematik", className: "9/D", start: "08:50", end: "09:30"),
            .init(weekday: weekday, course: "Matematik", className: "10/A", start: "10:30", end: "11:10")
        ] },
        duties: [.init(date: "2026-12-07", place: "Okul nöbeti", start: "08:00", end: "15:20")],
        boarding: nil
    )

    static func preview() -> Self {
        let date = SchoolClock.day("2026-12-07") ?? Date()
        return .init(date: date, program: SchoolClock.view(example, at: date), groupAvailable: true)
    }
}

struct ProgramProvider: TimelineProvider {
    private let store = SnapshotStore()

    func placeholder(in context: Context) -> ProgramEntry { .preview() }

    func getSnapshot(in context: Context, completion: @escaping (ProgramEntry) -> Void) {
        if context.isPreview { completion(.preview()); return }
        completion(entry(at: Date(), snapshot: try? store.read(sharedOnly: true)))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<ProgramEntry>) -> Void) {
        let now = Date()
        let tomorrow = SchoolClock.addDays(1, to: SchoolClock.calendar.startOfDay(for: now))
        let snapshot = try? store.read(sharedOnly: true)
        let dates = [now] + (snapshot.map { SchoolClock.transitions($0, after: now) } ?? []) + [tomorrow]
        completion(Timeline(entries: dates.map { entry(at: $0, snapshot: snapshot) },
                            policy: .after(tomorrow)))
    }

    private func entry(at date: Date, snapshot: ScheduleSnapshot?) -> ProgramEntry {
        .init(date: date, program: snapshot.map { SchoolClock.view($0, at: date) },
              groupAvailable: store.sharedDirectory != nil)
    }
}

struct ProgramWidgetView: View {
    @Environment(\.widgetFamily) var family
    let entry: ProgramEntry

    var body: some View {
        Group {
            if let program = entry.program {
                schedule(program).privacySensitive()
            } else {
                unavailable
            }
        }
        .environment(\.timeZone, SchoolClock.calendar.timeZone)
        .widgetURL(URL(string: "muallimate-widget://program"))
        .containerBackground(for: .widget) {
            Color(red: 0.07, green: 0.23, blue: 0.19)
        }
    }

    @ViewBuilder private func schedule(_ program: SchoolClock.DayView) -> some View {
        let lesson = program.next ?? program.current
        switch family {
        case .accessoryInline:
            Label(lesson.map { "\($0.detail) \($0.hours)" } ?? "Ders yok", systemImage: "book")
        case .accessoryCircular:
            VStack(spacing: 2) {
                Image(systemName: "book.closed")
                Text(lesson.flatMap { $0.detail.isEmpty ? nil : $0.detail } ?? "Ders").font(.caption2.bold())
            }
            .lineLimit(1)
        case .accessoryRectangular:
            VStack(alignment: .leading, spacing: 2) {
                Text(lessonTitle(lesson)).font(.headline).lineLimit(1)
                Text(lesson?.hours ?? "Program boş").font(.caption)
                if let duty = program.duty { Text(duty.title).font(.caption2).lineLimit(1) }
            }.frame(maxWidth: .infinity, alignment: .leading)
        default:
            VStack(alignment: .leading, spacing: family == .systemLarge ? 8 : 4) {
                Label("MualliMate+", systemImage: "book.closed").font(.caption.bold()).foregroundStyle(.yellow)
                Text(program.next != nil || program.current == nil ? "Sıradaki ders" : "Devam eden ders")
                    .font(.caption).foregroundStyle(.white.opacity(0.78))
                Text(lessonTitle(lesson)).font(.headline).lineLimit(1)
                if let lesson {
                    HStack(spacing: 4) {
                        if !SchoolClock.calendar.isDate(lesson.start, inSameDayAs: entry.date) {
                            Text(lesson.start, format: .dateTime.weekday(.abbreviated).locale(Locale(identifier: "tr_TR")))
                        }
                        Text(lesson.hours).monospacedDigit()
                    }.font(.caption)
                }
                if family == .systemLarge {
                    Divider().overlay(.white.opacity(0.3))
                    Text("Günlük program").font(.caption.bold())
                    if program.lessons.isEmpty { Text("Bugün ders yok").font(.caption2) }
                    ForEach(Array(program.lessons.prefix(8).enumerated()), id: \.offset) { row in
                        HStack {
                            Text(lessonTitle(row.element)).lineLimit(1)
                            Spacer(minLength: 3)
                            Text(row.element.hours).monospacedDigit()
                        }.font(.caption2)
                    }
                    if program.lessons.count > 8 {
                        Text("+\(program.lessons.count - 8) ders").font(.caption2)
                    }
                }
                if family != .systemSmall || program.duty != nil {
                    Spacer(minLength: 0)
                    Label(program.duty.map { "\($0.title) · \($0.hours)" } ?? "Bugün nöbet yok", systemImage: "calendar.badge.clock")
                        .font(.caption2).lineLimit(2).foregroundStyle(.yellow)
                }
            }.foregroundStyle(.white).frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
        }
    }

    @ViewBuilder private var unavailable: some View {
        let title = entry.groupAvailable ? "Program aktarın" : "Veri bağlantısı kapalı"
        switch family {
        case .accessoryInline: Label(title, systemImage: "book")
        case .accessoryCircular: Image(systemName: "book.closed").accessibilityLabel(title)
        case .accessoryRectangular: Label(title, systemImage: "book").font(.caption)
        default:
            VStack(alignment: .leading, spacing: 6) {
                Label("MualliMate+", systemImage: "book.closed").font(.caption.bold()).foregroundStyle(.yellow)
                Text(title).font(.headline)
                Text(entry.groupAvailable ? "Uygulamadan ders ve nöbet yedeğini seçin." : "Bu imzayla widget programı okuyamaz.")
                    .font(.caption)
            }.foregroundStyle(.white).frame(maxWidth: .infinity, alignment: .leading)
        }
    }

    private func lessonTitle(_ lesson: SchoolClock.Slot?) -> String {
        guard let lesson else { return "Ders yok" }
        return [lesson.detail, lesson.title].filter { !$0.isEmpty }.joined(separator: " · ")
    }
}

@main
struct MualliMateWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: SnapshotStore.widgetKind, provider: ProgramProvider()) {
            ProgramWidgetView(entry: $0)
        }
        .configurationDisplayName("Ders ve nöbet")
        .description("Sıradaki dersi, günlük programı ve nöbeti gösterir.")
        .supportedFamilies([.systemSmall, .systemMedium, .systemLarge, .accessoryInline, .accessoryCircular, .accessoryRectangular])
    }
}
