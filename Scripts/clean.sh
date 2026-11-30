
#!/bin/bash

# Old Backup Cleanup Script

BACKUP_DIR="/var/backups/devops"
RETENTION_DAYS=14

echo "Starting old backup cleanup..."

if [ -d "$BACKUP_DIR" ]; then

    find "$BACKUP_DIR" \
        -type f \
        -name "app_logs_*.log.gz" \
        -mtime +"$RETENTION_DAYS" \
        -print -delete

    echo "Old backup cleanup completed."

else
    echo "Backup directory does not exist."
    exit 1
fi
