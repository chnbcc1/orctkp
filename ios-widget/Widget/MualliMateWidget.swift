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

@MainActor
private func scheduleConfiguration(
    _ kind: String, design: ProgramDesign, name: String, description: String, families: [WidgetFamily]
) -> some WidgetConfiguration {
    StaticConfiguration(kind: kind, provider: ProgramProvider()) {
        ProgramWidgetView(entry: $0, design: design)
    }
    .configurationDisplayName(name)
    .description(description)
    .supportedFamilies(families)
}

struct MualliMateWidget: Widget {
    var body: some WidgetConfiguration {
        scheduleConfiguration(
            SnapshotStore.widgetKind, design: .classic, name: "Ders ve nöbet",
            description: "Sıradaki dersi, günlük programı ve nöbeti gösterir.",
            families: [.systemSmall, .systemMedium, .systemLarge, .accessoryInline, .accessoryCircular, .accessoryRectangular]
        )
    }
}

struct DailyAgendaWidget: Widget {
    var body: some WidgetConfiguration {
        scheduleConfiguration(
            "MualliMateDailyAgenda", design: .agenda, name: "Günlük program",
            description: "Bugünkü dersleri saat sırasıyla gösterir.",
            families: [.systemSmall, .systemMedium, .systemLarge]
        )
    }
}

struct DutyWidget: Widget {
    var body: some WidgetConfiguration {
        scheduleConfiguration(
            "MualliMateDuty", design: .duty, name: "Nöbet kartı",
            description: "Okul veya pansiyon nöbetinin yerini ve saatlerini gösterir.",
            families: [.systemSmall, .systemMedium, .systemLarge, .accessoryInline, .accessoryCircular, .accessoryRectangular]
        )
    }
}

@main
struct MualliMateWidgets: WidgetBundle {
    var body: some Widget {
        MualliMateWidget()
        DailyAgendaWidget()
        DutyWidget()
    }
}
