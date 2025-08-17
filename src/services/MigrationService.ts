import { query } from '../lib/migrations';

class MigrationService {
  public async runMigrations() {
    try {
      await query('CREATE TABLE IF NOT EXISTS migrations (id SERIAL PRIMARY KEY, name VARCHAR(255) NOT NULL, run_on TIMESTAMP NOT NULL DEFAULT NOW());');
      // Add other migration queries here
    } catch (err) {
      throw new Error(`Migration error: ${err.message}`);
    }
  }
}

export default new MigrationService();