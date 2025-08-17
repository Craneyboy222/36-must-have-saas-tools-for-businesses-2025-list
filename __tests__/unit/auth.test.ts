import { login, logout } from '../src/auth';

describe('Authentication Unit Tests', () => {
  it('should login with valid credentials', async () => {
    const result = await login('test@example.com', 'password123');
    expect(result).toBeTruthy();
  });

  it('should not login with invalid credentials', async () => {
    const result = await login('test@example.com', 'wrongpassword');
    expect(result).toBeFalsy();
  });

  it('should logout successfully', async () => {
    const result = await logout();
    expect(result).toBeTruthy();
  });
});