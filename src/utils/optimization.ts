import { Pool } from 'pg';

export const pool = new Pool({
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export const optimizeQueries = () => {
  // Add indexes
  pool.query('CREATE INDEX IF NOT EXISTS idx_users_email ON Users(Email);');
  pool.query('CREATE INDEX IF NOT EXISTS idx_tasks_status ON Tasks(Status);');
  pool.query('CREATE INDEX IF NOT EXISTS idx_time_entries_date ON TimeEntries(Date);');
  // Optimize queries here
};