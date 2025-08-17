#!/bin/bash

# Database migration script

set -e

# Apply database schema
PGPASSWORD=securepassword psql -U pm_user -d pm_database -h localhost -f ./db/schema.sql

# Migration complete
echo "Database migration complete!"
