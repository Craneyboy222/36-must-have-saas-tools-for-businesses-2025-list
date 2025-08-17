import { query } from './database';

export const seedUsers = async () => {
  const seedSql = `INSERT INTO Users (Name, Email, PasswordHash) VALUES
    ('John Doe', 'john@example.com', 'hashedpassword1'),
    ('Jane Smith', 'jane@example.com', 'hashedpassword2');`;
  try {
    await query(seedSql);
    console.log('Users seeded successfully');
  } catch (err) {
    console.error('Seeding users failed', err);
    throw err;
  }
};

export const seedProjects = async () => {
  const seedSql = `INSERT INTO Projects (ProjectName, Description, StartDate, EndDate, OwnerID) VALUES
    ('Project A', 'Description A', '2023-01-01', '2023-12-31', 1),
    ('Project B', 'Description B', '2023-02-01', '2023-10-31', 2);`;
  try {
    await query(seedSql);
    console.log('Projects seeded successfully');
  } catch (err) {
    console.error('Seeding projects failed', err);
    throw err;
  }
};
