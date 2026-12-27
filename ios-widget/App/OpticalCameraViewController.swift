import AVFoundation
import ImageIO
import UniformTypeIdentifiers
import UIKit

/// A native still-photo session. Each JPEG is stored in a temporary private directory
/// until the complete set is handed to the existing local optical reader.
final class OpticalCameraViewController: UIViewController, AVCapturePhotoCaptureDelegate {
    typealias Transfer = ([URL], @escaping (Bool) -> Void) -> Void
    private let session = AVCaptureSession()
    private let output = AVCapturePhotoOutput()
    private let queue = DispatchQueue(label: "tr.muallimate.optics.capture")
    private lazy var preview = AVCaptureVideoPreviewLayer(session: session)
    private let previewView = UIView()
    private let counter = UILabel()
    private let status = UILabel()
    private let snap = UIButton(type: .system)
    private let undo = UIButton(type: .system)
    private let done = UIButton(type: .system)
    private let cancel = UIButton(type: .system)
    private var files: [URL] = []
    private let directory = FileManager.default.temporaryDirectory
        .appendingPathComponent("muallimate-optics-" + UUID().uuidString, isDirectory: true)
    private var ready = false
    private var busy = false
    private var closing = false
    private let transfer: Transfer
    private let onCancel: () -> Void

    init(transfer: @escaping Transfer, onCancel: @escaping () -> Void) {
        self.transfer = transfer
        self.onCancel = onCancel
        super.init(nibName: nil, bundle: nil)
        modalPresentationStyle = .overFullScreen
        isModalInPresentation = true
    }

