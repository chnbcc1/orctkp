#!/usr/bin/env bash
set -euo pipefail
umask 077
: "${APPLE_SIGNING_JSON:?Apple release secret not configured}"
: "${GITHUB_RUN_NUMBER:?GitHub run number required}"
: "${WATCH_PROFILES_JSON:?Watch provisioning profiles not configured}"
targets=(app widget watch watchwidget)
ROOT="$(pwd)"
work="$(mktemp -d)"
keychain="$work/signing.keychain-db"
cleanup() {
  security delete-keychain "$keychain" >/dev/null 2>&1 || true
  for target in "${targets[@]}"; do
    if [[ -f "$work/$target.uuid" ]]; then
      rm -f "$HOME/Library/MobileDevice/Provisioning Profiles/$(cat "$work/$target.uuid").mobileprovision"
      rm -f "$HOME/Library/Developer/Xcode/UserData/Provisioning Profiles/$(cat "$work/$target.uuid").mobileprovision"
    fi
  done
  rm -rf "$work"
}
trap cleanup EXIT
export MM_RELEASE_WORK="$work"
python3 - <<'PY'
import os, json, base64, re, pathlib
p=pathlib.Path(os.environ["MM_RELEASE_WORK"])
v=json.loads(os.environ["APPLE_SIGNING_JSON"])
for name in ("p12","appProfile","widgetProfile","apiKey"):
    filename={"p12":"certificate.p12","appProfile":"app.mobileprovision","widgetProfile":"widget.mobileprovision","apiKey":"api.p8"}[name]
    (p/filename).write_bytes(base64.b64decode(v[name], validate=True))
watch=json.loads(os.environ["WATCH_PROFILES_JSON"])
for name, filename in (("watchProfile","watch.mobileprovision"),("watchWidgetProfile","watchwidget.mobileprovision")):
    (p/filename).write_bytes(base64.b64decode(watch[name],validate=True))
assert re.fullmatch(r"[A-Z0-9]{10}",v["keyId"])
assert re.fullmatch(r"[0-9a-fA-F-]{36}",v["issuer"])
for k in ("password","keyId","issuer"):
    assert v[k] and "\n" not in v[k]
    (p/k).write_text(v[k])
PY
unset APPLE_SIGNING_JSON WATCH_PROFILES_JSON
p12pass="$(cat "$work/password")"
kcpass="$(openssl rand -hex 24)"
security create-keychain -p "$kcpass" "$keychain"
security set-keychain-settings -lut 21600 "$keychain"
security unlock-keychain -p "$kcpass" "$keychain"
security import "$work/certificate.p12" -P "$p12pass" -T /usr/bin/codesign -T /usr/bin/security -t cert -f pkcs12 -k "$keychain"
security set-key-partition-list -S apple-tool:,apple: -s -k "$kcpass" "$keychain" >/dev/null
security list-keychains -d user -s "$keychain" "$(security default-keychain -d user | sed 's/^[[:space:]]*"\(.*\)"$/\1/')"
unset p12pass kcpass
security find-identity -v -p codesigning "$keychain"
mkdir -p "$HOME/Library/MobileDevice/Provisioning Profiles"
mkdir -p "$HOME/Library/Developer/Xcode/UserData/Provisioning Profiles"
for target in "${targets[@]}"; do
  security cms -D -i "$work/$target.mobileprovision" > "$work/$target.plist"
  /usr/libexec/PlistBuddy -c 'Print :UUID' "$work/$target.plist" > "$work/$target.uuid"
  cp "$work/$target.mobileprovision" "$HOME/Library/MobileDevice/Provisioning Profiles/$(cat "$work/$target.uuid").mobileprovision"
  cp "$work/$target.mobileprovision" "$HOME/Library/Developer/Xcode/UserData/Provisioning Profiles/$(cat "$work/$target.uuid").mobileprovision"
done
python3 - <<'PY'
import os, pathlib, plistlib, datetime
p=pathlib.Path(os.environ["MM_RELEASE_WORK"])
profiles=[("app","tr.muallimate.pilot"),("widget","tr.muallimate.pilot.widget"),("watch","tr.muallimate.pilot.watchkitapp"),("watchwidget","tr.muallimate.pilot.watchkitapp.widget")]
certificates=None
for name,bundle in profiles:
    x=plistlib.loads((p/(name+".plist")).read_bytes())
    e=x["Entitlements"]
    assert e["application-identifier"]=="UQVW43DHUF."+bundle
    assert "group.tr.muallimate.pilot" in e["com.apple.security.application-groups"]
    assert e["com.apple.developer.team-identifier"]=="UQVW43DHUF"
    assert not e.get("get-task-allow",False)
    assert e.get("beta-reports-active",False)
    current=set(x["DeveloperCertificates"])
    certificates=current if certificates is None else certificates.intersection(current)
    assert certificates, "Profiles do not share a distribution certificate"
    assert x["ExpirationDate"] > datetime.datetime.utcnow()
    (p/(name+".profileName")).write_text(x["Name"])
