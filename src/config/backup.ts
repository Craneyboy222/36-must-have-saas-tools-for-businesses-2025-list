/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: daily, weekly, monthly
  time: '02:00', // Time of day to perform backups
  location: 's3://enterprise-app-backups',
  retentionPeriod: 30, // Number of days to retain backups
  encryption: true // Enable encryption for backups
};

export const BACKUP_ERROR_MESSAGES = {
  generalError: 'An error occurred during the backup process.',
  invalidLocation: 'The specified backup location is invalid.',
  encryptionError: 'Failed to encrypt the backup data.'
};