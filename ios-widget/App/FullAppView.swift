import SwiftUI
import UIKit
import WebKit
import WidgetKit

private let appURL = URL(string: "https://chnbcc1.github.io/orctkp/")!

struct FullAppView: View {
    @StateObject private var session = WebSession()
    @Environment(\.scenePhase) private var phase

    var body: some View {
        VStack(spacing: 0) {
            ZStack {
                WebContainer(session: session)
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                if let error = session.loadError {
                    VStack(spacing: 16) {
                        Image(systemName: "exclamationmark.icloud").font(.largeTitle)
                        Text("MualliMate+ açılamadı").font(.headline)
                        Text(error).font(.subheadline).multilineTextAlignment(.center)
                        Button("Yeniden Dene") { session.reload() }.buttonStyle(.borderedProminent)
                        Button("Ders ve nöbeti göster") { session.showTools = true }
                    }
                    .padding(24)
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                    .background(Color(uiColor: .systemBackground))
                } else if session.loading {
                    ProgressView("MualliMate+ açılıyor…").padding(20)
                        .background(.regularMaterial, in: RoundedRectangle(cornerRadius: 16))
                }
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .ignoresSafeArea(.container, edges: .bottom)
        .background {
            // Extend the active surface behind system indicators, keeping controls inside the safe area.
            VStack(spacing: 0) {
                session.topSurface
                session.bottomSurface
            }.ignoresSafeArea()
        }
        .preferredColorScheme(session.showTools || session.loadError != nil ? nil : .dark)
        .sheet(isPresented: $session.showTools) {
            VStack(spacing: 0) {
                HStack {
                    Text("MualliMate+ · iOS").font(.headline)
                    Spacer()
                    Button("Kapat") { session.showTools = false }
                }.padding()
                Label(session.syncStatus, systemImage: "checklist")
                    .font(.subheadline).padding(.horizontal).padding(.bottom, 8)
                Text("İlk geçişte eski web uygulamasından Cihaz Aktarımı Tam Yedeği alın. Yeni uygulamada aynı yedeği içe aktarın. Web kayıtları ve iOS kayıtları ayrı tutulur; eski uygulamanızı silmeyin. Ders ve nöbet değişiklikleri iOS widget'ına otomatik aktarılır.")
                    .font(.footnote).padding(.horizontal)
                ProgramView()
                Button("MualliMate ekranını yenile") { session.showTools = false; session.reload() }.padding()
            }
        }
        .onAppear { session.sync() }
        .onChange(of: phase) { _, value in
            if value == .active { session.sync() }
        }
        .environment(\.locale, ProgramText.locale)
    }
}

private struct WebContainer: UIViewRepresentable {
    let session: WebSession
    func makeUIView(context: Context) -> WKWebView { session.webView }
    func updateUIView(_ uiView: WKWebView, context: Context) {}
}

private final class SafeAreaWebView: WKWebView {
    private var lastBottom: CGFloat = -1
    override func layoutSubviews() {
        super.layoutSubviews()
        publishBottomInset()
    }
    func publishBottomInset(force: Bool = false) {
        let bottom = max(safeAreaInsets.bottom, window?.safeAreaInsets.bottom ?? 0)
        guard force || lastBottom != bottom else { return }
        lastBottom = bottom
        evaluateJavaScript("document.documentElement?.style.setProperty('--mm-bottom364','\(Int(ceil(bottom)))px')", completionHandler: nil)
    }
}

private final class WeakMessageHandler: NSObject, WKScriptMessageHandler {
    weak var target: WebSession?
    init(target: WebSession) { self.target = target }
    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        target?.userContentController(userContentController, didReceive: message)
    }
}

private final class WebSession: NSObject, ObservableObject, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler, WKDownloadDelegate {
    @Published var surface = "page"
    private var green: Color { Color(red: 5/255.0, green: 59/255.0, blue: 52/255.0) }
    var topSurface: Color {
        switch surface {
        case "camera": return .black
        case "modal": return Color(red: 123/255.0, green: 138/255.0, blue: 133/255.0)
        default: return green
        }
    }
    var bottomSurface: Color {
        surface == "page" ? Color(red: 230/255.0, green: 237/255.0, blue: 230/255.0) : topSurface
    }
    @Published var loading = true
    @Published var loadError: String?
    @Published var syncStatus = "Ders programı bekleniyor"
    @Published var showTools = false
    private let snapshotStore = SnapshotStore()
    private let authoritativeKey = "MualliMateNativeScheduleAuthorityV1"
    private var downloads: [ObjectIdentifier: URL] = [:]
    private var opticalCameraToken: String?
    private var didRecover = false
    private var lastWidgetReload = Date.distantPast

