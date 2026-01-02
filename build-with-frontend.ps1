# Build script for Ospy with embedded frontend
# This script builds the React frontend and then compiles the Go binary with the frontend embedded

Write-Host "🚀 Building Ospy with embedded frontend..." -ForegroundColor Cyan
Write-Host ""

# Step 1: Build React frontend
Write-Host "📦 Building React frontend..." -ForegroundColor Yellow
Set-Location frontend
if (-not (Test-Path "node_modules")) {
    Write-Host "   Installing npm dependencies..." -ForegroundColor Gray
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ npm install failed" -ForegroundColor Red
        exit 1
    }
}

Write-Host "   Running production build..." -ForegroundColor Gray
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ React build failed" -ForegroundColor Red
    Set-Location ..
    exit 1
}

# Step 2: Copy build to internal/web/frontend/build
Write-Host "✅ React build complete" -ForegroundColor Green
Write-Host ""
Write-Host "📁 Copying build to internal/web/..." -ForegroundColor Yellow
Set-Location ..

# Create directory if it doesn't exist
$targetDir = "internal\web\frontend\build"
if (Test-Path $targetDir) {
    Remove-Item -Recurse -Force $targetDir
}
New-Item -ItemType Directory -Path $targetDir -Force | Out-Null

# Copy build files
Copy-Item -Recurse -Force "frontend\build\*" $targetDir
Write-Host "✅ Frontend copied successfully" -ForegroundColor Green
Write-Host ""

# Step 3: Build Go binary
Write-Host "🔨 Building Go binary..." -ForegroundColor Yellow
$version = "2.0.0"
$buildTime = Get-Date -Format "yyyy-MM-dd_HH:mm:ss"
$gitCommit = git rev-parse --short HEAD 2>$null
if (-not $gitCommit) {
    $gitCommit = "unknown"
}

$ldflags = "-X main.Version=$version -X main.BuildTime=$buildTime -X main.GitCommit=$gitCommit"

go build -ldflags $ldflags -o ospy.exe cmd/ospy/main.go
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Go build failed" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Build complete!" -ForegroundColor Green
Write-Host ""
Write-Host "📊 Build Summary:" -ForegroundColor Cyan
Write-Host "   Version: $version" -ForegroundColor Gray
Write-Host "   Build time: $buildTime" -ForegroundColor Gray
Write-Host "   Git commit: $gitCommit" -ForegroundColor Gray
Write-Host "   Output: ospy.exe" -ForegroundColor Gray
Write-Host ""
Write-Host "🎉 You can now run: .\ospy.exe -config configs\config.yaml" -ForegroundColor Green
Write-Host "   The frontend will be available at http://localhost:8080" -ForegroundColor Gray
