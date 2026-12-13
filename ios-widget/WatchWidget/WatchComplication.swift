import SwiftUI
import WidgetKit

struct WatchEntry: TimelineEntry {
    let date: Date
    let program: SchoolClock.DayView?
}
struct WatchProvider: TimelineProvider {
    func placeholder(in context: Context) -> WatchEntry { .init(date: Date(), program: nil) }
    func getSnapshot(in context: Context, completion: @escaping (WatchEntry) -> Void) {
        let now = Date()
        let s = try? SnapshotStore().read(sharedOnly: true)
        completion(.init(date: now, program: s.map { SchoolClock.view($0, at: now) }))
    }
    func getTimeline(in context: Context, completion: @escaping (Timeline<WatchEntry>) -> Void) {
        let now = Date()
        let s = try? SnapshotStore().read(sharedOnly: true)
        let dates = SchoolClock.timelineDates(s, after: now, days: 2)
        let entries = dates.map { date in WatchEntry(date: date, program: s.map { SchoolClock.view($0, at: date) }) }
        completion(Timeline(entries: entries, policy: .after(s == nil ? now.addingTimeInterval(900) : SchoolClock.addDays(1, to: SchoolClock.calendar.startOfDay(for: now)))))
    }
}
struct WatchComplicationView: View {
    @Environment(\.widgetFamily) private var family
    let entry: WatchEntry
    var body: some View {
        Group {
            if let day = entry.program {
                switch family {
                case .accessoryInline:
                    Text(day.current.map { "Şimdi " + $0.detail } ?? day.next.map { $0.detail + " " + ProgramText.time($0.start) } ?? "Ders yok")
                case .accessoryCircular:
                    VStack(spacing: 0) {
                        Image(systemName: "book.closed").font(.caption2).widgetAccentable()
                        if let current = day.current {
                            Text(current.detail).font(.caption2.bold()).lineLimit(1)
                            Text(timerInterval: entry.date...current.end, countsDown: true, showsHours: false).font(.caption2.monospacedDigit()).minimumScaleFactor(0.5)
                        } else if let next = day.next {
                            Text(next.detail).font(.caption2.bold())
                            Text(ProgramText.time(next.start)).font(.caption2.monospacedDigit())
                        } else { Text("Boş").font(.caption2) }
                    }
                default:
                    VStack(alignment: .leading, spacing: 2) {
                        Text(day.current.map { "Şimdi: " + $0.detail + " " + $0.title } ?? (day.lessonsFinished ? "Dersler bitti" : "Şu an ders yok")).font(.caption2.bold()).lineLimit(1).widgetAccentable()
                        if let next = day.next {
                            Text("Sırada: " + next.detail + " " + ProgramText.lessonHours(next, relativeTo: entry.date)).font(.caption2).lineLimit(1)
                        }
                        let school = day.schoolDuties.first ?? day.tomorrowSchoolDuties.first
                        let boarding = day.boardingDuties.first ?? day.tomorrowBoardingDuties.first
                        if let school { Text((day.schoolDuties.isEmpty ? "Yarın " : "") + "Nöbet: " + school.slot.title).font(.caption2).lineLimit(1) }
                        if let boarding { Text((day.boardingDuties.isEmpty ? "Yarın " : "") + "Pansiyon: " + ProgramText.time(boarding.slot.start)).font(.caption2).lineLimit(1) }
                    }
                }
            } else {
                Text("Program bekleniyor").font(.caption2).lineLimit(2)
            }
        }
        .containerBackground(.clear, for: .widget)
        .environment(\.locale, ProgramText.locale)
    }
}
@main
struct MualliMateWatchComplication: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MualliMateWatchAgenda", provider: WatchProvider()) { WatchComplicationView(entry: $0) }
            .configurationDisplayName("MualliMate+ · Ders ve nöbet")
            .description("Ders programı, sıradaki ders ve nöbetler.")
            .supportedFamilies([.accessoryInline, .accessoryCircular, .accessoryRectangular])
    }
}
