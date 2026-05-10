import { test, expect } from '@playwright/test'
import { testUsers, invalidCredentials } from '../../../../shared/fixtures/testData'

const API_URL = process.env.API_BASE_URL ?? 'http://localhost:5000/api/v1'

test.describe('Auth API', () => {
  let accessToken: string
  let refreshToken: string

  test('POST /auth/register — creates a new user', async ({ request }) => {
    const uniqueEmail = `test_${Date.now()}@example.com`

    const response = await request.post(`${API_URL}/auth/register`, {
      data: { name: 'Test User', email: uniqueEmail, password: 'TestPass123!' },
    })

    expect(response.status()).toBe(201)
    const body = await response.json()
    expect(body.success).toBe(true)
    expect(body.data.user.email).toBe(uniqueEmail)
    expect(body.data.tokens.accessToken).toBeTruthy()
    expect(body.data.tokens.refreshToken).toBeTruthy()
    // Password must never be in response
    expect(body.data.user.passwordHash).toBeUndefined()
    expect(body.data.user.password).toBeUndefined()
  })

  test('POST /auth/login — returns tokens for valid credentials', async ({ request }) => {
    const response = await request.post(`${API_URL}/auth/login`, {
      data: { email: testUsers.standard.email, password: testUsers.standard.password },
    })

    expect(response.status()).toBe(200)
    const body = await response.json()
    expect(body.success).toBe(true)
    expect(body.data.tokens.accessToken).toBeTruthy()
    expect(body.data.tokens.refreshToken).toBeTruthy()

    // Save tokens for subsequent tests
    accessToken = body.data.tokens.accessToken
    refreshToken = body.data.tokens.refreshToken
  })

  test('POST /auth/login — rejects wrong password', async ({ request }) => {
    const response = await request.post(`${API_URL}/auth/login`, {
      data: invalidCredentials.wrongPassword,
    })
    expect(response.status()).toBe(401)
    const body = await response.json()
    expect(body.success).toBe(false)
  })

  test('POST /auth/login — rejects unknown email', async ({ request }) => {
    const response = await request.post(`${API_URL}/auth/login`, {
      data: invalidCredentials.wrongEmail,
    })
    expect(response.status()).toBe(401)
  })

  test('POST /auth/login — validates required fields', async ({ request }) => {
    const response = await request.post(`${API_URL}/auth/login`, {
      data: { email: '', password: '' },
    })
    expect(response.status()).toBe(422)
    const body = await response.json()
    expect(body.errors).toBeDefined()
  })

  test('GET /auth/me — returns current user with valid token', async ({ request }) => {
    // Login first to get token
    const loginRes = await request.post(`${API_URL}/auth/login`, {
      data: { email: testUsers.standard.email, password: testUsers.standard.password },
    })
    const { data } = await loginRes.json()
    const token = data.tokens.accessToken

    const response = await request.get(`${API_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })

    expect(response.status()).toBe(200)
    const body = await response.json()
    expect(body.data.email).toBe(testUsers.standard.email)
  })

  test('GET /auth/me — rejects missing token', async ({ request }) => {
    const response = await request.get(`${API_URL}/auth/me`)
    expect(response.status()).toBe(401)
  })

  test('GET /auth/me — rejects invalid token', async ({ request }) => {
    const response = await request.get(`${API_URL}/auth/me`, {
      headers: { Authorization: 'Bearer invalid.token.here' },
    })
    expect(response.status()).toBe(401)
  })

  test('POST /auth/refresh — issues new access token', async ({ request }) => {
    const loginRes = await request.post(`${API_URL}/auth/login`, {
      data: { email: testUsers.standard.email, password: testUsers.standard.password },
    })
    const { data } = await loginRes.json()

    const response = await request.post(`${API_URL}/auth/refresh`, {
      data: { refreshToken: data.tokens.refreshToken },
    })

    expect(response.status()).toBe(200)
    const body = await response.json()
    expect(body.data.accessToken).toBeTruthy()
    expect(body.data.accessToken).not.toBe(data.tokens.accessToken)
  })

  test('GET /users — requires admin role', async ({ request }) => {
    const loginRes = await request.post(`${API_URL}/auth/login`, {
      data: { email: testUsers.standard.email, password: testUsers.standard.password },
    })
    const { data } = await loginRes.json()

    const response = await request.get(`${API_URL}/users`, {
      headers: { Authorization: `Bearer ${data.tokens.accessToken}` },
    })
    expect(response.status()).toBe(403)
  })
})
