#!/bin/bash

# Health check script
# Checks if all services are running and healthy

echo "🏥 Checking AYLF Community services health..."

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

check_service() {
    local name=$1
    local url=$2
    
    if curl -f -s $url > /dev/null 2>&1; then
        echo -e "${GREEN}✅ $name is healthy${NC}"
        return 0
    else
        echo -e "${RED}❌ $name is not responding${NC}"
        return 1
    fi
}

# Check services
AUTH_OK=false
COMMUNITY_OK=false
WEB_OK=false

if check_service "Auth Service" "http://localhost:4001/health"; then
    AUTH_OK=true
fi

if check_service "Community Service" "http://localhost:4002/spaces"; then
    COMMUNITY_OK=true
fi

if check_service "Web App" "http://localhost:3000"; then
    WEB_OK=true
fi

echo ""
if [ "$AUTH_OK" = true ] && [ "$COMMUNITY_OK" = true ] && [ "$WEB_OK" = true ]; then
    echo -e "${GREEN}✅ All services are healthy!${NC}"
    exit 0
else
    echo -e "${RED}❌ Some services are not healthy${NC}"
    exit 1
fi

