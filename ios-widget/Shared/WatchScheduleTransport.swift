import Foundation

// Only the validated schedule travels to the watch; no pupil data, PIN, or full backup.
enum WatchScheduleTransport {
    static let key = "muallimate.schedule.v1"
    static let request = "muallimate.schedule.request"
    static let maxBytes = 2_000_000

    static func payload(_ snapshot: ScheduleSnapshot) throws -> Data {
        let data = try snapshot.encoded()
        guard data.count <= maxBytes else { throw ScheduleSnapshot.ImportError.fileTooLarge }
        return data
    }

    static func decode(_ data: Data) throws -> ScheduleSnapshot {
        guard data.count <= maxBytes else { throw ScheduleSnapshot.ImportError.fileTooLarge }
        return try ScheduleSnapshot.decode(data)
    }
}