    lazy var webView: WKWebView = {
        let config = WKWebViewConfiguration()
        config.websiteDataStore = .default()
        config.limitsNavigationsToAppBoundDomains = true
        config.allowsInlineMediaPlayback = true
        config.defaultWebpagePreferences.allowsContentJavaScript = true
        let controller = WKUserContentController()
        controller.add(WeakMessageHandler(target: self), name: "mualliMate")
        if let url = Bundle.main.url(forResource: "NativeBridge", withExtension: "js"),
           let script = try? String(contentsOf: url, encoding: .utf8) {
            controller.addUserScript(WKUserScript(source: script, injectionTime: .atDocumentEnd, forMainFrameOnly: true))
        } else {
            syncStatus = "Widget bağlantısı yüklenemedi"
        }
        config.userContentController = controller
        let view = SafeAreaWebView(frame: .zero, configuration: config)
        view.navigationDelegate = self
        view.uiDelegate = self
        view.allowsBackForwardNavigationGestures = true
        // The web surface extends behind the home indicator; its content retains the bottom inset.
        view.scrollView.contentInsetAdjustmentBehavior = .never
        view.scrollView.alwaysBounceVertical = false
        view.scrollView.bounces = false
        view.load(URLRequest(url: appURL, cachePolicy: .useProtocolCachePolicy, timeoutInterval: 30))
        return view
    }()

    static func isAppURL(_ url: URL?) -> Bool {
        guard let url else { return false }
        return url.scheme == "https" && url.host == appURL.host && (url.path == "/orctkp" || url.path.hasPrefix("/orctkp/"))
    }

    func reload() {
        loadError = nil
        loading = true
        webView.load(URLRequest(url: appURL, cachePolicy: .useProtocolCachePolicy, timeoutInterval: 30))
    }

    private func refreshWidgets(force: Bool = false) {
        guard force || Date().timeIntervalSince(lastWidgetReload) >= 300 else { return }
        lastWidgetReload = Date()
        // All three widget kinds include every supported Lock Screen family.
        WidgetCenter.shared.reloadAllTimelines()
    }

    func sync() {
        WatchScheduleSender.shared.sync()
        if snapshotStore.sharedDirectory != nil {
            try? snapshotStore.repairSharedProtection()
            if (try? snapshotStore.read(sharedOnly: true)) != nil { refreshWidgets() }
        }
        webView.evaluateJavaScript("window.mualliMateNativeSync?.()") { _, _ in }
    }

