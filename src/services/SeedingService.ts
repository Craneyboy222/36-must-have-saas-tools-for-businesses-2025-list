import DatabaseService from './DatabaseService';

class SeedingService {
  public async seed() {
    try {
      await DatabaseService.query('INSERT INTO Users (Name, Email, PasswordHash) VALUES ($1, $2, $3)', ['Admin', 'admin@example.com', 'hashed_password']);
      // Add other seeding queries here
    } catch (err) {
      throw new Error(`Seeding error: ${err.message}`);
    }
  }
}

export default new SeedingService();