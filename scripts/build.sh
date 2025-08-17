#!/bin/bash

# Build script for the enterprise application

set -e

# Build the backend
(cd backend && yarn build)

# Build the frontend
(cd frontend && yarn build)

# Build complete
echo "Build complete!"