print("All four profiles match the bundle IDs, team, distribution certificate and shared group.")
PY
export APP_PROFILE="$(cat "$work/app.profileName")"
export WIDGET_PROFILE="$(cat "$work/widget.profileName")"
export WATCH_PROFILE="$(cat "$work/watch.profileName")"
export WATCH_WIDGET_PROFILE="$(cat "$work/watchwidget.profileName")"
cd "$ROOT/ios-widget"
mkdir -p App/Assets.xcassets/AppIcon.appiconset
# Render an opaque PNG for App Store validation, preserving the existing icon.
cat > "$work/icon.swift" <<'SWIFT'
import Foundation
import CoreGraphics
import ImageIO
let input = URL(fileURLWithPath: CommandLine.arguments[1])
let output = URL(fileURLWithPath: CommandLine.arguments[2])
guard let source = CGImageSourceCreateWithURL(input as CFURL, nil),
      let image = CGImageSourceCreateImageAtIndex(source, 0, nil) else { fatalError("Icon source could not be read") }
let space = CGColorSpaceCreateDeviceRGB()
guard let bitmap = CGContext(data: nil, width: 1024, height: 1024, bitsPerComponent: 8, bytesPerRow: 4096, space: space, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue) else { fatalError("Icon RGB context could not be created") }
let area = CGRect(x: 0, y: 0, width: 1024, height: 1024)
bitmap.setFillColor(red: 1, green: 1, blue: 1, alpha: 1)
bitmap.fill(area)
bitmap.interpolationQuality = .high
bitmap.draw(image, in: area)
guard let result = bitmap.makeImage(),
      let destination = CGImageDestinationCreateWithURL(output as CFURL, "public.png" as CFString, 1, nil) else { fatalError("Icon PNG could not be created") }
CGImageDestinationAddImage(destination, result, nil)
guard CGImageDestinationFinalize(destination) else { fatalError("Icon PNG could not be saved") }
SWIFT
xcrun swift "$work/icon.swift" ../icons/icon-512.png App/Assets.xcassets/AppIcon.appiconset/Icon.png
sips -g hasAlpha App/Assets.xcassets/AppIcon.appiconset/Icon.png | grep -q "hasAlpha: no"
cat > App/Assets.xcassets/AppIcon.appiconset/Contents.json <<'JSON'
{"images":[{"filename":"Icon.png","idiom":"universal","platform":"ios","size":"1024x1024"}],"info":{"author":"xcode","version":1}}
JSON
mkdir -p WatchApp/Assets.xcassets/AppIcon.appiconset
cp App/Assets.xcassets/AppIcon.appiconset/Icon.png WatchApp/Assets.xcassets/AppIcon.appiconset/Icon.png
cat > WatchApp/Assets.xcassets/AppIcon.appiconset/Contents.json <<'JSON'
{"images":[{"filename":"Icon.png","idiom":"universal","platform":"watchos","size":"1024x1024"}],"info":{"author":"xcode","version":1}}
JSON
node Tests/native-bridge.cjs
xcrun swiftc Shared/Schedule.swift Shared/ProgramText.swift Tests/main.swift -o "$work/schedule-tests"
"$work/schedule-tests"
xcrun swiftc Shared/Schedule.swift Shared/ProgramText.swift Shared/WatchScheduleTransport.swift Shared/WatchAppearance.swift WatchTests/main.swift -o "$work/watch-tests"
"$work/watch-tests"
ruby -ryaml - <<'RUBY'
spec=YAML.load_file("project.yml")
spec["settings"]["base"]["CURRENT_PROJECT_VERSION"]=(1000+ENV.fetch("GITHUB_RUN_NUMBER").to_i).to_s
spec["targets"]["MualliMateWatch"]["settings"]["base"]["ASSETCATALOG_COMPILER_APPICON_NAME"]="AppIcon"
{"MualliMatePilot"=>"APP_PROFILE","MualliMateWidget"=>"WIDGET_PROFILE","MualliMateWatch"=>"WATCH_PROFILE","MualliMateWatchWidget"=>"WATCH_WIDGET_PROFILE"}.each do |target,key|
    b=spec.fetch("targets").fetch(target).fetch("settings").fetch("base")
    b.merge!({"DEVELOPMENT_TEAM"=>"UQVW43DHUF","CODE_SIGN_STYLE"=>"Manual",
              "CODE_SIGN_IDENTITY"=>"Apple Distribution","PROVISIONING_PROFILE_SPECIFIER"=>ENV.fetch(key)})
