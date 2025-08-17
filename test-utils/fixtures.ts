import { Pool } from 'pg';

export const seedDatabase = async (pool: Pool) => {
  await pool.query(`
    INSERT INTO Users (Name, Email, PasswordHash) VALUES
    ('Alice', 'alice@example.com', 'hash1'),
    ('Bob', 'bob@example.com', 'hash2');

    INSERT INTO Projects (ProjectName, Description, StartDate, EndDate, OwnerID) VALUES
    ('Project A', 'Description A', '2023-01-01', '2023-12-31', 1),
    ('Project B', 'Description B', '2023-01-01', '2023-12-31', 2);

    INSERT INTO Tasks (TaskName, Description, Status, Priority, ProjectID, AssigneeID) VALUES
    ('Task 1', 'Description 1', 'Open', 'High', 1, 1),
    ('Task 2', 'Description 2', 'Closed', 'Medium', 2, 2);
  `);
};