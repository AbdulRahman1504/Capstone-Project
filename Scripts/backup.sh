
#!/bin/bash

# Application Log Backup Script

DATE=$(date +"%Y-%m-%d_%H-%M-%S")
BACKUP_DIR="/var/backups/devops"
CONTAINER_NAME="your-container-name"
LOG_FILE="$BACKUP_DIR/app_logs_$DATE.log"

echo "Starting application log backup..."

# Create backup directory
sudo mkdir -p "$BACKUP_DIR"

# Capture Docker container logs
if sudo docker inspect "$CONTAINER_NAME" >/dev/null 2>&1; then
    sudo docker logs "$CONTAINER_NAME" > /tmp/app_logs_$DATE.log 2>&1

    # Compress log file
    gzip /tmp/app_logs_$DATE.log

    # Move compressed file to backup directory
    sudo mv /tmp/app_logs_$DATE.log.gz "$BACKUP_DIR/"

    echo "Backup completed successfully: $BACKUP_DIR/app_logs_$DATE.log.gz"
else
    echo "ERROR: Docker container $CONTAINER_NAME not found."
    exit 1
fi

echo "Backup process finished."
