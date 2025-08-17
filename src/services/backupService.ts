import { schedule } from 'node-cron';
import { exec } from 'child_process';
import { logger } from '../utils/logger';

// Backup service with automated scheduling
export class BackupService {
  constructor() {
    this.scheduleBackup();
  }

  scheduleBackup() {
    schedule('0 0 * * *', () => {
      this.performBackup();
    });
  }

  performBackup() {
    exec('pg_dump mydatabase > backup.sql', (error, stdout, stderr) => {
      if (error) {
        logger.error('Backup error:', error);
        return;
      }
      logger.info('Backup completed successfully');
    });
  }
}
