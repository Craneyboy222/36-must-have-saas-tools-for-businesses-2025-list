#!/bin/bash

# Deployment script for the enterprise application

set -e

# Pull latest changes from the repository
git pull origin main

# Build the application
./scripts/build.sh

# Restart services using systemd
sudo systemctl restart pm-backend
sudo systemctl restart pm-frontend

# Deployment complete
echo "Deployment complete!"
