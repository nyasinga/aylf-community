#!/bin/bash

# Initial setup script
# Run this after cloning the repository

set -e

echo "🚀 Setting up AYLF Community..."

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 20 ]; then
    echo "❌ Error: Node.js 20+ is required. Current version: $(node -v)"
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Copy environment files
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "⚠️  Please update .env file with your configuration"
fi

# Check Docker
if command -v docker &> /dev/null; then
    echo "🐳 Docker is installed"
    
    # Check if Docker is running
    if docker info > /dev/null 2>&1; then
        echo "✅ Docker is running"
        echo "📦 Starting infrastructure services..."
        docker-compose up -d
        
        # Wait for services to be ready
        echo "⏳ Waiting for services to start..."
        sleep 5
    else
        echo "⚠️  Docker is installed but not running. Please start Docker Desktop."
    fi
else
    echo "⚠️  Docker is not installed. Please install Docker to run local services."
fi

# Generate Prisma Client
echo "🗄️  Generating Prisma Client..."
cd packages/database
npm install
npm run db:generate
cd ../..

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update .env file with your configuration"
echo "2. Run database migrations: cd packages/database && npm run db:migrate"
echo "3. Start development: npm run dev"
echo ""

