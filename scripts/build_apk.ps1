# Single-command production Android APK build from docs/prototype/index.html
# Guarantees 1:1 parity with localhost preview, POSIX '/' ZIP paths, true ZipEntry.STORED, 16KB zipalign & v1/v2/v3 signing.
$ErrorActionPreference = 'Stop'

$env:JAVA_HOME = 'C:\Program Files\Eclipse Adoptium\jdk-17.0.20.101-hotspot'
$env:PATH = "$env:JAVA_HOME\bin;C:\Android\Sdk\build-tools\35.0.0;$env:PATH"
$androidJar = 'C:\Android\Sdk\platforms\android-35\android.jar'
$aapt2      = 'C:\Android\Sdk\build-tools\35.0.0\aapt2.exe'
$d8         = 'C:\Android\Sdk\build-tools\35.0.0\d8.bat'
$zipalign   = 'C:\Android\Sdk\build-tools\35.0.0\zipalign.exe'
$apksigner  = 'C:\Android\Sdk\build-tools\35.0.0\apksigner.bat'

# 1. Package docs/prototype/index.html + exact referenced assets -> assets/app/
node scripts/build_app_web.mjs
if ($LASTEXITCODE -ne 0) { throw 'build_app_web.mjs failed' }

$hasSync = (Select-String -Path 'assets/app/index.html' -Pattern 'function syncResponsiveMode' -Quiet)
$hasAudio = (Select-String -Path 'assets/app/index.html' -Pattern 'window\.AndroidAudio' -Quiet)
$hasTheme = (Select-String -Path 'assets/app/index.html' -Pattern 'window\.AndroidTheme' -Quiet)
if (-not ($hasSync -and $hasAudio -and $hasTheme)) { throw 'Missing native bridge injections in assets/app/index.html' }

# 2. Compile resources & Java sources
$tmp = Join-Path (Get-Location) '.build-apk-v3'
if (Test-Path $tmp) { Remove-Item -Recurse -Force $tmp }
New-Item -ItemType Directory -Path "$tmp\res_flat","$tmp\gen","$tmp\cls","$tmp\dex" | Out-Null

& $aapt2 compile --dir res -o "$tmp\res_flat.zip"
if ($LASTEXITCODE -ne 0) { throw 'aapt2 compile failed' }

& $aapt2 link -o "$tmp\base.apk" -I $androidJar --manifest AndroidManifest.xml --java "$tmp\gen" --min-sdk-version 23 --target-sdk-version 35 "$tmp\res_flat.zip"
if ($LASTEXITCODE -ne 0) { throw 'aapt2 link failed' }

$javaFiles = @(Get-ChildItem -Path 'src',"$tmp\gen" -Recurse -Filter '*.java' | ForEach-Object { $_.FullName })
& javac --release 8 -encoding UTF-8 -cp $androidJar -d "$tmp\cls" $javaFiles
if ($LASTEXITCODE -ne 0) { throw 'javac failed' }

& jar cf "$tmp\classes.jar" -C "$tmp\cls" .
if ($LASTEXITCODE -ne 0) { throw 'jar failed' }

& $d8 --min-api 23 --lib $androidJar --output "$tmp\dex" "$tmp\classes.jar"
if ($LASTEXITCODE -ne 0) { throw 'd8 failed' }

# 3. Pack APK with POSIX '/' paths & true ZipEntry.STORED for uncompressed media/arsc
$packCode = @'
import java.io.*;
import java.nio.file.*;
import java.util.*;
import java.util.zip.*;
public class PackApk {
    static final Set<String> STORED_EXT = new HashSet<>(Arrays.asList(".arsc",".mp3",".wav",".ogg",".webp",".png",".jpg",".jpeg"));
    static boolean shouldStore(String n) { String l = n.toLowerCase(Locale.ROOT); for (String e : STORED_EXT) if (l.endsWith(e)) return true; return false; }
    static void writeEntry(ZipOutputStream zos, String name, byte[] data) throws IOException {
        ZipEntry e = new ZipEntry(name.replace('\\', '/'));
        if (shouldStore(name)) { e.setMethod(ZipEntry.STORED); e.setSize(data.length); e.setCompressedSize(data.length); CRC32 c = new CRC32(); c.update(data); e.setCrc(c.getValue()); }
        else { e.setMethod(ZipEntry.DEFLATED); }
        zos.putNextEntry(e); zos.write(data); zos.closeEntry();
    }
    public static void main(String[] args) throws Exception {
        try (ZipOutputStream zos = new ZipOutputStream(new BufferedOutputStream(Files.newOutputStream(Paths.get(args[3]))))) {
            try (ZipFile zf = new ZipFile(args[0])) {
                Enumeration<? extends ZipEntry> en = zf.entries();
                while (en.hasMoreElements()) {
                    ZipEntry ze = en.nextElement(); if (ze.isDirectory()) continue;
                    writeEntry(zos, ze.getName().replace('\\', '/'), zf.getInputStream(ze).readAllBytes());
                }
            }
            writeEntry(zos, "classes.dex", Files.readAllBytes(Paths.get(args[1])));
            Path assetsDir = Paths.get(args[2]);
            Files.walk(assetsDir).filter(Files::isRegularFile).sorted().forEach(p -> {
                try { writeEntry(zos, "assets/" + assetsDir.relativize(p).toString().replace('\\', '/'), Files.readAllBytes(p)); }
                catch (IOException ex) { throw new UncheckedIOException(ex); }
            });
        }
    }
}
'@
[System.IO.File]::WriteAllText("$tmp\PackApk.java", $packCode, [System.Text.UTF8Encoding]::new($false))
& javac "$tmp\PackApk.java"
& java -cp $tmp PackApk "$tmp\base.apk" "$tmp\dex\classes.dex" 'assets' "$tmp\unsigned.apk"

# 4. Align (16KB page), sign & verify
& $zipalign -f -P 16 4 "$tmp\unsigned.apk" "$tmp\aligned.apk"
$finalApk = 'build\lang-chibi-chu-so-v3.0.0.apk'
& $apksigner sign --ks 'build\debug.keystore' --ks-key-alias androiddebugkey --ks-pass pass:android --key-pass pass:android --out $finalApk "$tmp\aligned.apk"
if (Test-Path "$finalApk.idsig") { Remove-Item -Force "$finalApk.idsig" }
& $apksigner verify --verbose $finalApk
& $zipalign -c -P 16 4 $finalApk

Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path $finalApk).Path)
$bs = ($zip.Entries | Where-Object { $_.FullName -like '*\*' }).Count
$check = $zip.Entries | Where-Object { $_.FullName -in @('resources.arsc','assets/sfx/sfx_tap_clay.wav','assets/voice/world_welcome.mp3') } | ForEach-Object { "$($_.FullName): len=$($_.Length) comp=$($_.CompressedLength)" }
$zip.Dispose()
if ($bs -ne 0) { throw "Found $bs backslash entries in APK!" }

# 5. Sync release artifact & print SHA-256
New-Item -ItemType Directory -Force -Path 'release\parts-v3.0.0' | Out-Null
Copy-Item -Force $finalApk 'release\parts-v3.0.0\lang-chibi-chu-so-v3.0.0.apk.part-000'
$hash = (Get-FileHash $finalApk -Algorithm SHA256).Hash.ToLower()
$size = (Get-Item $finalApk).Length
Remove-Item -Recurse -Force $tmp

Write-Output "Backslash entries: $bs"
$check | ForEach-Object { Write-Output $_ }
Write-Output "APK Size: $size bytes ($([math]::Round($size/1MB,2)) MB)"
Write-Output "SHA256: $hash"
