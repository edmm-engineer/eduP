# Portfolio local server launcher
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host ""
Write-Host "========================================"
Write-Host " Eduardo Portfolio - Local Server"
Write-Host "========================================"
Write-Host ""

$pythonCandidates = @(
    "$env:LocalAppData\Programs\Python\Python314\python.exe",
    "$env:LocalAppData\Programs\Python\Python313\python.exe",
    "$env:LocalAppData\Programs\Python\Python312\python.exe"
)

$python = $pythonCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1

if (-not $python) {
    $py = Get-Command py -ErrorAction SilentlyContinue
    if ($py) { $python = "py" }
}

if (-not $python) {
    $pythonCmd = Get-Command python -ErrorAction SilentlyContinue
    if ($pythonCmd -and $pythonCmd.Source -notmatch "WindowsApps") {
        $python = $pythonCmd.Source
    }
}

if (-not $python) {
    Write-Host "ERROR: Python not found. Install from https://www.python.org/downloads/"
    Read-Host "Press Enter to close"
    exit 1
}

Write-Host "Using: $python"
Write-Host ""

foreach ($port in 5500, 5501, 8080, 8000) {
    Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue |
        ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }
}

if (Test-Path "server-url.txt") { Remove-Item "server-url.txt" -Force }

$serveDir = $PSScriptRoot
$argList = if ($python -eq "py") { @("-3", "serve.py", "--open") } else { @("serve.py", "--open") }

Start-Process cmd -ArgumentList "/k", "cd /d `"$serveDir`" && `"$python`" serve.py --open" -WindowStyle Normal

for ($i = 0; $i -lt 20; $i++) {
    Start-Sleep -Seconds 1
    if (Test-Path "server-url.txt") {
        $url = Get-Content "server-url.txt" -Raw
        Write-Host "Portfolio ready at: $url"
        Start-Process $url.Trim()
        Write-Host ""
        Write-Host "Keep the 'Portfolio Server' window open."
        Start-Sleep -Seconds 5
        exit 0
    }
}

Write-Host "ERROR: Server did not start. Check the Portfolio Server window."
Read-Host "Press Enter to close"
exit 1
