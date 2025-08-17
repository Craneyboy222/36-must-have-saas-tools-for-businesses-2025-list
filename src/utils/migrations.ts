import { query } from './database';

export const runMigration = async (migrationSql: string) => {
  try {
    await query(migrationSql);
    console.log('Migration executed successfully');
  } catch (err) {
    console.error('Migration failed', err);
    throw err;
  }
};

export const createMigrationTable = async () => {
  const createTableSql = `CREATE TABLE IF NOT EXISTS Migrations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    executed_at TIMESTAMPTZ DEFAULT NOW()
  );`;
  await query(createTableSql);
};
