import request from 'supertest';
import app from '../src/app';

describe('Authentication Integration Tests', () => {
  it('should login with valid credentials and return a token', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: 'test@example.com', password: 'password123' });
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
  });
});