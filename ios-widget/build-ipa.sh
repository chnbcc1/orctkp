#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
mkdir -p App/Assets.xcassets/AppIcon.appiconset dist
sips -z 1024 1024 ../icons/icon-512.png --out App/Assets.xcassets/AppIcon.appiconset/Icon.png >/dev/null
cat > App/Assets.xcassets/AppIcon.appiconset/Contents.json <<'JSON'
{"images":[{"filename":"Icon.png","idiom":"universal","platform":"ios","size":"1024x1024"}],"info":{"author":"xcode","version":1}}
JSON

xcrun swiftc Shared/Schedule.swift Shared/ProgramText.swift Tests/main.swift -o "$work/schedule-tests"
"$work/schedule-tests"
xcodegen generate
xcodebuild -project MualliMatePilot.xcodeproj -scheme MualliMatePilot -configuration Release \
  -destination 'generic/platform=iOS' -derivedDataPath "$work/device" \
  CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO build

app="$work/device/Build/Products/Release-iphoneos/MualliMatePilot.app"
widget="$app/PlugIns/MualliMateWidget.appex"
test -f "$app/MualliMatePilot"
test -f "$widget/MualliMateWidget"
watch="$app/Watch/MualliMateWatch.app"
watchwidget="$watch/PlugIns/MualliMateWatchWidget.appex"
test -f "$watch/MualliMateWatch"
test -f "$watchwidget/MualliMateWatchWidget"
test "$(/usr/libexec/PlistBuddy -c 'Print :NSExtension:NSExtensionPointIdentifier' "$widget/Info.plist")" = 'com.apple.widgetkit-extension'
for bundle in "$app" "$widget" "$watch" "$watchwidget"; do
  test "$(/usr/libexec/PlistBuddy -c 'Print :CFBundleDevelopmentRegion' "$bundle/Info.plist")" = 'tr'
done
app_id="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$app/Info.plist")"
widget_id="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$widget/Info.plist")"
[[ "$widget_id" == "$app_id".* ]]
xcrun lipo "$app/MualliMatePilot" -verify_arch arm64
xcrun lipo "$widget/MualliMateWidget" -verify_arch arm64

mkdir -p "$work/Payload"
ditto "$app" "$work/Payload/MualliMatePilot.app"
package() {
  local output="$PWD/dist/$1"
  rm -f "$output"
  ditto -c -k --keepParent "$work/Payload" "$output"
  unzip -tq "$output"
}

package "MualliMate-Pilot-personal-unsigned.ipa"

# This ad-hoc signature only records requested entitlements for the re-signer.
# It is not a device provisioning signature. All four targets still need matching profiles.
staged="$work/Payload/MualliMatePilot.app"
for bundle in "$staged/Watch/MualliMateWatch.app/PlugIns/MualliMateWatchWidget.appex" "$staged/Watch/MualliMateWatch.app" "$staged/PlugIns/MualliMateWidget.appex" "$staged"; do
  codesign --force --sign - --entitlements "$PWD/AppGroups.entitlements" "$bundle"
  codesign -d --entitlements :- "$bundle" 2>/dev/null > "$work/entitlements.plist"
  test "$(/usr/libexec/PlistBuddy -c 'Print :com.apple.security.application-groups:0' "$work/entitlements.plist")" = 'group.tr.muallimate.pilot'
done
codesign --verify --deep --strict "$staged"
package "MualliMate-Pilot-app-groups-resign.ipa"
