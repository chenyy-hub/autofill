param(
    [Parameter(Mandatory = $false)]
    [string]$ExtensionId = ""
)

$ErrorActionPreference = "Stop"
$HostName = "cn.local.jianfill.mail"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$InstallRoot = Join-Path $env:LOCALAPPDATA "Jianfill\MailHost"
$SourceTarget = Join-Path $InstallRoot "src"

function Find-JianfillExtensionId {
    $candidates = @(
        "$env:LOCALAPPDATA\Microsoft\Edge\User Data",
        "$env:LOCALAPPDATA\Google\Chrome\User Data"
    )
    foreach ($base in $candidates) {
        if (-not (Test-Path $base)) { continue }
        $prefFiles = Get-ChildItem -Path $base -Recurse -Depth 2 -File -ErrorAction SilentlyContinue |
            Where-Object { $_.Name -in @("Secure Preferences", "Preferences") }
        foreach ($pf in $prefFiles) {
            try {
                $raw = Get-Content $pf.FullName -Raw -Encoding UTF8
                if ($raw -notmatch "resume-autofill|jianfill|简填") { continue }
                $pyCheck = @'
import json, sys
p = sys.argv[1]
with open(p, "r", encoding="utf-8") as f:
    d = json.load(f)
for eid, info in d.get("extensions", {}).get("settings", {}).items():
    path = str(info.get("path", "")).lower()
    name = str(info.get("manifest", {}).get("name", ""))
    if "简填" in name or "jianfill" in path or "resume-autofill" in path:
        print(eid)
        break
'@
                $found = $pyCheck | py -3 - $pf.FullName 2>$null
                if ($found -and $found.Trim() -match '^[a-p]{32}$') {
                    return $found.Trim()
                }
            } catch {}
        }
    }
    return ""
}

if (-not $ExtensionId) {
    $ExtensionId = Find-JianfillExtensionId
}
if (-not ($ExtensionId -match '^[a-p]{32}$')) {
    throw "未能自动识别扩展 ID。请打开 edge://extensions/ 复制「简填 Pro」的 32 位扩展 ID，运行：.\install-windows.ps1 -ExtensionId <你的ID>"
}

Write-Host "目标扩展 ID：$ExtensionId"

New-Item -ItemType Directory -Force -Path $InstallRoot | Out-Null
if (Test-Path $SourceTarget) {
    Remove-Item -Recurse -Force $SourceTarget
}
Copy-Item -Recurse -Force (Join-Path $Root "src") $SourceTarget
Copy-Item -Force (Join-Path $Root "pyproject.toml") $InstallRoot
if (Test-Path (Join-Path $Root "uv.lock")) {
    Copy-Item -Force (Join-Path $Root "uv.lock") $InstallRoot
}

$EnvSource = Join-Path $Root ".env"
if (Test-Path $EnvSource) {
    Copy-Item -Force $EnvSource (Join-Path $InstallRoot ".env")
}

Push-Location $InstallRoot
try {
    if (Get-Command uv -ErrorAction SilentlyContinue) {
        Write-Host "使用 uv 安装依赖环境..."
        & uv sync --frozen
        if ($LASTEXITCODE -ne 0) { throw "uv sync 执行失败" }
    } elseif (Get-Command py -ErrorAction SilentlyContinue) {
        Write-Host "未检测到 uv，自动使用 Python venv + pip 安装依赖..."
        if (-not (Test-Path ".venv\Scripts\python.exe")) {
            & py -3 -m venv .venv
        }
        & .\.venv\Scripts\python.exe -m pip install -i https://pypi.tuna.tsinghua.edu.cn/simple --trusted-host pypi.tuna.tsinghua.edu.cn .
        if ($LASTEXITCODE -ne 0) {
            & .\.venv\Scripts\python.exe -m pip install .
        }
        if ($LASTEXITCODE -ne 0) { throw "pip install 执行失败" }
    } elseif (Get-Command python -ErrorAction SilentlyContinue) {
        Write-Host "未检测到 uv，自动使用 python venv + pip 安装依赖..."
        if (-not (Test-Path ".venv\Scripts\python.exe")) {
            & python -m venv .venv
        }
        & .\.venv\Scripts\python.exe -m pip install -i https://pypi.tuna.tsinghua.edu.cn/simple --trusted-host pypi.tuna.tsinghua.edu.cn .
        if ($LASTEXITCODE -ne 0) {
            & .\.venv\Scripts\python.exe -m pip install .
        }
        if ($LASTEXITCODE -ne 0) { throw "pip install 执行失败" }
    } else {
        throw "未找到 uv 或 Python 3.11+。请先安装 Python 3 或 uv。"
    }
}
finally {
    Pop-Location
}

$HostExecutable = Join-Path $InstallRoot ".venv\Scripts\jianfill-mail-host.exe"
if (-not (Test-Path $HostExecutable)) {
    throw "未生成 Native Host 启动器：$HostExecutable"
}

$ManifestPath = Join-Path $InstallRoot "$HostName.json"
$Manifest = [ordered]@{
    name = $HostName
    description = "简填 Pro 邮件待办本地桥接"
    path = $HostExecutable
    type = "stdio"
    allowed_origins = @("chrome-extension://$ExtensionId/")
}
$ManifestJson = $Manifest | ConvertTo-Json -Depth 4
$Utf8WithoutBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($ManifestPath, $ManifestJson, $Utf8WithoutBom)

$RegistryTargets = @(
    "HKCU:\Software\Google\Chrome\NativeMessagingHosts\$HostName",
    "HKCU:\Software\Microsoft\Edge\NativeMessagingHosts\$HostName"
)
foreach ($RegistryPath in $RegistryTargets) {
    New-Item -Force -Path $RegistryPath | Out-Null
    Set-Item -Path $RegistryPath -Value $ManifestPath
}

Write-Host "Native Host Windows 安装完成！"
Write-Host "运行目录：$InstallRoot"
Write-Host "已注册扩展 ID：$ExtensionId"
Write-Host "请在扩展内点「重载」，再前往「管理台 → 邮件待办」点「测试连接」。"
