import { exec } from 'child_process';
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console()
  ]
});

export const backupDatabase = (backupPath: string) => {
  const command = `pg_dump -U ${process.env.DB_USER} -h ${process.env.DB_HOST} -F c -b -v -f ${backupPath}`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      logger.error('Database backup failed', { error, stderr });
      throw error;
    }
    logger.info('Database backup completed successfully', { stdout });
  });
};
