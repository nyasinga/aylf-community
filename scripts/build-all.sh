#!/bin/bash

# Build script for all services
# Usage: ./scripts/build-all.sh

set -e

echo "🏗️  Building AYLF Community..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build shared packages first
echo "📦 Building shared packages..."
npm run build --workspace=packages/shared
npm run build --workspace=packages/ui
npm run build --workspace=packages/database

# Build services
echo "🔧 Building backend services..."
npm run build --workspace=services/auth-service
npm run build --workspace=services/community-service

# Build web app
echo "🌐 Building web application..."
npm run build --workspace=apps/web

echo "✅ Build complete!"

