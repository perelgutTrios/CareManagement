# PowerShell script to start MongoDB server for CareManagement
# Ensure MongoDB is installed and C:\data\db exists

$mongoExe = "C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe"
$dbPath = "C:\data\db"

if (!(Test-Path $dbPath)) {
    New-Item -ItemType Directory -Path $dbPath | Out-Null
}

if (!(Test-Path $mongoExe)) {
    Write-Host "MongoDB executable not found at $mongoExe. Please update the path or install MongoDB."
    exit 1
}

Start-Process -FilePath $mongoExe -ArgumentList "--dbpath $dbPath" -NoNewWindow
Write-Host "MongoDB server started on localhost:27017 (dbpath: $dbPath)"