    required init?(coder: NSCoder) { fatalError("init(coder:)") }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .black
        previewView.backgroundColor = .black
        preview.videoGravity = .resizeAspect
        previewView.layer.addSublayer(preview)
        counter.font = .preferredFont(forTextStyle: .headline)
        counter.textColor = .white
        counter.textAlignment = .center
        counter.setContentCompressionResistancePriority(.defaultLow, for: .horizontal)
        status.font = .preferredFont(forTextStyle: .subheadline)
        status.textColor = .white
        status.textAlignment = .center
        status.numberOfLines = 2
        status.text = "Kamera hazırlanıyor…"
        configure(cancel, title: "Vazgeç", action: #selector(cancelTapped))
        configure(done, title: "Optikleri Oku", action: #selector(finishTapped))
        configure(undo, title: "Sonuncuyu sil", action: #selector(undoTapped))
        configure(snap, title: "Fotoğraf Çek", action: #selector(captureTapped))
        snap.configuration = .filled()
        snap.configuration?.title = "Fotoğraf Çek"
        snap.configuration?.baseBackgroundColor = .white
        snap.configuration?.baseForegroundColor = .black
        let header = UIStackView(arrangedSubviews: [cancel, counter, done])
        header.alignment = .center
        header.distribution = .fill
        header.spacing = 8
        let controls = UIStackView(arrangedSubviews: [undo, snap])
        controls.distribution = .fillEqually
        controls.spacing = 12
        let stack = UIStackView(arrangedSubviews: [header, previewView, status, controls])
        stack.axis = .vertical
        stack.spacing = 8
        stack.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(stack)
        let area = view.safeAreaLayoutGuide
        NSLayoutConstraint.activate([
            stack.leadingAnchor.constraint(equalTo: area.leadingAnchor, constant: 12),
            stack.trailingAnchor.constraint(equalTo: area.trailingAnchor, constant: -12),
            stack.topAnchor.constraint(equalTo: area.topAnchor, constant: 6),
            stack.bottomAnchor.constraint(equalTo: area.bottomAnchor, constant: -8),
            header.heightAnchor.constraint(greaterThanOrEqualToConstant: 44),
            controls.heightAnchor.constraint(equalToConstant: 54),
            status.heightAnchor.constraint(greaterThanOrEqualToConstant: 25),
            previewView.heightAnchor.constraint(greaterThanOrEqualToConstant: 60)
        ])
        previewView.setContentHuggingPriority(.defaultLow, for: .vertical)
        refresh()
        do {
            try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
        } catch {
            status.text = "Geçici çekim alanı oluşturulamadı."
            return
        }
        authorize()
    }

    private func configure(_ button: UIButton, title: String, action: Selector) {
        var config = UIButton.Configuration.tinted()
        config.title = title
        config.baseForegroundColor = .white
        button.configuration = config
        button.addTarget(self, action: action, for: .touchUpInside)
    }

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        preview.frame = previewView.bounds
        if let connection = preview.connection, connection.isVideoOrientationSupported {
            connection.videoOrientation = orientation
        }
    }

    private var orientation: AVCaptureVideoOrientation {
        switch view.window?.windowScene?.interfaceOrientation {
        case .landscapeLeft: return .landscapeLeft
        case .landscapeRight: return .landscapeRight
        case .portraitUpsideDown: return .portraitUpsideDown
        default: return .portrait
        }
    }

    private func authorize() {
        switch AVCaptureDevice.authorizationStatus(for: .video) {
        case .authorized: start()
        case .notDetermined:
            AVCaptureDevice.requestAccess(for: .video) { [weak self] allowed in
                DispatchQueue.main.async {
                    guard let self, !self.closing else { return }
                    if allowed { self.start() } else { self.denied() }
                }
            }
        default: denied()
        }
    }

    private func denied() {
        status.text = "Kamera izni kapalı. Ayarlar > MualliMate+ > Kamera bölümünden açabilirsiniz."
        ready = false
        refresh()
    }

    private func start() {
        queue.async { [weak self] in
            guard let self else { return }
            self.session.beginConfiguration()
            self.session.sessionPreset = .photo
            guard let device = AVCaptureDevice.default(.builtInWideAngleCamera, for: .video, position: .back),
                  let input = try? AVCaptureDeviceInput(device: device),
                  self.session.canAddInput(input), self.session.canAddOutput(self.output) else {
                self.session.commitConfiguration()
                DispatchQueue.main.async { self.status.text = "Arka kamera açılamadı."; self.refresh() }
                return
            }
            self.session.addInput(input)
            self.session.addOutput(self.output)
            self.output.maxPhotoQualityPrioritization = .quality
            self.session.commitConfiguration()
            self.session.startRunning()
            let running = self.session.isRunning
            DispatchQueue.main.async {
                guard !self.closing else { self.stop(); return }
                self.ready = running
                self.status.text = running ? "Optik formun tamamı fotoğrafta görünsün." : "Kamera başlatılamadı."
                self.view.setNeedsLayout()
                self.refresh()
            }
        }
    }

    private func refresh() {
        counter.text = "\(files.count) fotoğraf"
        snap.isEnabled = ready && !busy && !closing
        done.isEnabled = !files.isEmpty && !busy && !closing
        undo.isEnabled = !files.isEmpty && !busy && !closing
        cancel.isEnabled = !busy && !closing
    }

    @objc private func captureTapped() {
        guard ready, !busy, !closing, session.isRunning else { return }
        busy = true
        refresh()
        status.text = "Çekiliyor…"
        let direction = orientation
        queue.async { [weak self] in
            guard let self else { return }
            if let connection = self.output.connection(with: .video), connection.isVideoOrientationSupported {
                connection.videoOrientation = direction
            }
            let settings = AVCapturePhotoSettings(format: [AVVideoCodecKey: AVVideoCodecType.jpeg])
            settings.photoQualityPrioritization = .quality
            self.output.capturePhoto(with: settings, delegate: self)
        }
    }

    func photoOutput(_ output: AVCapturePhotoOutput, didFinishProcessingPhoto photo: AVCapturePhoto, error: Error?) {
        var result: URL?
        if error == nil, let data = photo.fileDataRepresentation() {
            let url = directory.appendingPathComponent("Optik-" + UUID().uuidString + ".jpg")
            // Normalize EXIF rotation and keep sufficient resolution for small form bubbles.
            // No perspective crop, so all four registration marks remain in the file.
            if let source = CGImageSourceCreateWithData(data as CFData, nil),
               let image = CGImageSourceCreateThumbnailAtIndex(source, 0, [
                    kCGImageSourceCreateThumbnailFromImageAlways: true,
                    kCGImageSourceCreateThumbnailWithTransform: true,
                    kCGImageSourceThumbnailMaxPixelSize: 3200
               ] as CFDictionary),
               let destination = CGImageDestinationCreateWithURL(url as CFURL, UTType.jpeg.identifier as CFString, 1, nil) {
                CGImageDestinationAddImage(destination, image, [kCGImageDestinationLossyCompressionQuality: 0.95] as CFDictionary)
                if CGImageDestinationFinalize(destination) { result = url }
            }
            if result == nil {
                do { try data.write(to: url, options: .atomic); result = url } catch { }
            }
        }
        DispatchQueue.main.async { [weak self] in
            guard let self else { if let result { try? FileManager.default.removeItem(at: result) }; return }
            self.busy = false
            if let result, !self.closing {
                self.files.append(result)
                self.status.text = "Çekildi. Sıradaki formu yerleştirin."
            } else {
                if let result { try? FileManager.default.removeItem(at: result) }
                self.status.text = "Fotoğraf kaydedilemedi. Tekrar deneyin."
            }
            self.refresh()
        }
    }

    @objc private func undoTapped() {
        guard !busy, let url = files.popLast() else { return }
        try? FileManager.default.removeItem(at: url)
        status.text = "Son çekim silindi."
        refresh()
    }

    @objc private func cancelTapped() {
        guard !busy else { return }
        if files.isEmpty { close(cancelled: true); return }
        let alert = UIAlertController(title: "Çekimlerden vazgeçilsin mi?", message: "Bu serideki fotoğraflar silinecek.", preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: "Devam et", style: .cancel))
        alert.addAction(UIAlertAction(title: "Vazgeç", style: .destructive) { [weak self] _ in self?.close(cancelled: true) })
        present(alert, animated: true)
    }

    @objc private func finishTapped() {
        guard !busy, !files.isEmpty else { return }
        busy = true
        status.text = "Fotoğraflar optik okuyucuya aktarılıyor…"
        refresh()
        transfer(files) { [weak self] success in
            guard let self else { return }
            self.busy = false
            if success { self.close(cancelled: false) }
            else { self.status.text = "Aktarım tamamlanamadı. Fotoğraflar korundu; tekrar deneyin."; self.refresh() }
        }
    }

    private func stop() {
        let captureSession = session
        queue.async { if captureSession.isRunning { captureSession.stopRunning() } }
    }

    private func close(cancelled: Bool) {
        guard !closing else { return }
        closing = true
        stop()
        try? FileManager.default.removeItem(at: directory)
        if cancelled { onCancel() }
        dismiss(animated: true)
    }

    deinit { try? FileManager.default.removeItem(at: directory) }
}
