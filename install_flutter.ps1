# Flutter Manual Installation Script
# This script downloads, extracts, and configures Flutter SDK

Write-Host "Starting Flutter SDK installation..." -ForegroundColor Green

# Step 1: Create directory
Write-Host "`n[1/5] Creating C:\src directory..." -ForegroundColor Cyan
if (-not (Test-Path "C:\src")) {
    New-Item -ItemType Directory -Path "C:\src" -Force | Out-Null
    Write-Host "✓ Directory created" -ForegroundColor Green
} else {
    Write-Host "✓ Directory already exists" -ForegroundColor Green
}

# Step 2: Download Flutter SDK
$url = "https://storage.googleapis.com/flutter_infra_release/releases/stable/windows/flutter_windows_3.24.5-stable.zip"
$zipPath = "C:\src\flutter.zip"

Write-Host "`n[2/5] Downloading Flutter SDK (~1GB, this may take several minutes)..." -ForegroundColor Cyan
try {
    # Use .NET WebClient for more reliable large file downloads
    $webClient = New-Object System.Net.WebClient
    $webClient.DownloadFile($url, $zipPath)
    Write-Host "✓ Download completed" -ForegroundColor Green
} catch {
    Write-Host "✗ Download failed: $_" -ForegroundColor Red
    exit 1
}

# Step 3: Extract Flutter SDK
Write-Host "`n[3/5] Extracting Flutter SDK to C:\src..." -ForegroundColor Cyan
try {
    # Remove existing flutter directory if it exists
    if (Test-Path "C:\src\flutter") {
        Write-Host "Removing existing Flutter installation..." -ForegroundColor Yellow
        Remove-Item -Path "C:\src\flutter" -Recurse -Force
    }
    
    Expand-Archive -Path $zipPath -DestinationPath "C:\src" -Force
    Write-Host "✓ Extraction completed" -ForegroundColor Green
} catch {
    Write-Host "✗ Extraction failed: $_" -ForegroundColor Red
    exit 1
}

# Step 4: Update PATH environment variable
Write-Host "`n[4/5] Updating PATH environment variable..." -ForegroundColor Cyan
try {
    $flutterBin = "C:\src\flutter\bin"
    $currentPath = [Environment]::GetEnvironmentVariable("Path", "User")
    
    # Check if Flutter is already in PATH
    if ($currentPath -notlike "*$flutterBin*") {
        $newPath = "$currentPath;$flutterBin"
        [Environment]::SetEnvironmentVariable("Path", $newPath, "User")
        Write-Host "✓ PATH updated successfully" -ForegroundColor Green
        Write-Host "Note: You may need to restart your terminal for PATH changes to take effect" -ForegroundColor Yellow
    } else {
        Write-Host "✓ Flutter bin already in PATH" -ForegroundColor Green
    }
} catch {
    Write-Host "✗ PATH update failed: $_" -ForegroundColor Red
    exit 1
}

# Step 5: Clean up
Write-Host "`n[5/5] Cleaning up..." -ForegroundColor Cyan
try {
    Remove-Item -Path $zipPath -Force
    Write-Host "✓ Zip file deleted" -ForegroundColor Green
} catch {
    Write-Host "⚠ Could not delete zip file: $_" -ForegroundColor Yellow
}

Write-Host "`n════════════════════════════════════════" -ForegroundColor Green
Write-Host "Flutter SDK installation completed!" -ForegroundColor Green
Write-Host "════════════════════════════════════════" -ForegroundColor Green
Write-Host "`nNext steps:" -ForegroundColor Cyan
Write-Host "1. Close and reopen your terminal/PowerShell window" -ForegroundColor White
Write-Host "2. Run: flutter --version" -ForegroundColor White
Write-Host "3. Run: flutter doctor" -ForegroundColor White
