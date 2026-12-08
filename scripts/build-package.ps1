$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$Manifest = Get-Content (Join-Path $Root "manifest.json") -Raw -Encoding UTF8 | ConvertFrom-Json
$Version = $Manifest.version
$ReleaseDir = Join-Path $Root "release"
$ZipPath = Join-Path $ReleaseDir "jianfill-pro-v$Version-edge.zip"
$Stage = Join-Path $env:TEMP ("jianfill-pro-stage-" + [guid]::NewGuid().ToString("N"))

New-Item -ItemType Directory -Force -Path $Stage | Out-Null
New-Item -ItemType Directory -Force -Path $ReleaseDir | Out-Null

try {
    $CoreFiles = @(
        "manifest.json",
        "background.js",
        "content.js",
        "manager.css",
        "manager.js",
        "options.html",
        "popup.html",
        "popup.js",
        "styles.css",
        "sidepanel.html",
        "sidepanel.css",
        "sidepanel.js",
        "ota-rules.json",
        "LICENSE"
    )
    foreach ($f in $CoreFiles) {
        $src = Join-Path $Root $f
        if (-not (Test-Path $src)) { throw "Missing required file: $f" }
        Copy-Item -Path $src -Destination (Join-Path $Stage $f)
    }

    Copy-Item -Path (Join-Path $Root "icons") -Destination (Join-Path $Stage "icons") -Recurse
    Copy-Item -Path (Join-Path $Root "vendor") -Destination (Join-Path $Stage "vendor") -Recurse

    $ScriptsOut = Join-Path $Stage "scripts"
    New-Item -ItemType Directory -Force -Path $ScriptsOut | Out-Null
    foreach ($sf in @("readme-demo.js", "md-resume-parse.js")) {
        $src = Join-Path $Root "scripts\$sf"
        if (Test-Path $src) {
            Copy-Item -Path $src -Destination (Join-Path $ScriptsOut $sf)
        }
    }

    if (Test-Path $ZipPath) { Remove-Item -Force $ZipPath }
    Add-Type -AssemblyName System.IO.Compression
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $archive = [System.IO.Compression.ZipFile]::Open($ZipPath, [System.IO.Compression.ZipArchiveMode]::Create)
    try {
        $stagePrefix = (Resolve-Path $Stage).Path.TrimEnd('\') + '\'
        Get-ChildItem -Path $Stage -Recurse -File | ForEach-Object {
            $rel = $_.FullName.Substring($stagePrefix.Length).Replace('\', '/').TrimStart('/')
            [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
                $archive, $_.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal
            ) | Out-Null
        }
    } finally {
        $archive.Dispose()
    }

    $SizeMB = [math]::Round((Get-Item $ZipPath).Length / 1MB, 2)
    Write-Output "PACKAGE_OK: $ZipPath ($SizeMB MB)"
} finally {
    if (Test-Path $Stage) { Remove-Item -Recurse -Force $Stage }
}
