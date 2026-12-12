import Foundation

func equal<T: Equatable>(_ value: T, _ expected: T, _ message: String) {
    guard value == expected else {
        fatalError("\(message): \(value) != \(expected)")
    }
}

let raw = """
{"backupType":"ogrenci-takip-tam-yedek","version":6,"exportedAt":"2026-12-07T06:00:00.123Z",
 "state":{"classes":[{"student":"sentinel-private-should-not-copy"}]},
 "settings":{
   "schedule":{"periods":[{"no":1,"start":"08:00","end":"08:40"},{"no":2,"start":"08:50","end":"09:30"}],
     "entries":[{"day":"Pa","startPeriod":1,"endPeriod":2,"course":"Matematik","className":"9/D"},
                {"day":"Cuma","startPeriod":1,"endPeriod":1,"course":"Geometri","className":"10/A"}]},
   "dutySchedule":{"entries":[{"type":"school","date":"2026-12-07","place":"Okul","start":"08:00","end":"15:20","note":"sentinel-private-should-not-copy"}],
     "boarding":{"enabled":true,"startDate":"2026-12-12","place":"Pansiyon","start":"17:00","end":"08:00"}}
 }}
"""
let snapshot = try ScheduleSnapshot.decode(Data(raw.utf8))
let currentBackup = raw.replacingOccurrences(
    of: "\"version\":6",
    with: "\"version\":7,\"additionalData\":{\"stores\":[\"sentinel-private-should-not-copy\"]}"
)
equal(try ScheduleSnapshot.decode(Data(currentBackup.utf8)), snapshot, "Current web backup")
let encoded = try snapshot.encoded()
equal(try ScheduleSnapshot.decode(encoded), snapshot, "Snapshot roundtrip")
equal(String(decoding: encoded, as: UTF8.self).contains("sentinel-private"), false, "Private fields removed")

func time(_ date: String, _ hour: Int, _ minute: Int = 0) -> Date {
    SchoolClock.day(date)!.addingTimeInterval(Double(hour * 3600 + minute * 60))
}

equal(SchoolClock.view(snapshot, at: time("2026-12-07", 7)).next?.detail, "9/D", "Before first lesson")
equal(ProgramText.weekday(time("2026-12-09", 8)), "Çarşamba", "Turkish weekday")
equal(ProgramText.weekday(time("2026-12-09", 8), abbreviated: true), "Çar", "Compact Turkish weekday")
equal(ProgramText.date(time("2026-12-07", 19, 55), withTime: true), "7 Aralık 2026 · 19:55", "Turkish backup date")
equal(ProgramText.time(time("2026-12-09", 8)), "08:00", "24-hour clock")
let futureLesson = SchoolClock.view(snapshot, at: time("2026-12-07", 20)).next!
equal(ProgramText.lessonHours(futureLesson, relativeTo: time("2026-12-07", 20)), "Cum 08:00–08:40", "Upcoming weekday")
equal(ProgramText.lessonHours(futureLesson, relativeTo: time("2026-12-11", 7)), "08:00–08:40", "Same-day lesson time")
equal(SchoolClock.view(snapshot, at: time("2026-12-07", 8, 50)).current?.hours, "08:00–09:30", "Merged periods")
equal(SchoolClock.view(snapshot, at: time("2026-12-07", 9, 30)).next?.detail, "10/A", "After last lesson")
equal(SchoolClock.view(snapshot, at: time("2026-12-07", 14)).duty?.title, "Okul", "School duty")
equal(SchoolClock.view(snapshot, at: time("2026-12-12", 14)).next?.detail, "9/D", "Weekend next lesson")
equal(SchoolClock.view(snapshot, at: time("2026-12-12", 14)).duty?.hours, "08:00–08:00", "Full-day weekend duty")
equal(SchoolClock.view(snapshot, at: time("2026-12-13", 7)).duty?.title, "Pansiyon", "Overnight carry")
equal(SchoolClock.view(snapshot, at: time("2026-12-13", 8)).duty?.title, nil, "Overnight end")
equal(SchoolClock.view(snapshot, at: time("2026-12-18", 18)).duty?.hours, "17:00–08:00", "Six-day boarding rotation")
equal(SchoolClock.view(snapshot, at: time("2026-12-04", 18)).duty?.title, "Pansiyon", "Earlier eight-day rotation")
equal(SchoolClock.transitions(snapshot, after: time("2026-12-07", 7)), [
    time("2026-12-07", 8), time("2026-12-07", 9, 30), time("2026-12-07", 15, 20)
], "Timeline boundaries")

