import request from 'supertest';
import app from '../src/app';

let projectId;

beforeAll(async () => {
  const response = await request(app)
    .post('/api/projects')
    .send({ projectName: 'Integration Project', description: 'Test Integration' });
  projectId = response.body.projectId;
});

describe('Database Integration Tests', () => {
  test('GET /api/projects should return projects', async () => {
    const response = await request(app).get('/api/projects');
    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
  });

  test('GET /api/projects/:id should return project details', async () => {
    const response = await request(app).get(`/api/projects/${projectId}`);
    expect(response.status).toBe(200);
    expect(response.body.projectName).toBe('Integration Project');
  });

  test('PUT /api/projects/:id should update project details', async () => {
    const response = await request(app)
      .put(`/api/projects/${projectId}`)
      .send({ projectName: 'Updated Project' });
    expect(response.status).toBe(200);
    expect(response.body.projectName).toBe('Updated Project');
  });

  test('DELETE /api/projects/:id should delete the project', async () => {
    const response = await request(app).delete(`/api/projects/${projectId}`);
    expect(response.status).toBe(200);
    const projects = await request(app).get('/api/projects');
    expect(projects.body).toHaveLength(0);
  });
});