end
File.write("project.release.yml",YAML.dump(spec))
RUBY
xcodegen generate --spec project.release.yml
xcodebuild -project MualliMatePilot.xcodeproj -scheme MualliMatePilot -configuration Release \
  -destination 'generic/platform=iOS' -archivePath "$work/MualliMate.xcarchive" \
  -derivedDataPath "$work/device" archive
python3 - <<'PY'
import os, plistlib, pathlib
p=pathlib.Path(os.environ["MM_RELEASE_WORK"])
opts={"method":"app-store-connect","signingStyle":"manual","teamID":"UQVW43DHUF",
"signingCertificate":"Apple Distribution","manageAppVersionAndBuildNumber":False,
"provisioningProfiles":{"tr.muallimate.pilot":os.environ["APP_PROFILE"],
"tr.muallimate.pilot.widget":os.environ["WIDGET_PROFILE"],
"tr.muallimate.pilot.watchkitapp":os.environ["WATCH_PROFILE"],
"tr.muallimate.pilot.watchkitapp.widget":os.environ["WATCH_WIDGET_PROFILE"]}}
(p/"ExportOptions.plist").write_bytes(plistlib.dumps(opts))
PY
xcodebuild -exportArchive -archivePath "$work/MualliMate.xcarchive" -exportOptionsPlist "$work/ExportOptions.plist" -exportPath "$work/export"
ipa="$(find "$work/export" -maxdepth 1 -name '*.ipa' -print -quit)"
test -n "$ipa" && unzip -tq "$ipa"
mkdir -p "$work/check"
unzip -q "$ipa" -d "$work/check"
app="$work/check/Payload/MualliMatePilot.app"
widget="$app/PlugIns/MualliMateWidget.appex"
watch="$app/Watch/MualliMateWatch.app"
watchwidget="$watch/PlugIns/MualliMateWatchWidget.appex"
test -f "$app/MualliMatePilot" && test -f "$widget/MualliMateWidget" && test -f "$watch/MualliMateWatch" && test -f "$watchwidget/MualliMateWatchWidget"
codesign --verify --deep --strict "$app"
bundles=("$app" "$widget" "$watch" "$watchwidget")
ids=(tr.muallimate.pilot tr.muallimate.pilot.widget tr.muallimate.pilot.watchkitapp tr.muallimate.pilot.watchkitapp.widget)
for i in "${!bundles[@]}"; do
  bundle="${bundles[$i]}"
  test "$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$bundle/Info.plist")" = "${ids[$i]}"
  codesign --verify --strict "$bundle"
  codesign -d --entitlements :- "$bundle" 2>/dev/null > "$work/entitlements.plist"
  test "$(/usr/libexec/PlistBuddy -c 'Print :com.apple.security.application-groups:0' "$work/entitlements.plist")" = "group.tr.muallimate.pilot"
  test "$(/usr/libexec/PlistBuddy -c 'Print :application-identifier' "$work/entitlements.plist")" = "UQVW43DHUF.${ids[$i]}"
  test -f "$bundle/embedded.mobileprovision"
  security cms -D -i "$bundle/embedded.mobileprovision" > "$work/check-profile.plist"
  test "$(/usr/libexec/PlistBuddy -c 'Print :UUID' "$work/check-profile.plist")" = "$(cat "$work/${targets[$i]}.uuid")"
done
echo "Signed iOS app, iOS widget, Watch app and Watch widget verified. Uploading only to App Store Connect for TestFlight."
mkdir -p "$work/api-keys"
keyid="$(cat "$work/keyId")"
issuer="$(cat "$work/issuer")"
cp "$work/api.p8" "$work/api-keys/AuthKey_$keyid.p8"
export API_PRIVATE_KEYS_DIR="$work/api-keys"
xcrun altool --upload-app --type ios --file "$ipa" --apiKey "$keyid" --apiIssuer "$issuer"
echo "Upload accepted by Apple. Processing and TestFlight activation occur in App Store Connect."