do {
    _ = try ScheduleSnapshot.decode(Data(raw.replacingOccurrences(of: "09:30", with: "25:00").utf8))
    fatalError("Accepted invalid schedule")
} catch ScheduleSnapshot.ImportError.invalidSchedule {}

do {
    _ = try ScheduleSnapshot.decode(Data("{}".utf8))
    fatalError("Accepted invalid content")
} catch ScheduleSnapshot.ImportError.invalidBackup {}
do {
    _ = try ScheduleSnapshot.decode(Data(raw.replacingOccurrences(of: "\"version\":6", with: "\"version\":8").utf8))
    fatalError("Accepted unknown backup version")
} catch ScheduleSnapshot.ImportError.invalidBackup {}

// Current/next, independent duty types, actual tomorrow, and overnight boundaries.
let dynamic = ScheduleSnapshot(exportedAt: time("2026-12-07", 0),
    lessons: [
        .init(weekday: 2, course: "Matematik", className: "9/A", start: "08:00", end: "08:40"),
        .init(weekday: 2, course: "Geometri", className: "10/A", start: "09:00", end: "09:40"),
        .init(weekday: 3, course: "Matematik", className: "11/B", start: "08:30", end: "09:10"),
        .init(weekday: 3, course: "Geometri", className: "12/C", start: "10:30", end: "11:10")
    ],
    duties: [
        .init(date: "2026-12-07", place: "2. Kat", start: "08:00", end: "15:20"),
        .init(date: "2026-12-08", place: "Zemin Kat", start: "08:00", end: "15:20")
    ],
    boarding: .init(startDate: "2026-12-08", place: "Erkek Pansiyon", start: "17:00", end: "08:00"))
let before = SchoolClock.view(dynamic, at: time("2026-12-07", 7))
equal(before.current == nil, true, "Before school no current lesson")
equal(before.next?.detail, "9/A", "Before school next")
let during = SchoolClock.view(dynamic, at: time("2026-12-07", 8, 20))
equal(during.current?.detail, "9/A", "Current lesson")
equal(during.next?.detail, "10/A", "Independent next lesson")
let breakTime = SchoolClock.view(dynamic, at: time("2026-12-07", 8, 40))
equal(breakTime.current == nil, true, "Break ends current at boundary")
equal(breakTime.next?.detail, "10/A", "Break next")
let afterSchool = SchoolClock.view(dynamic, at: time("2026-12-07", 9, 40))
equal(afterSchool.lessonsFinished, true, "End of lessons")
equal(afterSchool.next?.detail, "11/B", "Tomorrow first lesson")
equal(afterSchool.agenda.map(\.detail), ["11/B", "12/C"], "Tomorrow complete agenda")
equal(ProgramText.agendaLabel(afterSchool), "Yarın · Sal", "Tomorrow heading")
equal(afterSchool.schoolDuties.map { $0.slot.title }, ["2. Kat"], "Today's floor duty")
equal(afterSchool.tomorrowSchoolDuties.map { $0.slot.title }, ["Zemin Kat"], "Tomorrow school duty")
equal(afterSchool.tomorrowBoardingDuties.map { $0.slot.title }, ["Erkek Pansiyon"], "Tomorrow boarding duty")
let both = SchoolClock.view(dynamic, at: time("2026-12-08", 9))
equal(both.schoolDuties.count, 1, "School retained")
equal(both.boardingDuties.count, 1, "Boarding retained separately")
equal(both.schoolDuties.first?.active(at: both.date), true, "School in progress")
equal(both.boardingDuties.first?.active(at: both.date), false, "Boarding scheduled later")
let overnight = SchoolClock.view(dynamic, at: time("2026-12-09", 7))
equal(overnight.boardingDuties.first?.active(at: overnight.date), true, "Boarding remains active next morning")
equal(SchoolClock.view(dynamic, at: time("2026-12-09", 8)).boardingDuties.count, 0, "Boarding removes at end time")
let timeline = SchoolClock.timelineDates(dynamic, after: time("2026-12-07", 19))
equal(timeline.contains(time("2026-12-08", 0)), true, "Midnight timeline")
equal(timeline.contains(time("2026-12-08", 8, 30)), true, "Tomorrow lesson boundary")
equal(timeline.contains(time("2026-12-08", 17)), true, "Boarding begins")
equal(timeline.contains(time("2026-12-09", 8)), true, "Overnight ends in timeline")
equal(timeline, Array(Set(timeline)).sorted(), "Timeline ordered unique")
print("MualliMate timetable, backup, current/next, separate duties and timeline tests passed")
