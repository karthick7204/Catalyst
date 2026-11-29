import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { createServer } from '../src/server.js';
import { FastifyInstance } from 'fastify';

describe('Auth Endpoints & JWT Authentication', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = createServer();
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('rejects invalid signup payload without email or password', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/api/auth/signup',
      payload: {
        email: 'invalid-email',
        password: '123'
      }
    });

    expect(response.statusCode).toBe(400);
    const body = JSON.parse(response.body);
    expect(body.error).toBe('Validation failed');
  });

  it('rejects invalid login payload', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/api/auth/login',
      payload: {
        email: 'not-an-email'
      }
    });

    expect(response.statusCode).toBe(400);
  });

  it('rejects unauthenticated request to /api/auth/me', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/auth/me'
    });

    expect(response.statusCode).toBe(401);
    const body = JSON.parse(response.body);
    expect(body.error).toBe('Unauthorized');
  });

  it('successfully verifies a valid signed JWT on /api/auth/me', async () => {
    const token = app.jwt.sign({
      id: 'test-user-123',
      email: 'test@catalyst.dev',
      name: 'Test Engineer',
      role: 'developer'
    });

    const response = await app.inject({
      method: 'GET',
      url: '/api/auth/me',
      headers: {
        authorization: `Bearer ${token}`
      }
    });

    expect(response.statusCode).toBe(200);
    const body = JSON.parse(response.body);
    expect(body.user.email).toBe('test@catalyst.dev');
    expect(body.user.name).toBe('Test Engineer');
  });

  it('rejects tampered or malformed JWT token', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/auth/me',
      headers: {
        authorization: 'Bearer invalid.tampered.token'
      }
    });

    expect(response.statusCode).toBe(401);
  });

  it('provides Google OAuth configuration endpoint', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/auth/google/config'
    });

    expect(response.statusCode).toBe(200);
    const body = JSON.parse(response.body);
    expect(body).toHaveProperty('enabled');
    expect(body).toHaveProperty('clientId');
  });

  it('issues ephemeral guest session on /api/auth/guest', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/api/auth/guest'
    });

    expect(response.statusCode).toBe(200);
    const body = JSON.parse(response.body);
    expect(body.success).toBe(true);
    expect(body.token).toBeDefined();
    expect(body.user.role).toBe('guest');
  });

  it('successfully authenticates and signs JWT for Google user', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/api/auth/google',
      payload: {
        email: 'test.google@catalyst.dev',
        name: 'Google Test User'
      }
    });

    expect(response.statusCode).toBe(200);
    const body = JSON.parse(response.body);
    expect(body.success).toBe(true);
    expect(body.token).toBeDefined();
    expect(body.user.email).toBe('test.google@catalyst.dev');
  });
});
