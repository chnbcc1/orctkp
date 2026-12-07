import SwiftUI
import UniformTypeIdentifiers
import WidgetKit

@main
struct MualliMateApp: App {
    var body: some Scene {
        WindowGroup { ProgramView() }
    }
}

private struct ProgramView: View {
    @Environment(\.scenePhase) private var phase
    @State private var snapshot: ScheduleSnapshot?
    @State private var importing = false
    @State private var busy = false
    @State private var feedback: String?
    private let store = SnapshotStore()
    private let website = URL(string: "https://chnbcc1.github.io/orctkp/")!

    var body: some View {
        NavigationStack {
            List {
                Section("MualliMate web") {
                    Link("Web sürümünü aç", destination: website)
                    Text("Programınızı webde güncelleyin. Webdeki cihaz aktarım yedeğini Dosyalar’a kaydedip buradan seçin.")
                        .foregroundStyle(.secondary)
                }
                Section("Ders ve nöbet verisi") {
                    Button("Yedekten programı al", systemImage: "square.and.arrow.down") { importing = true }
                        .disabled(busy)
                    if let feedback { Text(feedback).foregroundStyle(.secondary) }
                    if let snapshot {
                        LabeledContent("Yedek tarihi") {
                            Text(snapshot.exportedAt.formatted(.dateTime.day().month().year().hour().minute()))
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
                            .environment(\.timeZone, SchoolClock.calendar.timeZone)
                    }
                }
            }
            .navigationTitle("Ders ve Nöbet")
        }
        .fileImporter(isPresented: $importing, allowedContentTypes: [.json]) { result in
            switch result {
            case .success(let url): load(url)
            case .failure(let error): feedback = error.localizedDescription
            }
        }
        .task { refresh() }
        .onChange(of: phase) { _, value in if value == .active { refresh() } }
    }

    private func refresh() {
        do { snapshot = try store.read(sharedOnly: false) }
        catch { feedback = error.localizedDescription }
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
                    WidgetCenter.shared.reloadTimelines(ofKind: SnapshotStore.widgetKind)
                }
            } catch {
                feedback = error.localizedDescription
            }
        }
    }
}

private struct ProgramSections: View {
    let day: SchoolClock.DayView
    var body: some View {
        Section("Sıradaki ders") {
            if let next = day.next {
                LabeledContent(next.title, value: [next.detail, next.hours].filter { !$0.isEmpty }.joined(separator: " · "))
                Text(next.start, format: .dateTime.weekday(.wide).locale(Locale(identifier: "tr_TR")))
                    .foregroundStyle(.secondary)
            } else { Text("Ders bulunamadı") }
        }
        Section("Bugünkü program") {
            if day.lessons.isEmpty { Text("Bugün ders yok") }
            ForEach(Array(day.lessons.enumerated()), id: \.offset) { row in
                LabeledContent(row.element.title, value: [row.element.detail, row.element.hours].filter { !$0.isEmpty }.joined(separator: " · "))
            }
        }
        Section("Nöbet") {
            if let duty = day.duty { LabeledContent(duty.title, value: duty.hours) }
            else { Text("Bugün nöbet yok") }
        }
    }
}
