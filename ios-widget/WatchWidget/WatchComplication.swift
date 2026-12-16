import SwiftUI
import WidgetKit

struct WatchEntry: TimelineEntry {
    let date: Date
    let program: SchoolClock.DayView?
    var dashboard: WatchDashboard? = nil
    var todayDashboard: WatchDashboard? = nil
}
struct WatchProvider: TimelineProvider {
    func placeholder(in context: Context) -> WatchEntry { .init(date: Date(), program: nil) }
    func getSnapshot(in context: Context, completion: @escaping (WatchEntry) -> Void) {
        let now = Date()
        let s = try? SnapshotStore().read(sharedOnly: true)
        completion(entry(s, at: now, appearance: WatchAppearanceStore.load()))
    }
    func getTimeline(in context: Context, completion: @escaping (Timeline<WatchEntry>) -> Void) {
        let now = Date()
        let s = try? SnapshotStore().read(sharedOnly: true)
        let dates = SchoolClock.timelineDates(s, after: now, days: 2)
        let appearance = WatchAppearanceStore.load()
        let entries = dates.map { entry(s, at: $0, appearance: appearance) }
        completion(Timeline(entries: entries, policy: .after(s == nil ? now.addingTimeInterval(900) : SchoolClock.addDays(1, to: SchoolClock.calendar.startOfDay(for: now)))))
    }
    private func entry(_ snapshot: ScheduleSnapshot?, at date: Date, appearance: WatchAppearance) -> WatchEntry {
        .init(date: date,
              program: snapshot.map { SchoolClock.view($0, at: date) },
              dashboard: snapshot.map { WatchDashboard.make($0, appearance: appearance, at: date) },
              todayDashboard: snapshot.map { WatchDashboard.make($0, appearance: appearance, at: date, todayDutiesOnly: true) })
    }
}
struct WatchComplicationView: View {
    @Environment(\.widgetFamily) private var family
    let entry: WatchEntry
    var body: some View {
        Group {
            if let day = entry.program {
                let dashboard = entry.dashboard
                let current = dashboard?.left.label == "Şimdiki ders" ? dashboard?.left.slot : nil
                let next = current != nil || dashboard?.left.label == "Ders arası" ? dashboard?.right.slot : dashboard?.left.slot
                switch family {
                case .accessoryInline:
                    Text(current.map { "Şimdi " + $0.detail } ?? next.map { $0.detail + " " + ProgramText.time($0.start) } ?? "Ders yok")
                case .accessoryCircular:
                    VStack(spacing: 0) {
                        Image(systemName: "book.closed").font(.caption2).widgetAccentable()
                        if let current = current {
                            Text(current.detail).font(.caption2.bold()).lineLimit(1)
                            Text(timerInterval: entry.date...current.end, countsDown: true, showsHours: false).font(.caption2.monospacedDigit()).minimumScaleFactor(0.5)
                        } else if let next = next {
                            Text(next.detail).font(.caption2.bold())
                            Text(ProgramText.time(next.start)).font(.caption2.monospacedDigit())
                        } else { Text("Boş").font(.caption2) }
                    }
                default:
                    VStack(alignment: .leading, spacing: 2) {
                        Text(current.map { "Şimdi: " + $0.detail + " " + $0.title } ?? (day.lessonsFinished ? "Dersler bitti" : "Şu an ders yok")).font(.caption2.bold()).lineLimit(1).widgetAccentable()
                        if let next = next {
                            Text("Sırada: " + next.detail + " " + ProgramText.lessonHours(next, relativeTo: entry.date)).font(.caption2).lineLimit(1)
                        }
                        let school = dashboard?.school
                        let boarding = dashboard?.boarding
                        if let school { Text((SchoolClock.calendar.isDate(school.slot.start, inSameDayAs: entry.date) || school.active(at: entry.date) ? "" : ProgramText.date(school.slot.start) + " ") + "Nöbet: " + school.slot.title).font(.caption2).lineLimit(1) }
                        if let boarding { Text((SchoolClock.calendar.isDate(boarding.slot.start, inSameDayAs: entry.date) || boarding.active(at: entry.date) ? "" : ProgramText.date(boarding.slot.start) + " ") + "Pansiyon: " + ProgramText.time(boarding.slot.start)).font(.caption2).lineLimit(1) }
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
struct MualliMateWatchComplication: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MualliMateWatchAgenda", provider: WatchProvider()) { WatchComplicationView(entry: $0) }
            .configurationDisplayName("MualliMate+ · Ders ve nöbet")
            .description("Ders programı, sıradaki ders ve nöbetler.")
            .supportedFamilies([.accessoryInline, .accessoryCircular, .accessoryRectangular])
    }
}

 
// Every kind has its own identity so the two rectangular slots in Modular Duo can be configured independently.
struct NativeWatchFaceView: View {
    @Environment(\.widgetFamily) private var family
    let role: WatchFaceSlot
    let entry: WatchEntry
    private var content: WatchFaceContent { .make(role, dashboard: entry.todayDashboard) }
    private var liveUntil: Date? {
        guard let until = content.until, until > entry.date else { return nil }
        return until
    }
    var body: some View {
        Group {
            switch family {
            case .accessoryInline:
                Text(content.primary + (content.detail.isEmpty ? "" : " · " + content.detail))
                    .lineLimit(1)
            case .accessoryCircular:
                VStack(spacing: 1) {
                    Image(systemName: role.icon).font(.caption2).widgetAccentable()
                    if role == .countdown, let until = liveUntil {
                        Text(timerInterval: entry.date...until, countsDown: true, showsHours: false)
                            .font(.caption2.bold().monospacedDigit()).minimumScaleFactor(0.6)
                    } else {
                        Text(content.primary).font(.caption2.bold()).lineLimit(2).minimumScaleFactor(0.65)
                    }
                }
                .multilineTextAlignment(.center)
                .frame(maxWidth: .infinity, maxHeight: .infinity)
            default:
                VStack(alignment: .leading, spacing: 2) {
                    Text(content.label).font(.caption2.weight(.semibold)).lineLimit(1).widgetAccentable()
                    if role == .countdown, let until = liveUntil {
                        Text(timerInterval: entry.date...until, countsDown: true, showsHours: false)
                            .font(.title3.bold().monospacedDigit()).lineLimit(1).minimumScaleFactor(0.65)
                        if !content.primary.isEmpty {
                            Text(content.primary).font(.caption2).lineLimit(1)
                        }
                    } else {
                        if role == .current || role == .next {
                            Text(content.primary + (content.detail.isEmpty ? "" : " · " + content.detail))
                                .font(.headline).lineLimit(1).minimumScaleFactor(0.6)
                            HStack(spacing: 4) {
                                if !content.timing.isEmpty {
                                    Text(content.timing).font(.caption2.monospacedDigit()).lineLimit(1).minimumScaleFactor(0.65)
                                }
                                if let until = liveUntil {
                                    Text(timerInterval: entry.date...until, countsDown: true, showsHours: false)
                                        .font(.caption2.bold().monospacedDigit()).lineLimit(1).minimumScaleFactor(0.65)
                                }
                            }
                        } else {
                            Text(content.primary).font(.headline).lineLimit(1).minimumScaleFactor(0.65)
                            if !content.detail.isEmpty {
                                Text(content.detail).font(.caption2).lineLimit(1).minimumScaleFactor(0.6)
                            }
                            if !content.timing.isEmpty {
                                Text(content.timing).font(.caption2).lineLimit(1).minimumScaleFactor(0.6)
                            }
                        }
                    }
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
            }
        }
        .containerBackground(.clear, for: .widget)
        .environment(\.locale, ProgramText.locale)
    }
}
struct NativeWatchFaceWidget: Widget {
    let role: WatchFaceSlot
    init() { self.role = .current }
    init(role: WatchFaceSlot) { self.role = role }
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MualliMateWatchFace-" + role.rawValue, provider: WatchProvider()) { entry in
            NativeWatchFaceView(role: role, entry: entry)
        }
        .configurationDisplayName(Text("MualliMate+ · " + role.name))
        .description(Text("Saat kadranında " + role.name.lowercased(with: ProgramText.locale) + " bilgisi."))
        .supportedFamilies([.accessoryRectangular, .accessoryCircular, .accessoryInline])
    }
}
private struct NativeDutyWidgets: WidgetBundle {
    @WidgetBundleBuilder var body: some Widget {
        NativeWatchFaceWidget(role: .school)
        NativeWatchFaceWidget(role: .boarding)
        NativeWatchFaceWidget(role: .duties)
    }
}
@main
struct MualliMateWatchWidgets: WidgetBundle {
    @WidgetBundleBuilder var body: some Widget {
        MualliMateWatchComplication()
        NativeWatchFaceWidget(role: .current)
        NativeWatchFaceWidget(role: .next)
        NativeWatchFaceWidget(role: .countdown)
        NativeDutyWidgets().body
    }
}
