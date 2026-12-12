import Foundation

enum ProgramText {
    static let locale = Locale(identifier: "tr_TR")

    static func weekday(_ date: Date, abbreviated: Bool = false) -> String {
        let names = abbreviated
            ? ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"]
            : ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"]
        return names[SchoolClock.calendar.component(.weekday, from: date) - 1]
    }

    static func date(_ date: Date, withTime: Bool = false) -> String {
        formatted(date, as: withTime ? "d MMMM yyyy '·' HH:mm" : "d MMMM")
    }

    static func time(_ date: Date) -> String {
        formatted(date, as: "HH:mm")
    }

    static func lessonHours(_ lesson: SchoolClock.Slot, relativeTo now: Date) -> String {
        guard !SchoolClock.calendar.isDate(lesson.start, inSameDayAs: now) else { return lesson.hours }
        return "\(weekday(lesson.start, abbreviated: true)) \(lesson.hours)"
    }

    static func dutyStatus(_ duty: SchoolClock.DutyInfo, relativeTo now: Date) -> String {
        if duty.active(at: now) { return "Şimdi" }
        if duty.slot.end <= now { return "Bitti" }
        return time(duty.slot.start)
    }

    static func agendaLabel(_ day: SchoolClock.DayView) -> String {
        if !day.isFutureAgenda { return "Kalan dersler" }
        let tomorrow = SchoolClock.addDays(1, to: SchoolClock.calendar.startOfDay(for: day.date))
        return SchoolClock.calendar.isDate(day.agendaDate, inSameDayAs: tomorrow)
            ? "Yarın · " + weekday(day.agendaDate, abbreviated: true)
            : weekday(day.agendaDate)
    }

    private static func formatted(_ date: Date, as format: String) -> String {
        let formatter = DateFormatter()
        formatter.locale = locale
        formatter.calendar = SchoolClock.calendar
        formatter.timeZone = SchoolClock.calendar.timeZone
        formatter.dateFormat = format
        return formatter.string(from: date)
    }
}
