import Foundation

struct SnapshotStore {
    static let widgetKind = "MualliMateSchedule"
    static let filename = "ders-ve-nobet.json"
    static let groupID = "group.tr.muallimate.pilot"

    var sharedDirectory: URL? {
        let remapped = Bundle.main.object(forInfoDictionaryKey: "ALTAppGroups") as? [String] ?? []
        let configured = Bundle.main.object(forInfoDictionaryKey: "MualliMateAppGroup") as? String
        let candidates = remapped.filter { $0 == Self.groupID || $0.hasPrefix(Self.groupID + ".") }
            + [configured, Self.groupID].compactMap { $0 }
        return candidates.lazy.compactMap {
            FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: $0)
        }.first
    }

    func read(sharedOnly: Bool) throws -> ScheduleSnapshot? {
        guard let url = url(sharedOnly: sharedOnly) else { return nil }
        do {
            return try ScheduleSnapshot.decode(Data(contentsOf: url))
        } catch let error as CocoaError where error.code == .fileReadNoSuchFile {
            return nil
        }
    }

    // Older pilot files may have been created with a different protection class.
    // Keep the schedule protected until the first unlock, then readable by WidgetKit while locked.
    func repairSharedProtection() throws {
        guard let url = url(sharedOnly: true), FileManager.default.fileExists(atPath: url.path) else { return }
        let attributes = try FileManager.default.attributesOfItem(atPath: url.path)
        if attributes[.protectionKey] as? FileProtectionType != .completeUntilFirstUserAuthentication {
            try FileManager.default.setAttributes([.protectionKey: FileProtectionType.completeUntilFirstUserAuthentication], ofItemAtPath: url.path)
        }
    }

    @discardableResult
    func save(_ incoming: ScheduleSnapshot) throws -> Bool {
        guard let url = url(sharedOnly: false) else { throw CocoaError(.fileWriteUnknown) }
        if let existing = try read(sharedOnly: false) {
            if incoming == existing { return false }
            guard incoming.exportedAt > existing.exportedAt else { throw ScheduleSnapshot.ImportError.oldBackup }
        }
        try FileManager.default.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
        try incoming.encoded().write(to: url, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])
        return true
    }

    private func url(sharedOnly: Bool) -> URL? {
        let folder = sharedDirectory ?? (sharedOnly ? nil : FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask).first)
        return folder?.appendingPathComponent(Self.filename)
    }
}
