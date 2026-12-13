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
        duties: [.init(date: "2026-12-07", place: "2. Kat", start: "08:00", end: "15:20"), .init(date: "2026-12-08", place: "Zemin Kat", start: "08:00", end: "15:20")],
        boarding: .init(startDate: "2026-12-07", place: "Pansiyon", start: "17:00", end: "08:00")
    )

    static func preview() -> Self {
        let date = (SchoolClock.day("2026-12-07") ?? Date()).addingTimeInterval(9 * 3600)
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
        let snapshot = try? store.read(sharedOnly: true)
        // A missing or temporarily protected file must not cache an error for two days.
        let reload = snapshot == nil ? now.addingTimeInterval(15 * 60) : SchoolClock.addDays(2, to: SchoolClock.calendar.startOfDay(for: now))
        let dates = snapshot == nil ? [now] : SchoolClock.timelineDates(snapshot, after: now)
        completion(Timeline(entries: dates.map { entry(at: $0, snapshot: snapshot) },
                            policy: .after(reload)))
    }

    private func entry(at date: Date, snapshot: ScheduleSnapshot?) -> ProgramEntry {
        .init(date: date, program: snapshot.map { SchoolClock.view($0, at: date) },
              groupAvailable: snapshot != nil || store.sharedDirectory != nil)
    }
}

@MainActor
private func scheduleConfiguration(_ kind: String, palette: ProgramPalette, name: String) -> some WidgetConfiguration {
    StaticConfiguration(kind: kind, provider: ProgramProvider()) {
        ProgramWidgetView(entry: $0, palette: palette)
    }
    .configurationDisplayName(name)
    .description("Şu anki ve sıradaki dersi, okul ve pansiyon nöbetlerini, sonraki günün programını gösterir.")
    .supportedFamilies([.systemSmall, .systemMedium, .systemLarge, .accessoryInline, .accessoryCircular, .accessoryRectangular])
}

struct MualliMateWidget: Widget {
    var body: some WidgetConfiguration {
        scheduleConfiguration(SnapshotStore.widgetKind, palette: .green, name: "Ders ve nöbet · Yeşil")
    }
}

struct CreamProgramWidget: Widget {
    var body: some WidgetConfiguration {
        scheduleConfiguration("MualliMateDailyAgenda", palette: .cream, name: "Ders ve nöbet · Krem")
    }
}

struct NavyProgramWidget: Widget {
    var body: some WidgetConfiguration {
        scheduleConfiguration("MualliMateDuty", palette: .navy, name: "Ders ve nöbet · Lacivert")
    }
}

@main
struct MualliMateWidgets: WidgetBundle {
    var body: some Widget {
        MualliMateWidget()
        CreamProgramWidget()
        NavyProgramWidget()
    }
}