    func webView(_ webView: WKWebView, didStartProvisionalNavigation navigation: WKNavigation!) {
        loading = true
        loadError = nil
    }
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        (webView as? SafeAreaWebView)?.publishBottomInset(force: true)
        loading = false
        loadError = nil
        didRecover = false
        sync()
    }
    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) { handle(error) }
    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) { handle(error) }
    private func handle(_ error: Error) {
        if (error as NSError).code == NSURLErrorCancelled { return }
        loading = false
        loadError = "İlk kullanımda internet bağlantısı gerekir. Bağlantıyı kontrol edin veya daha önce açtıysanız yeniden deneyin. Kayıtlarınız silinmez."
    }
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        if !didRecover { didRecover = true; reload() }
        else { loading = false; loadError = "Uygulama görüntüleyicisi yeniden başlatılmalı." }
    }

    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        let url = navigationAction.request.url
        if navigationAction.shouldPerformDownload { decisionHandler(.download); return }
        if navigationAction.targetFrame?.isMainFrame == false { decisionHandler(.allow); return }
        if Self.isAppURL(url) { decisionHandler(.allow); return }
        if url?.scheme == "blob" { decisionHandler(.download); return }
        if let url, ["https", "http", "tel", "mailto", "sms", "whatsapp"].contains(url.scheme ?? ""),
           navigationAction.navigationType == .linkActivated || navigationAction.targetFrame == nil {
            UIApplication.shared.open(url)
        }
        decisionHandler(.cancel)
    }

    func webView(_ webView: WKWebView, decidePolicyFor navigationResponse: WKNavigationResponse, decisionHandler: @escaping (WKNavigationResponsePolicy) -> Void) {
        if !navigationResponse.canShowMIMEType { decisionHandler(.download); return }
        decisionHandler(.allow)
    }

    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration, for navigationAction: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if navigationAction.targetFrame == nil, Self.isAppURL(navigationAction.request.url) {
            webView.load(navigationAction.request)
        }
        return nil
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame, Self.isAppURL(message.frameInfo.request.url),
              let object = message.body as? [String: Any], let type = object["type"] as? String else { return }
        if type == "surface", let value = object["payload"] as? String,
           ["page", "modal", "camera", "drawer"].contains(value) {
            if surface != value { surface = value }
            return
        }
        if type == "opticalCapture", let token = object["payload"] as? String,
           token.count <= 120 {
            openOpticalCamera(token: token)
            return
        }
        if type == "tools" { showTools = true; sync(); return }
        if type == "print" {
            let controller = UIPrintInteractionController.shared
            let info = UIPrintInfo(dictionary: nil)
            info.jobName = "MualliMate+ Belge"
            info.outputType = .general
            controller.printInfo = info
            controller.printFormatter = webView.viewPrintFormatter()
            controller.present(animated: true, completionHandler: nil)
            return
        }
        guard type == "snapshot", let raw = object["payload"] as? String,
              raw.utf8.count <= 2_000_000 else { return }
        do {
            let incoming = try ScheduleSnapshot.decode(Data(raw.utf8))
            guard snapshotStore.sharedDirectory != nil else {
                syncStatus = "Widget ortak veri alanı erişilemiyor"
                return
            }
            try snapshotStore.repairSharedProtection()
            let existing = try snapshotStore.read(sharedOnly: true)
            let hasProgram = !incoming.lessons.isEmpty || !incoming.duties.isEmpty || incoming.boarding != nil
            // A newly installed WebKit store is empty. Never overwrite existing pilot data before import.
            if !hasProgram && !UserDefaults.standard.bool(forKey: authoritativeKey), let existing,
               !existing.lessons.isEmpty || !existing.duties.isEmpty || existing.boarding != nil {
                syncStatus = "Eski program korundu · tam yedeği aktarın"
                refreshWidgets()
                WatchScheduleSender.shared.sync()
                return
            }
            if existing == nil || existing?.lessons != incoming.lessons || existing?.duties != incoming.duties || existing?.boarding != incoming.boarding {
                if try snapshotStore.save(incoming) {
                    refreshWidgets(force: true)
                    WatchScheduleSender.shared.sync()
                }
            }
            refreshWidgets()
            if hasProgram { UserDefaults.standard.set(true, forKey: authoritativeKey) }
            syncStatus = hasProgram ? "Widget güncel · \(incoming.lessons.count) ders" : "Henüz ders/nöbet girilmedi"
        } catch {
            syncStatus = "Widget: geçersiz program; son geçerli kayıt korundu"
        }
    }

    // No website camera permission is used for optical capture.
    func webView(_ webView: WKWebView, requestMediaCapturePermissionFor origin: WKSecurityOrigin,
                 initiatedByFrame frame: WKFrameInfo, type: WKMediaCaptureType,
                 decisionHandler: @escaping (WKPermissionDecision) -> Void) {
        decisionHandler(.deny)
    }

    private func cancelOpticalCamera(token: String) {
        if opticalCameraToken == token { opticalCameraToken = nil }
        webView.callAsyncJavaScript("window.mmNativeOpticalCancel364?.(token); return true;",
                                    arguments: ["token": token], in: nil, in: .page, completionHandler: nil)
    }

    private func openOpticalCamera(token: String) {
        guard opticalCameraToken == nil else { return }
        guard let presenter, Self.isAppURL(webView.url) else {
            cancelOpticalCamera(token: token); return
        }
        opticalCameraToken = token
        let camera = OpticalCameraViewController(transfer: { [weak self] files, completion in
            guard let self else { completion(false); return }
            Task { @MainActor in
                do {
                    guard self.opticalCameraToken == token, Self.isAppURL(self.webView.url) else {
                        completion(false); return
                    }
                    for url in files {
                        let bytes = try Data(contentsOf: url).base64EncodedString()
                        let accepted = try await self.webView.callAsyncJavaScript(
                            "return window.mmNativeOpticalStage364?.(token, name, bytes) === true;",
                            arguments: ["token": token, "name": url.lastPathComponent, "bytes": bytes],
                            in: nil, contentWorld: .page)
                        guard (accepted as? Bool) == true else { completion(false); return }
                    }
                    let accepted = try await self.webView.callAsyncJavaScript(
                        "return window.mmNativeOpticalCommit364?.(token, names) === true;",
                        arguments: ["token": token, "names": files.map(\.lastPathComponent)],
                        in: nil, contentWorld: .page)
                    guard (accepted as? Bool) == true else { completion(false); return }
                    self.opticalCameraToken = nil
                    completion(true)
                } catch { completion(false) }
            }
        }, onCancel: { [weak self] in self?.cancelOpticalCamera(token: token) })
        presenter.present(camera, animated: true)
    }

    private var presenter: UIViewController? {
        let scene = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }.first { $0.activationState == .foregroundActive }
        var controller = scene?.windows.first(where: { $0.isKeyWindow })?.rootViewController
        while let next = controller?.presentedViewController { controller = next }
        return controller
    }

    func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
        guard let presenter else { completionHandler(); return }
        let alert = UIAlertController(title: "MualliMate+", message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: "Tamam", style: .default) { _ in completionHandler() })
        presenter.present(alert, animated: true)
    }

    func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
        guard let presenter else { completionHandler(false); return }
        let alert = UIAlertController(title: "MualliMate+", message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: "Vazgeç", style: .cancel) { _ in completionHandler(false) })
        alert.addAction(UIAlertAction(title: "Tamam", style: .default) { _ in completionHandler(true) })
        presenter.present(alert, animated: true)
    }

    func webView(_ webView: WKWebView, runJavaScriptTextInputPanelWithPrompt prompt: String, defaultText: String?, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (String?) -> Void) {
        guard let presenter else { completionHandler(nil); return }
        let alert = UIAlertController(title: "MualliMate+", message: prompt, preferredStyle: .alert)
        alert.addTextField { $0.text = defaultText }
        alert.addAction(UIAlertAction(title: "Vazgeç", style: .cancel) { _ in completionHandler(nil) })
        alert.addAction(UIAlertAction(title: "Tamam", style: .default) { _ in completionHandler(alert.textFields?.first?.text) })
        presenter.present(alert, animated: true)
    }

    func webView(_ webView: WKWebView, navigationAction: WKNavigationAction, didBecome download: WKDownload) { download.delegate = self }
    func webView(_ webView: WKWebView, navigationResponse: WKNavigationResponse, didBecome download: WKDownload) { download.delegate = self }

    func download(_ download: WKDownload, decideDestinationUsing response: URLResponse, suggestedFilename: String, completionHandler: @escaping (URL?) -> Void) {
        let dir = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString, isDirectory: true)
        do {
            try FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
            let path = (suggestedFilename as NSString).lastPathComponent
            let url = dir.appendingPathComponent(path.isEmpty || path == "." || path == ".." ? "MualliMate-dosya" : path)
            downloads[ObjectIdentifier(download)] = url
            completionHandler(url)
        } catch { completionHandler(nil) }
    }
    func downloadDidFinish(_ download: WKDownload) {
        guard let url = downloads.removeValue(forKey: ObjectIdentifier(download)) else { return }
        guard let presenter else { try? FileManager.default.removeItem(at: url.deletingLastPathComponent()); return }
        let sheet = UIActivityViewController(activityItems: [url], applicationActivities: nil)
        sheet.completionWithItemsHandler = { _, _, _, _ in try? FileManager.default.removeItem(at: url.deletingLastPathComponent()) }
        if let popover = sheet.popoverPresentationController {
            popover.sourceView = presenter.view
            popover.sourceRect = CGRect(x: presenter.view.bounds.midX, y: presenter.view.bounds.midY, width: 1, height: 1)
        }
        presenter.present(sheet, animated: true)
    }
    func download(_ download: WKDownload, didFailWithError error: Error, resumeData: Data?) {
        if let url = downloads.removeValue(forKey: ObjectIdentifier(download)) { try? FileManager.default.removeItem(at: url.deletingLastPathComponent()) }
        guard let presenter else { return }
        let alert = UIAlertController(title: "Dosya indirilemedi", message: "İşlemi tekrar deneyin.", preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: "Tamam", style: .default))
        presenter.present(alert, animated: true)
    }
}
