#!/bin/bash

# Database seeding script

set -e

# Seed database with initial data
PGPASSWORD=securepassword psql -U pm_user -d pm_database -h localhost << EOF
INSERT INTO Users (UserID, Name, Email, PasswordHash) VALUES (1, 'Admin User', 'admin@example.com', 'hashedpassword');
INSERT INTO Projects (ProjectID, ProjectName, Description, StartDate, EndDate, OwnerID) VALUES (1, 'Initial Project', 'This is the first project.', '2023-01-01', '2023-12-31', 1);
EOF

# Seeding complete
echo "Database seeding complete!"
