#!/bin/bash

# Database backup script
# Usage: ./scripts/backup-db.sh

set -e

BACKUP_DIR="./backups"
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="$BACKUP_DIR/aylf_community_$DATE.sql.gz"

# Create backup directory if it doesn't exist
mkdir -p $BACKUP_DIR

echo "📦 Creating database backup..."

# Check if DATABASE_URL is set
if [ -z "$DATABASE_URL" ]; then
    echo "❌ Error: DATABASE_URL environment variable not set"
    exit 1
fi

# Create backup
pg_dump $DATABASE_URL | gzip > $BACKUP_FILE

if [ $? -eq 0 ]; then
    echo "✅ Backup created: $BACKUP_FILE"
    
    # Keep only last 30 days of backups
    echo "🧹 Cleaning old backups (keeping last 30 days)..."
    find $BACKUP_DIR -name "aylf_community_*.sql.gz" -mtime +30 -delete
    
    echo "✅ Backup complete!"
else
    echo "❌ Backup failed"
    exit 1
fi

