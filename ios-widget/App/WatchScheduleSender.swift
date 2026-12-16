import Foundation
import WatchConnectivity

final class WatchScheduleSender: NSObject, WCSessionDelegate {
    static let shared = WatchScheduleSender()
    private let store = SnapshotStore()
    private var lastSent: Data?
    private var lastAppearance: Data?
    private override init() {
        super.init()
        if WCSession.isSupported() {
            WCSession.default.delegate = self
            WCSession.default.activate()
        }
    }

    private func latest() -> Data? {
        guard let snapshot = try? store.read(sharedOnly: true) else { return nil }
        return try? WatchScheduleTransport.payload(snapshot)
    }

    private func context() -> [String: Any] {
        var context: [String: Any] = [:]
        if let schedule = latest() { context[WatchScheduleTransport.key] = schedule }
        if let appearance = WatchAppearanceStore.payload() { context[WatchAppearanceStore.key] = appearance }
        return context
    }

    func sync() {
        DispatchQueue.main.async { [weak self] in
            guard let self, WCSession.isSupported() else { return }
            let session = WCSession.default
            guard session.activationState == .activated, session.isPaired,
                  session.isWatchAppInstalled else { return }
            let context = self.context()
            let payload = context[WatchScheduleTransport.key] as? Data
            let appearance = context[WatchAppearanceStore.key] as? Data
            guard payload != self.lastSent || appearance != self.lastAppearance else { return }
            do {
                try session.updateApplicationContext(context)
                self.lastSent = payload
                self.lastAppearance = appearance
            } catch {
                // Never remove the watch's last valid local snapshot; retry on next sync.
            }
        }
    }

    func session(_ session: WCSession, activationDidCompleteWith activationState: WCSessionActivationState, error: Error?) {
        if activationState == .activated { sync() }
    }
    func sessionDidBecomeInactive(_ session: WCSession) {}
    func sessionDidDeactivate(_ session: WCSession) {
        DispatchQueue.main.async { self.lastSent = nil; self.lastAppearance = nil; session.activate() }
    }
    func sessionWatchStateDidChange(_ session: WCSession) {
        DispatchQueue.main.async { self.lastSent = nil; self.lastAppearance = nil; self.sync() }
    }
    func session(_ session: WCSession, didReceiveMessage message: [String: Any],
                 replyHandler: @escaping ([String: Any]) -> Void) {
        guard message[WatchScheduleTransport.request] as? Bool == true else {
            replyHandler([:]); return
        }
        replyHandler(context())
    }
}
