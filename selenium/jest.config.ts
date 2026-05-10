import type { Config } from 'jest'

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.spec.ts'],
  setupFilesAfterFramework: ['./utils/setup.ts'],
  testTimeout: 60_000,
  verbose: true,
  reporters: [
    'default',
    ['jest-html-reporters', {
      publicPath: './reports',
      filename: 'selenium-report.html',
      openReport: false,
    }],
  ],
}

export default config
