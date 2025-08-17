import { query } from './database';

export const runMigration = async (migrationName: string, migrationQuery: string) => {
  try {
    const result = await query('SELECT * FROM migrations WHERE name = $1', [migrationName]);
    if (result.rowCount === 0) {
      await query(migrationQuery);
      await query('INSERT INTO migrations (name) VALUES ($1)', [migrationName]);
      console.log(`Migration ${migrationName} applied.`);
    } else {
      console.log(`Migration ${migrationName} already applied.`);
    }
  } catch (err) {
    throw new Error(`Migration utility error: ${err.message}`);
  }
};