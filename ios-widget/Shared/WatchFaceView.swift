import SwiftUI

extension Color {
    init(watchHex value: String) {
        let n = UInt32(value.dropFirst(), radix: 16) ?? 0
        self.init(red: Double((n >> 16) & 255) / 255, green: Double((n >> 8) & 255) / 255, blue: Double(n & 255) / 255)
    }
}

struct WatchFaceView: View {
    let appearance: WatchAppearance
    let dashboard: WatchDashboard
    var openDetails: (() -> Void)? = nil

    var body: some View {
        GeometryReader { geo in
            let height = geo.size.height
            let width = geo.size.width
            let scale = min(1.10, max(0.75, min(width / 176, height / 200)))
            let panel = appearance.clock
            let largeClock = appearance.largeClockEnabled || dashboard.clockOnly
            let contentScale = largeClock ? scale : min(1.15, max(0.80, min(width / 170, height / 185)))
            VStack(spacing: 3 * contentScale) {
                if appearance.showsTitle && !appearance.title.isEmpty {
                    Text(appearance.title).font(.system(size: (largeClock ? 11 : 15) * contentScale, weight: .semibold))
                        .foregroundStyle(Color(watchHex: appearance.accent))
                        .lineLimit(1).minimumScaleFactor(0.55)
                }
                if largeClock {
                    Text(ProgramText.time(dashboard.now))
                        .font(.system(size: CGFloat(48 * appearance.clockSize) * scale, weight: .bold, design: .rounded))
                        .monospacedDigit().lineLimit(1).minimumScaleFactor(0.5)
                        .accessibilityLabel("Saat " + ProgramText.time(dashboard.now))
                }
                Text(ProgramText.date(dashboard.now) + " · " + ProgramText.weekday(dashboard.now))
                    .font(.system(size: (largeClock ? 10 : 15) * contentScale, weight: .medium)).lineLimit(1).minimumScaleFactor(0.75)
                if !dashboard.status.isEmpty {
                    Text(dashboard.status).font(.system(size: (largeClock ? 9 : 12) * contentScale)).lineLimit(1).minimumScaleFactor(0.75)
                }
                if !dashboard.clockOnly {
                    Rectangle().fill(Color(watchHex: appearance.accent)).frame(height: 1)
                    HStack(spacing: 4 * scale) {
                        lesson(dashboard.left, colors: appearance.current, scale: contentScale, expanded: !largeClock)
                        Rectangle().fill(Color(watchHex: appearance.accent)).frame(width: 1)
                        lesson(dashboard.right, colors: appearance.next, scale: contentScale, expanded: !largeClock)
                    }
                    .frame(maxHeight: .infinity)
                } else { Spacer(minLength: 0) }
                if let school = dashboard.school {
                    duty(school, colors: appearance.school, scale: contentScale, expanded: !largeClock, label: "Nöbet")
                }
                if let boarding = dashboard.boarding {
                    duty(boarding, colors: appearance.boarding, scale: contentScale, expanded: !largeClock, label: "Pansiyon")
                }
                if let openDetails {
                    Button(action: openDetails) {
                        Label("Program", systemImage: "list.bullet").font(.system(size: (largeClock ? 10 : 13) * contentScale, weight: .medium))
                            .frame(maxWidth: .infinity)
                    }
                    .buttonStyle(.plain).padding(.vertical, 2).accessibilityLabel("Ayrıntılı programı aç")
                }
            }
            .foregroundStyle(Color(watchHex: panel.textColor))
            .padding(.horizontal, 3)
            .frame(maxWidth: .infinity, maxHeight: .infinity)
        }
        .background(Color(watchHex: appearance.clock.background).ignoresSafeArea())
        .environment(\.locale, ProgramText.locale)
    }
    private func lesson(_ card: WatchDashboard.Card, colors: WatchAppearance.Panel, scale: CGFloat, expanded: Bool) -> some View {
        VStack(spacing: 2 * scale) {
            Text(card.label).font(.system(size: (expanded ? 13 : 9) * scale, weight: .semibold))
                .lineLimit(1).minimumScaleFactor(0.6)
            if let slot = card.slot {
                Text(slot.detail.isEmpty ? slot.title : slot.detail)
                    .font(.system(size: (expanded ? 30 : 22) * scale, weight: .bold)).lineLimit(1).minimumScaleFactor(0.55)
                if !slot.detail.isEmpty {
                    Text(slot.title).font(.system(size: (expanded ? 14 : 10) * scale)).lineLimit(1).minimumScaleFactor(0.65)
                }
                Text(ProgramText.lessonHours(slot, relativeTo: dashboard.now))
                    .font(.system(size: (expanded ? 12 : 9) * scale)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.65)
            } else {
                Text(card.message).font(.system(size: (expanded ? 18 : 14) * scale, weight: .semibold)).lineLimit(2).minimumScaleFactor(0.6)
            }
            if let end = card.countdown, end > dashboard.now {
                Text("\(max(1, Int(ceil(end.timeIntervalSince(dashboard.now)/60)))) dk kaldı")
                    .font(.system(size: (expanded ? 12 : 9) * scale, weight: .semibold)).lineLimit(1).minimumScaleFactor(0.7)
            }
        }
        .multilineTextAlignment(.center)
        .foregroundStyle(Color(watchHex: colors.textColor))
        .padding(3 * scale)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(Color(watchHex: colors.background), in: RoundedRectangle(cornerRadius: 10))
        .accessibilityElement(children: .combine)
    }
    private func duty(_ item: SchoolClock.DutyInfo, colors: WatchAppearance.Panel, scale: CGFloat, expanded: Bool, label: String) -> some View {
        let day = SchoolClock.calendar.startOfDay(for: dashboard.now)
        let prefix = item.slot.start >= SchoolClock.addDays(1, to: day)
            ? (SchoolClock.calendar.isDate(item.slot.start, inSameDayAs: SchoolClock.addDays(1, to: day)) ? "Yarın " : ProgramText.date(item.slot.start) + " ")
            : ""
        let time = item.active(at: dashboard.now) ? " · Şimdi" : " · " + ProgramText.time(item.slot.start)
        let place = item.slot.title.caseInsensitiveCompare(label) == .orderedSame ? "" : " · " + item.slot.title
        return Text(prefix + label + place + time)
            .font(.system(size: (expanded ? 13 : 10) * scale, weight: .semibold))
            .lineLimit(expanded ? 2 : 1).minimumScaleFactor(0.7)
            .foregroundStyle(Color(watchHex: colors.textColor))
            .frame(maxWidth: .infinity).padding(.horizontal, 3 * scale).padding(.vertical, (expanded ? 5 : 4) * scale)
            .background(Color(watchHex: colors.background), in: RoundedRectangle(cornerRadius: 7))
    }
}
