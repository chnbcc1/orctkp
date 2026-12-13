import Foundation
import WatchConnectivity

final class WatchScheduleSender: NSObject, WCSessionDelegate {
    static let shared = WatchScheduleSender()
    private let store = SnapshotStore()
    private var lastSent: Data?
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

    func sync() {
        DispatchQueue.main.async { [weak self] in
            guard let self, WCSession.isSupported() else { return }
            let session = WCSession.default
            guard session.activationState == .activated, session.isPaired,
                  session.isWatchAppInstalled, let payload = self.latest(), payload != self.lastSent else { return }
            do {
                try session.updateApplicationContext([WatchScheduleTransport.key: payload])
                self.lastSent = payload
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
        DispatchQueue.main.async { self.lastSent = nil; session.activate() }
    }
    func sessionWatchStateDidChange(_ session: WCSession) {
        DispatchQueue.main.async { self.lastSent = nil; self.sync() }
    }
    func session(_ session: WCSession, didReceiveMessage message: [String: Any],
                 replyHandler: @escaping ([String: Any]) -> Void) {
        guard message[WatchScheduleTransport.request] as? Bool == true, let payload = latest() else {
            replyHandler([:]); return
        }
        replyHandler([WatchScheduleTransport.key: payload])
    }
}
