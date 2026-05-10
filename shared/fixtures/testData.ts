import type { TestUser } from '../types'

export const testUsers = {
  standard: {
    email: process.env.TEST_USER_EMAIL ?? 'testuser@example.com',
    password: process.env.TEST_USER_PASSWORD ?? 'TestPass123!',
    name: 'Test User',
    role: 'user' as const,
  },
  admin: {
    email: process.env.TEST_ADMIN_EMAIL ?? 'admin@example.com',
    password: process.env.TEST_ADMIN_PASSWORD ?? 'AdminPass123!',
    name: 'Admin User',
    role: 'admin' as const,
  },
} satisfies Record<string, TestUser>

export const testConfig = {
  baseUrl: process.env.BASE_URL ?? 'http://localhost:3000',
  apiBaseUrl: process.env.API_BASE_URL ?? 'http://localhost:5000/api/v1',
  timeout: 30_000,
  retries: 2,
}

export const invalidCredentials = {
  wrongPassword: { email: testUsers.standard.email, password: 'wrongpassword' },
  wrongEmail: { email: 'nonexistent@example.com', password: testUsers.standard.password },
  emptyEmail: { email: '', password: testUsers.standard.password },
  emptyPassword: { email: testUsers.standard.email, password: '' },
}
