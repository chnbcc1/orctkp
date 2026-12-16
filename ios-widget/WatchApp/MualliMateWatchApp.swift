import SwiftUI
import WatchConnectivity
import WidgetKit

final class WatchAgenda: NSObject, ObservableObject, WCSessionDelegate {
    @Published private(set) var snapshot: ScheduleSnapshot?
    @Published private(set) var appearance = WatchAppearanceStore.load()
    @Published private(set) var status = "iPhone programı bekleniyor"
    private let store = SnapshotStore()
    override init() {
        super.init()
        snapshot = try? store.read(sharedOnly: true)
        if snapshot != nil { status = "Kayıtlı program" }
        if WCSession.isSupported() {
            WCSession.default.delegate = self
            WCSession.default.activate()
        }
    }
    func refresh() {
        guard WCSession.isSupported(), WCSession.default.activationState == .activated else { return }
        let session = WCSession.default
        receiveContext(session.receivedApplicationContext)
        guard session.isReachable else { return }
        session.sendMessage([WatchScheduleTransport.request: true], replyHandler: { [weak self] reply in
            self?.receiveContext(reply)
        }, errorHandler: { _ in })
    }
    private func receiveContext(_ context: [String: Any]) {
        if let data = context[WatchAppearanceStore.key] as? Data, let value = WatchAppearanceStore.decode(data) {
            DispatchQueue.main.async { [weak self] in
                guard let self, value != self.appearance else { return }
                if WatchAppearanceStore.save(value) {
                    self.appearance = value
                    WidgetCenter.shared.reloadAllTimelines()
                }
            }
        }
        if let data = context[WatchScheduleTransport.key] as? Data { receive(data) }
    }
    private func receive(_ data: Data) {
        DispatchQueue.main.async { [weak self] in
            guard let self, let incoming = try? WatchScheduleTransport.decode(data),
                  self.store.sharedDirectory != nil else { return }
            do {
                if let existing = try self.store.read(sharedOnly: true), incoming.exportedAt < existing.exportedAt { return }
                if try self.store.save(incoming) { WidgetCenter.shared.reloadAllTimelines() }
                self.snapshot = incoming
                self.status = "Güncel program"
            } catch { self.status = "Son kayıt korundu" }
        }
    }
    func session(_ session: WCSession, activationDidCompleteWith activationState: WCSessionActivationState, error: Error?) {
        if activationState == .activated { DispatchQueue.main.async { self.refresh() } }
    }
    func session(_ session: WCSession, didReceiveApplicationContext applicationContext: [String: Any]) {
        receiveContext(applicationContext)
    }
}


@main
struct MualliMateWatchApp: App {
    @StateObject private var agenda = WatchAgenda()
    @Environment(\.scenePhase) private var phase
    @State private var showDetails = false
    var body: some Scene {
        WindowGroup {
            TimelineView(.periodic(from: Date(), by: 15)) { context in
                WatchFaceView(appearance: agenda.appearance,
                    dashboard: WatchDashboard.make(agenda.snapshot, appearance: agenda.appearance, at: context.date, todayDutiesOnly: true),
                    openDetails: { showDetails = true })
            }
            // Public SwiftUI preference. watchOS may keep its clock visible regardless.
            .persistentSystemOverlays(agenda.appearance.largeClockEnabled && !showDetails ? .hidden : .automatic)
            .sheet(isPresented: $showDetails) {
                NavigationStack {
                    TimelineView(.periodic(from: Date(), by: 15)) { context in
                        WatchDetailsView(agenda: agenda, now: context.date)
                    }
                    .navigationTitle("Program")
                }
            }
            .onAppear { agenda.refresh() }
            .onChange(of: phase) { _, value in if value == .active { agenda.refresh() } }
            .environment(\.locale, ProgramText.locale)
        }
    }
}

private struct WatchDetailsView: View {
    @ObservedObject var agenda: WatchAgenda
    let now: Date
    var body: some View {
                    ScrollView {
                        VStack(alignment: .leading, spacing: 10) {
                            if let snapshot = agenda.snapshot {
                                let day = SchoolClock.view(snapshot, at: now)
                                let dashboard = WatchDashboard.make(snapshot, appearance: agenda.appearance, at: now)
                                HStack {
                                    Text(ProgramText.weekday(now)).font(.caption.bold()).foregroundStyle(.mint)
                                    Spacer()
                                    Text(now, style: .time).font(.caption2)
                                }
                                lesson("Şu an", agenda.appearance.isHoliday(now) ? nil : day.current, day: day, now: now, current: true)
                                lesson("Sıradaki", dashboard.left.label == "Şimdiki ders" || dashboard.left.label == "Ders arası" ? dashboard.right.slot : dashboard.left.slot, day: day, now: now, current: false)
                                duties("Bugünkü nöbetler", day.todayDuties, now: now)
                                if !day.tomorrowDuties.isEmpty { duties("Yarın", day.tomorrowDuties, now: now) }
                                Divider()
                                Text("Ders programı")
                                    .font(.caption.bold()).foregroundStyle(.mint)
                                ForEach(dashboard.agenda) { slot in
                                    VStack(alignment: .leading, spacing: 2) {
                                        Text(slot.detail + " · " + slot.title).font(.caption.bold())
                                        Text(ProgramText.lessonHours(slot, relativeTo: now)).font(.caption2.monospacedDigit()).foregroundStyle(.secondary)
                                    }
                                }
                            } else {
                                Image(systemName: "iphone.and.arrow.forward").font(.title2).foregroundStyle(.mint)
                                Text("Program bekleniyor").font(.headline)
                                Text("iPhone'da MualliMate+'ı açın. Program otomatik aktarılır.").font(.caption)
                            }
                            Button { agenda.refresh() } label: { Label("Yenile", systemImage: "arrow.clockwise") }
                                .font(.caption)
                            Text(agenda.status).font(.caption2).foregroundStyle(.secondary)
                        }.frame(maxWidth: .infinity, alignment: .leading).padding(.horizontal, 3)
                    }

    }
    private func lesson(_ label: String, _ slot: SchoolClock.Slot?, day: SchoolClock.DayView,
                        now: Date, current: Bool) -> some View {
        VStack(alignment: .leading, spacing: 3) {
            Text(label).font(.caption2).foregroundStyle(.mint)
            if let slot {
                Text(slot.detail + " · " + slot.title).font(.headline).lineLimit(2)
                Text(ProgramText.lessonHours(slot, relativeTo: now)).font(.caption2.monospacedDigit())
                if current {
                    Text(timerInterval: now...slot.end, countsDown: true).font(.caption.monospacedDigit())
                }
            } else {
                Text(current ? (day.lessonsFinished ? "Dersler bitti" : "Ders yok") : "Planlanmış ders yok")
                    .font(.caption)
            }
        }.frame(maxWidth: .infinity, alignment: .leading)
            .padding(8).background(Color.green.opacity(0.16), in: RoundedRectangle(cornerRadius: 12))
    }
    private func duties(_ title: String, _ entries: [SchoolClock.DutyInfo], now: Date) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(title).font(.caption.bold()).foregroundStyle(.orange)
            if entries.isEmpty { Text("Nöbet yok").font(.caption2) }
            ForEach(entries) { entry in
                Text((entry.kind == .boarding ? "Pansiyon" : "Okul") + " · " + entry.slot.title).font(.caption.bold())
                Text(entry.slot.hours + " · " + ProgramText.dutyStatus(entry, relativeTo: now))
                    .font(.caption2).foregroundStyle(.secondary)
            }
        }
    }
}

