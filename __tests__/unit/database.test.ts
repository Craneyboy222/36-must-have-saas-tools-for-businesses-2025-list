import { Pool } from 'pg';
import { createUser, getUser, updateUser, deleteUser } from '../src/database';

const pool = new Pool();

beforeAll(() => {
  return pool.query('CREATE TEMPORARY TABLE Users (UserID SERIAL PRIMARY KEY, Name VARCHAR(100), Email VARCHAR(100), PasswordHash VARCHAR(256));');
});

afterAll(() => {
  return pool.end();
});

describe('Database Unit Tests', () => {
  test('createUser should insert a user into the database', async () => {
    const user = { name: 'John Doe', email: 'john@example.com', passwordHash: 'hashedpassword' };
    const userId = await createUser(pool, user);
    expect(userId).toBeGreaterThan(0);
  });

  test('getUser should return a user by ID', async () => {
    const user = await getUser(pool, 1);
    expect(user).toMatchObject({ name: 'John Doe', email: 'john@example.com' });
  });

  test('updateUser should modify user data', async () => {
    const updatedUser = { userId: 1, name: 'Jane Doe', email: 'jane@example.com' };
    await updateUser(pool, updatedUser);
    const user = await getUser(pool, 1);
    expect(user).toMatchObject({ name: 'Jane Doe', email: 'jane@example.com' });
  });

  test('deleteUser should remove a user from the database', async () => {
    await deleteUser(pool, 1);
    const user = await getUser(pool, 1);
    expect(user).toBeNull();
  });
});