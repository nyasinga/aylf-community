#!/bin/bash

# Deployment script
# Usage: ./scripts/deploy.sh [environment]

set -e

ENVIRONMENT=${1:-production}

echo "🚀 Deploying AYLF Community to $ENVIRONMENT..."

# Check if .env file exists
if [ ! -f .env.$ENVIRONMENT ]; then
    echo "❌ Error: .env.$ENVIRONMENT file not found"
    exit 1
fi

# Load environment variables
export $(cat .env.$ENVIRONMENT | xargs)

# Build all services
echo "🏗️  Building applications..."
./scripts/build-all.sh

# Run database migrations
echo "🗄️  Running database migrations..."
cd packages/database
npm run db:migrate
cd ../..

# Deploy based on environment
if [ "$ENVIRONMENT" = "production" ]; then
    echo "📦 Deploying to production..."
    
    # Docker deployment
    if command -v docker-compose &> /dev/null; then
        docker-compose -f docker-compose.prod.yml up -d --build
    else
        echo "⚠️  Docker Compose not found, using PM2..."
        pm2 start ecosystem.config.js
        pm2 save
    fi
else
    echo "🧪 Deploying to staging..."
    # Add staging deployment steps
fi

echo "✅ Deployment complete!"
echo "🌐 Web app: http://localhost:3000"
echo "🔐 Auth service: http://localhost:4001"
echo "💬 Community service: http://localhost:4002"

