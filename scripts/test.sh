#!/bin/bash

# Test script for the enterprise application

set -e

# Run backend tests
(cd backend && yarn test)

# Run frontend tests
(cd frontend && yarn test)

# All tests passed
echo "All tests passed!"
