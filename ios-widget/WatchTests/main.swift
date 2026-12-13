import Foundation

let snapshot = ScheduleSnapshot(
    exportedAt: Date(timeIntervalSince1970: 1800000000),
    lessons: [.init(weekday: 2, course: "Matematik", className: "9/A", start: "08:30", end: "09:10")],
    duties: [.init(date: "2026-12-14", place: "2. Kat", start: "08:00", end: "15:30")],
    boarding: .init(startDate: "2026-12-14", place: "Pansiyon", start: "17:00", end: "08:00")
)
let data = try WatchScheduleTransport.payload(snapshot)
precondition(try! WatchScheduleTransport.decode(data) == snapshot)
let json = try JSONSerialization.jsonObject(with: data) as! [String: Any]
precondition(Set(json.keys) == Set(["format", "exportedAt", "lessons", "duties", "boarding"]))
precondition((try? WatchScheduleTransport.decode(Data("bad data".utf8))) == nil)
precondition((try? WatchScheduleTransport.decode(Data(repeating: 0, count: WatchScheduleTransport.maxBytes + 1))) == nil)
print("Watch transfer round-trip, fields, invalid payload and size guard passed")
