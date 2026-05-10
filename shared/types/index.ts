// Shared types across all test suites

export interface TestUser {
  email: string
  password: string
  name?: string
  role?: 'admin' | 'user'
}

export interface ApiResponse<T = unknown> {
  success: boolean
  message: string
  data: T
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export interface TestConfig {
  baseUrl: string
  apiBaseUrl: string
  timeout: number
  retries: number
}
