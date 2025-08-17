#!/bin/bash

# Setup script for the enterprise application

set -e

# Update package list and install dependencies
sudo apt-get update
sudo apt-get install -y nodejs npm postgresql postgresql-contrib

# Install global npm packages
npm install -g yarn

# Setup the PostgreSQL database
sudo -u postgres psql -c "CREATE USER pm_user WITH PASSWORD 'securepassword';"
sudo -u postgres psql -c "CREATE DATABASE pm_database OWNER pm_user;"

# Run database migrations and seeding
./scripts/migrate.sh
./scripts/seed.sh

# Install backend and frontend dependencies
(cd backend && yarn install)
(cd frontend && yarn install)

# Generate OAuth 2.0 keys
openssl genrsa -out private.key 2048
openssl rsa -in private.key -pubout -outform PEM -out public.key

# Setup complete
echo "Setup complete!"
