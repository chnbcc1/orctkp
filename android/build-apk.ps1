param([switch]$CheckOnly,[switch]$NewInstall)
$ErrorActionPreference = 'Stop'
$projectRoot = $PSScriptRoot
Set-Location $projectRoot
$sdk = $env:ANDROID_HOME
if (-not $sdk) { $sdk = $env:ANDROID_SDK_ROOT }
if (-not $sdk -and $env:LOCALAPPDATA) { $sdk = Join-Path $env:LOCALAPPDATA 'Android\Sdk' }
if (-not $sdk -or -not (Test-Path (Join-Path $sdk 'platforms\android-35\android.jar'))) {
    throw 'Android SDK Platform 35 bulunamadi. Android Studio > SDK Manager ile kurun; ANDROID_HOME veya ANDROID_SDK_ROOT konumunu kontrol edin.'
}
$env:ANDROID_HOME = $sdk
if (-not $env:JAVA_HOME) {
    $studioJava = Join-Path ${env:ProgramFiles} 'Android\Android Studio\jbr'
    if (Test-Path (Join-Path $studioJava 'bin\java.exe')) { $env:JAVA_HOME = $studioJava }
}
if ($env:JAVA_HOME) { $env:Path = (Join-Path $env:JAVA_HOME 'bin') + ';' + $env:Path }
& java -version
if ($LASTEXITCODE -ne 0) { throw 'Java 17 veya ustu gerekli.' }
Write-Host "SDK hazir: $sdk"
if ($CheckOnly) { exit 0 }
$androidUser = if($env:ANDROID_USER_HOME){$env:ANDROID_USER_HOME}else{Join-Path $env:USERPROFILE '.android'}
$debugKey = Join-Path $androidUser 'debug.keystore'
if(!(Test-Path $debugKey) -and !$NewInstall){throw 'Eski Android imza anahtari bulunamadi. Mevcut kurulumun ustune yuklemek icin eski debug.keystore gereklidir. Yeni kurulum icin -NewInstall secenegi kullanilabilir.'}

$tools = Join-Path $projectRoot '.tools'
$gradle = Join-Path $tools 'gradle-8.11.1\bin\gradle.bat'
if (-not (Test-Path $gradle)) {
    New-Item -ItemType Directory -Force -Path $tools | Out-Null
    $zip = Join-Path $tools 'gradle-8.11.1-bin.zip'
    $expected = 'f397b287023acdba1e9f6fc5ea72d22dd63669d59ed4a289a29b1a76eee151c6'
    Write-Host 'Gradle 8.11.1 indiriliyor...'
    Invoke-WebRequest 'https://services.gradle.org/distributions/gradle-8.11.1-bin.zip' -OutFile $zip -UseBasicParsing
    if ((Get-FileHash $zip -Algorithm SHA256).Hash.ToLowerInvariant() -ne $expected) { throw 'Gradle dosyasi dogrulanamadi; derleme durduruldu.' }
    Expand-Archive -Path $zip -DestinationPath $tools -Force
}
& $gradle --no-daemon --console=plain :app:assembleDebug
if ($LASTEXITCODE -ne 0) { throw 'APK derlemesi basarisiz. Yukaridaki ilk hatayi inceleyin.' }
$apk = Join-Path $projectRoot 'app\build\outputs\apk\debug\app-debug.apk'
if (-not (Test-Path $apk)) { throw 'Derleme bitmesine ragmen APK bulunamadi.' }
$output = Join-Path $projectRoot 'APK'
New-Item -ItemType Directory -Force -Path $output | Out-Null
$target = Join-Path $output 'MualliMate-v7.8.366.apk'
Copy-Item $apk $target -Force
Get-FileHash $target -Algorithm SHA256 | Format-List
Write-Host "APK hazir: $target"
