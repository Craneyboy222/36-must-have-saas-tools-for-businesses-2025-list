import request from 'supertest';
import app from '../src/app';

describe('User Integration Tests', () => {
  it('should retrieve user details', async () => {
    const response = await request(app).get('/api/users/1');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('UserID', 1);
  });
});