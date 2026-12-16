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

func moment(_ day: String, _ hour: Int, _ minute: Int = 0) -> Date {
    SchoolClock.day(day)!.addingTimeInterval(Double(hour * 3600 + minute * 60))
}
let week = ScheduleSnapshot(exportedAt: moment("2026-12-14", 0), lessons: [
    .init(weekday: 2, course: "Matematik", className: "9/A", start: "08:30", end: "09:10"),
    .init(weekday: 2, course: "Tarih", className: "10/B", start: "09:20", end: "10:00"),
    .init(weekday: 3, course: "Matematik", className: "11/A", start: "08:30", end: "09:10"),
    .init(weekday: 3, course: "Tarih", className: "12/B", start: "09:20", end: "10:00")
], duties: [.init(date: "2026-12-14", place: "2. Kat", start: "08:00", end: "15:30"),
            .init(date: "2026-12-16", place: "1. Kat", start: "08:00", end: "15:30")],
   boarding: .init(startDate: "2026-12-14", place: "Pansiyon", start: "17:00", end: "08:00"))
var theme = WatchAppearance.defaults
func dashboard(_ day: String, _ hour: Int, _ minute: Int = 0) -> WatchDashboard {
    WatchDashboard.make(week, appearance: theme, at: moment(day, hour, minute))
}
precondition(theme.valid)
precondition(theme.largeClockEnabled)
let legacy = try JSONEncoder().encode(theme)
precondition(WatchAppearanceStore.decode(legacy)?.largeClockEnabled == true)
theme.showsLargeClock = false
precondition(WatchAppearanceStore.decode(try! JSONEncoder().encode(theme))?.largeClockEnabled == false)
theme = .defaults
precondition(WatchAppearanceStore.decode(try! JSONEncoder().encode(theme)) == theme)
theme.title = "Cihan Hocam"; theme.showsTitle = false
theme.current.background = "#FFFFFF"
precondition(theme.current.textColor == "#000000")
theme.current.background = "#GGGGGG"
precondition(!theme.valid)
theme = .defaults
precondition(dashboard("2026-12-14", 7).left.slot?.detail == "9/A")
precondition(dashboard("2026-12-14", 7).right.slot?.detail == "10/B")
precondition(dashboard("2026-12-14", 8, 45).left.label == "Şimdiki ders")
precondition(dashboard("2026-12-14", 9, 10).left.label == "Ders arası")
precondition(dashboard("2026-12-14", 16).left.slot?.detail == "11/A")
precondition(dashboard("2026-12-14", 16).right.slot?.detail == "12/B")
precondition(dashboard("2026-12-14", 16).school?.slot.title == "1. Kat")
precondition(dashboard("2026-12-14", 16).boarding?.slot.start == moment("2026-12-14", 17))
precondition(dashboard("2026-12-15", 7).boarding?.active(at: moment("2026-12-15", 7)) == true)
precondition(dashboard("2026-12-19", 12).left.slot?.detail == "9/A")
theme.holidays = [.init(start: "2026-12-15", end: "2026-12-18")]
precondition(dashboard("2026-12-14", 16).left.slot?.detail == "9/A")
precondition(dashboard("2026-12-15", 9).left.slot?.detail == "9/A")
theme.holidayClockOnly = true
precondition(dashboard("2026-12-15", 9).clockOnly)
precondition(dashboard("2026-12-15", 9).school?.slot.title == "1. Kat")
theme.showUpcomingDuties = false
precondition(dashboard("2026-12-15", 9).school == nil)
let todayOnly = WatchDashboard.make(week, appearance: .defaults, at: moment("2026-12-14", 16), todayDutiesOnly: true)
precondition(todayOnly.school?.slot.title == "2. Kat")
precondition(todayOnly.boarding?.slot.start == moment("2026-12-14", 17))
let noDuty = WatchDashboard.make(week, appearance: .defaults, at: moment("2026-12-15", 12), todayDutiesOnly: true)
precondition(noDuty.school == nil && noDuty.boarding == nil)
let overnight = WatchDashboard.make(week, appearance: .defaults, at: moment("2026-12-15", 7), todayDutiesOnly: true)
precondition(overnight.boarding?.active(at: moment("2026-12-15", 7)) == true)
print("T-face tests: palette, transport, before/during/gap/after/weekend/holiday, independent duties")

let activeFace = WatchDashboard.make(week, appearance: .defaults, at: moment("2026-12-14", 8, 45), todayDutiesOnly: true)
let faceCurrent = WatchFaceContent.make(.current, dashboard: activeFace)
precondition(faceCurrent.primary == "9/A" && faceCurrent.label == "Şimdiki ders")
precondition(WatchFaceContent.make(.next, dashboard: activeFace).primary == "10/B")
precondition(WatchFaceContent.make(.countdown, dashboard: activeFace).until == moment("2026-12-14", 9, 10))
precondition(WatchFaceContent.make(.current, dashboard: todayOnly).primary == "11/A")
precondition(WatchFaceContent.make(.next, dashboard: todayOnly).primary == "12/B")
precondition(WatchFaceContent.make(.school, dashboard: todayOnly).primary == "2. Kat")
precondition(WatchFaceContent.make(.duties, dashboard: todayOnly).primary == "2 nöbet")
precondition(WatchFaceContent.make(.duties, dashboard: noDuty).primary == "—")
precondition(WatchFaceContent.make(.boarding, dashboard: overnight).primary == "Pansiyon")
precondition(WatchFaceContent.make(.current, dashboard: nil).detail == "Program bekleniyor")
print("Native face complications: active and next-day lessons, countdown, today's duties and overnight duty passed")
