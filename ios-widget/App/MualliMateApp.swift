import SwiftUI
import UniformTypeIdentifiers
import WidgetKit

@main
struct MualliMateApp: App {
    var body: some Scene {
        WindowGroup { FullAppView() }
    }
}

struct ProgramView: View {
    @Environment(\.scenePhase) private var phase
    @State private var snapshot: ScheduleSnapshot?
    @State private var importing = false
    @State private var busy = false
    @State private var feedback: String?
    private let store = SnapshotStore()

    var body: some View {
        NavigationStack {
            List {
                NavigationLink("Apple Watch Görünüm Ayarları", destination: WatchAppearanceSettings())
                Section("Manuel widget aktarımı (isteğe bağlı)") {
                    Text("Normalde widget programı uygulamadan otomatik güncellenir. Eski bir widget programı veya tam yedeği yalnızca ders/nöbet önizlemesi için burada seçebilirsiniz; öğrenciler ve diğer kayıtlar için tam yedeği ana MualliMate ekranındaki içe aktarma bölümünden açın.")
                        .foregroundStyle(.secondary)
                }
                Section("Ders ve nöbet verisi") {
                    Button("Yedekten programı al", systemImage: "square.and.arrow.down") { importing = true }
                        .disabled(busy)
                    if let feedback { Text(feedback).foregroundStyle(.secondary) }
                    if let snapshot {
                        LabeledContent("Yedek tarihi") {
                            Text(ProgramText.date(snapshot.exportedAt, withTime: true))
                        }
                        LabeledContent("Ders kaydı", value: String(snapshot.lessons.count))
                        LabeledContent("Okul nöbeti kaydı", value: String(snapshot.duties.count))
                        Text(snapshot.boarding == nil ? "Pansiyon döngüsü tanımlı değil" : "Pansiyon döngüsü tanımlı")
                            .foregroundStyle(.secondary)
                    }
                }
                Section("Widget bağlantısı") {
                    if store.sharedDirectory == nil {
                        Label("Paylaşılan kapsayıcı kapalı", systemImage: "lock")
                        Text("Bu imzayla widget gerçek programı okuyamaz. Programı burada önizleyebilirsiniz.")
                            .foregroundStyle(.secondary)
                    } else {
                        Label("Paylaşılan kapsayıcı erişilebilir", systemImage: "checkmark.circle")
                    }
                }
                if let snapshot {
                    TimelineView(.everyMinute) { context in
                        ProgramSections(day: SchoolClock.view(snapshot, at: context.date))
                    }
                }
            }
            .navigationTitle("Ders ve Nöbet")
        }
        .fileImporter(isPresented: $importing, allowedContentTypes: [.json]) { result in
            switch result {
            case .success(let url): load(url)
            case .failure: feedback = "Program dosyası açılamadı. Dosyalar’dan tekrar seçin."
            }
        }
        .task { refresh() }
        .onChange(of: phase) { _, value in if value == .active { refresh() } }
        .environment(\.locale, ProgramText.locale)
    }

    private func refresh() {
        do { snapshot = try store.read(sharedOnly: false) }
        catch { feedback = "Kaydedilen program okunamadı. Program dosyasını yeniden aktarın." }
    }

    private func load(_ url: URL) {
        busy = true
        Task {
            defer { busy = false }
            do {
                let incoming = try await Task.detached(priority: .userInitiated) {
                    let hasAccess = url.startAccessingSecurityScopedResource()
                    defer { if hasAccess { url.stopAccessingSecurityScopedResource() } }
                    let handle = try FileHandle(forReadingFrom: url)
                    defer { try? handle.close() }
                    let maximum = 64 * 1024 * 1024
                    let data = try handle.read(upToCount: maximum + 1) ?? Data()
                    guard data.count <= maximum else { throw ScheduleSnapshot.ImportError.fileTooLarge }
                    return try ScheduleSnapshot.decode(data)
                }.value
                let changed = try store.save(incoming)
                snapshot = incoming
                feedback = changed ? "Program güncellendi." : "Bu program zaten güncel."
                if changed, store.sharedDirectory != nil {
                    WidgetCenter.shared.reloadAllTimelines()
                    WatchScheduleSender.shared.sync()
                }
            } catch {
                feedback = (error as? ScheduleSnapshot.ImportError)?.errorDescription
                    ?? "Program dosyası okunamadı veya kaydedilemedi."
            }
        }
    }
}

private struct ProgramSections: View {
    let day: SchoolClock.DayView
    var body: some View {
        Section("Şu anki ders") {
            if let current = day.current {
                LabeledContent(current.title, value: [current.detail, current.hours].filter { !$0.isEmpty }.joined(separator: " · "))
            } else { Text(day.lessonsFinished ? "Bugünkü dersler bitti" : "Şu an ders yok") }
        }
        Section("Sıradaki ders") {
            if let next = day.next {
                LabeledContent(next.title, value: [next.detail, next.hours].filter { !$0.isEmpty }.joined(separator: " · "))
                Text(ProgramText.weekday(next.start)).foregroundStyle(.secondary)
            } else { Text("Ders bulunamadı") }
        }
        Section(ProgramText.agendaLabel(day)) {
            if day.agenda.isEmpty { Text("Ders yok") }
            ForEach(Array(day.agenda.enumerated()), id: \.offset) { row in
                LabeledContent(row.element.title, value: [row.element.detail, row.element.hours].filter { !$0.isEmpty }.joined(separator: " · "))
            }
        }
        Section("Bugünkü nöbetler") {
            if day.todayDuties.isEmpty { Text("Bugün nöbet yok") }
            ForEach(day.todayDuties) { duty in
                LabeledContent(duty.kind == .boarding ? "Pansiyon" : "Okul nöbeti", value: duty.slot.title + " · " + duty.slot.hours)
                Text(ProgramText.dutyStatus(duty, relativeTo: day.date)).foregroundStyle(.secondary)
            }
        }
        Section("Yarınki nöbetler") {
            if day.tomorrowDuties.isEmpty { Text("Yarın nöbet yok") }
            ForEach(day.tomorrowDuties) { duty in
                LabeledContent(duty.kind == .boarding ? "Pansiyon" : "Okul nöbeti", value: duty.slot.title + " · " + duty.slot.hours)
            }
        }
    }
}
