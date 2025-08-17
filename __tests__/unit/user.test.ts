import { getUserById, createUser } from '../src/users';

describe('User Unit Tests', () => {
  it('should retrieve user by ID', async () => {
    const user = await getUserById(1);
    expect(user).toHaveProperty('UserID', 1);
  });

  it('should create a new user', async () => {
    const user = await createUser({ name: 'John Doe', email: 'john@example.com', password: 'password123' });
    expect(user).toHaveProperty('UserID');
  });
});