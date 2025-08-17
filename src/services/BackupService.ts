import { exec } from 'child_process';

class BackupService {
  public async createBackup() {
    const backupCommand = `pg_dump -U ${process.env.DB_USER} -h ${process.env.DB_HOST} -F c -b -v -f backup.sql ${process.env.DB_NAME}`;
    exec(backupCommand, (error, stdout, stderr) => {
      if (error) {
        console.error(`Backup error: ${error.message}`);
        return;
      }
      if (stderr) {
        console.error(`Backup stderr: ${stderr}`);
        return;
      }
      console.log(`Backup stdout: ${stdout}`);
    });
  }
}

export default new BackupService();