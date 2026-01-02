#!/bin/bash
# Build script for Ospy with embedded frontend
# This script builds the React frontend and then compiles the Go binary with the frontend embedded

set -e

echo "🚀 Building Ospy with embedded frontend..."
echo ""

# Step 1: Build React frontend
echo "📦 Building React frontend..."
cd frontend
if [ ! -d "node_modules" ]; then
    echo "   Installing npm dependencies..."
    npm install
fi

echo "   Running production build..."
npm run build

echo "✅ React build complete"
echo ""

# Step 2: Copy build to internal/web/frontend/build
echo "📁 Copying build to internal/web/..."
cd ..

# Create directory if it doesn't exist
TARGET_DIR="internal/web/frontend/build"
rm -rf "$TARGET_DIR"
mkdir -p "$TARGET_DIR"

# Copy build files
cp -r frontend/build/* "$TARGET_DIR/"
echo "✅ Frontend copied successfully"
echo ""

# Step 3: Build Go binary
echo "🔨 Building Go binary..."
VERSION="2.0.0"
BUILD_TIME=$(date +%Y-%m-%d_%H:%M:%S)
GIT_COMMIT=$(git rev-parse --short HEAD 2>/dev/null || echo "unknown")

LDFLAGS="-X main.Version=$VERSION -X main.BuildTime=$BUILD_TIME -X main.GitCommit=$GIT_COMMIT"

go build -ldflags "$LDFLAGS" -o ospy cmd/ospy/main.go

echo "✅ Build complete!"
echo ""
echo "📊 Build Summary:"
echo "   Version: $VERSION"
echo "   Build time: $BUILD_TIME"
echo "   Git commit: $GIT_COMMIT"
echo "   Output: ./ospy"
echo ""
echo "🎉 You can now run: ./ospy -config configs/config.yaml"
echo "   The frontend will be available at http://localhost:8080"
