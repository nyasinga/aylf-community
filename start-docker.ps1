# Start Docker Desktop and wait for it to be ready
Write-Host "🐳 Starting Docker Desktop..." -ForegroundColor Cyan

# Check if Docker Desktop is already running
try {
    $null = docker ps 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Docker is already running!" -ForegroundColor Green
        exit 0
    }
} catch {
    Write-Host "⚠️  Docker Desktop is not running." -ForegroundColor Yellow
}

# Try to start Docker Desktop
$dockerPath = "$env:ProgramFiles\Docker\Docker\Docker Desktop.exe"
if (Test-Path $dockerPath) {
    Write-Host "Starting Docker Desktop..." -ForegroundColor Cyan
    Start-Process $dockerPath
    Write-Host "⏳ Waiting for Docker Desktop to start (this may take 30-60 seconds)..." -ForegroundColor Yellow
    
    $maxAttempts = 60
    $attempt = 0
    
    while ($attempt -lt $maxAttempts) {
        Start-Sleep -Seconds 2
        try {
            $null = docker ps 2>&1
            if ($LASTEXITCODE -eq 0) {
                Write-Host "✅ Docker Desktop is ready!" -ForegroundColor Green
                exit 0
            }
        } catch {
            # Continue waiting
        }
        $attempt++
        Write-Host "." -NoNewline -ForegroundColor Gray
    }
    
    Write-Host ""
    Write-Host "⚠️  Docker Desktop is taking longer than expected to start." -ForegroundColor Yellow
    Write-Host "Please check Docker Desktop manually and ensure it's fully started." -ForegroundColor Yellow
} else {
    Write-Host "❌ Docker Desktop not found at: $dockerPath" -ForegroundColor Red
    Write-Host "Please start Docker Desktop manually from the Start menu." -ForegroundColor Yellow
}

