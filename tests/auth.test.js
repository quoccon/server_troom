const request = require('supertest');
const app = require('../src/app');
const User = require('../src/models/User');
const connectDB = require('../src/config/database');

beforeAll(async () => {
  await connectDB();
});

afterAll(async () => {
  await User.deleteMany();
});

describe('Auth', () => {
  it('should register a user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Test User',
        email: 'test@example.com',
        password: '123456',
      });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
  });

  it('should login a user', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test@example.com',
        password: '123456',
      });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
  });
});