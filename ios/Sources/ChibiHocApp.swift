import SwiftUI
import WebKit
import AVFoundation

@main
struct ChibiHocApp: App {
    init() {
        let session = AVAudioSession.sharedInstance()
        try? session.setCategory(.playback, mode: .default, options: [.mixWithOthers])
        try? session.setActive(true)
    }

    var body: some Scene {
        WindowGroup {
            ChibiWebView()
                .ignoresSafeArea(.container, edges: .bottom)
                .background(Color(red: 0.996, green: 0.984, blue: 0.961).ignoresSafeArea())
        }
    }
}

final class ChibiAudioCoordinator: NSObject, WKScriptMessageHandler, AVAudioPlayerDelegate, WKNavigationDelegate {
    weak var webView: WKWebView?
    private var voicePlayer: AVAudioPlayer?
    private var activeToken: Int = 0
    private var sfxPlayers: [AVAudioPlayer] = []

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.name == "iosAudio",
              let body = message.body as? [String: Any],
              let cmd = body["cmd"] as? String else { return }

        switch cmd {
        case "playVoice":
            let rel = (body["rel"] as? String) ?? ""
            let token = (body["token"] as? Int) ?? 0
            playVoice(rel: rel, token: token)
        case "playSfx":
            let name = (body["name"] as? String) ?? ""
            let vol = (body["vol"] as? Double) ?? 0.75
            playSfx(name: name, vol: Float(vol))
        case "stopVoice":
            stopVoice()
        default:
            break
        }
    }

    private func assetURL(subpath: String) -> URL? {
        guard let root = Bundle.main.resourceURL else { return nil }
        let url = root.appendingPathComponent("assets").appendingPathComponent(subpath)
        return FileManager.default.fileExists(atPath: url.path) ? url : nil
    }

    private func notifyVoiceDone(_ token: Int) {
        guard token > 0 else { return }
        DispatchQueue.main.async { [weak self] in
            self?.webView?.evaluateJavaScript("window.__onVoiceDone && window.__onVoiceDone(\(token));", completionHandler: nil)
        }
    }

    private func stopVoice() {
        voicePlayer?.stop()
        voicePlayer = nil
        activeToken = 0
    }

    private func playVoice(rel: String, token: Int) {
        stopVoice()
        activeToken = token
        guard let url = assetURL(subpath: "voice/\(rel)") else {
            notifyVoiceDone(token)
            return
        }
        do {
            let player = try AVAudioPlayer(contentsOf: url)
            player.delegate = self
            player.prepareToPlay()
            voicePlayer = player
            if !player.play() {
                notifyVoiceDone(token)
            }
        } catch {
            notifyVoiceDone(token)
        }
    }

    private func playSfx(name: String, vol: Float) {
        guard let url = assetURL(subpath: "sfx/\(name)") else { return }
        do {
            let player = try AVAudioPlayer(contentsOf: url)
            player.volume = max(0.0, min(1.0, vol))
            player.prepareToPlay()
            player.play()
            sfxPlayers.removeAll { !$0.isPlaying }
            sfxPlayers.append(player)
        } catch {}
    }

    func audioPlayerDidFinishPlaying(_ player: AVAudioPlayer, successfully flag: Bool) {
        if player === voicePlayer {
            let doneToken = activeToken
            voicePlayer = nil
            activeToken = 0
            notifyVoiceDone(doneToken)
        }
    }

    func audioPlayerDecodeErrorDidOccur(_ player: AVAudioPlayer, error: Error?) {
        if player === voicePlayer {
            let doneToken = activeToken
            voicePlayer = nil
            activeToken = 0
            notifyVoiceDone(doneToken)
        }
    }
}

struct ChibiWebView: UIViewRepresentable {
    func makeCoordinator() -> ChibiAudioCoordinator {
        ChibiAudioCoordinator()
    }

    func makeUIView(context: Context) -> WKWebView {
        let contentController = WKUserContentController()
        contentController.add(context.coordinator, name: "iosAudio")

        let bridgeScript = """
        window.AndroidAudio = {
          playVoice: function(rel, token) {
            window.webkit.messageHandlers.iosAudio.postMessage({ cmd: 'playVoice', rel: String(rel || ''), token: Number(token || 0) });
          },
          playSfx: function(name, vol) {
            window.webkit.messageHandlers.iosAudio.postMessage({ cmd: 'playSfx', name: String(name || ''), vol: Number(vol == null ? 0.75 : vol) });
          },
          stopVoice: function() {
            window.webkit.messageHandlers.iosAudio.postMessage({ cmd: 'stopVoice' });
          }
        };
        """
        contentController.addUserScript(WKUserScript(source: bridgeScript, injectionTime: .atDocumentStart, forMainFrameOnly: true))

        let config = WKWebViewConfiguration()
        config.userContentController = contentController
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.preferences.setValue(true, forKey: "allowFileAccessFromFileURLs")

        let webView = WKWebView(frame: .zero, configuration: config)
        webView.navigationDelegate = context.coordinator
        webView.scrollView.bounces = false
        webView.scrollView.isScrollEnabled = false
        webView.isOpaque = false
        webView.backgroundColor = UIColor(red: 0.996, green: 0.984, blue: 0.961, alpha: 1.0)
        context.coordinator.webView = webView

        if let rootURL = Bundle.main.resourceURL {
            let assetsURL = rootURL.appendingPathComponent("assets")
            let indexURL = assetsURL.appendingPathComponent("app/index.html")
            webView.loadFileURL(indexURL, allowingReadAccessTo: assetsURL)
        }
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}
}
