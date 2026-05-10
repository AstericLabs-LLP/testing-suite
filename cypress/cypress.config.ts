import { defineConfig } from 'cypress'
import dotenv from 'dotenv'
import path from 'path'

dotenv.config({ path: path.resolve(__dirname, '../.env') })

export default defineConfig({
  e2e: {
    baseUrl: process.env.BASE_URL ?? 'http://localhost:3000',
    specPattern: 'e2e/**/*.cy.ts',
    supportFile: 'support/e2e.ts',
    fixturesFolder: 'fixtures',
    screenshotsFolder: 'reports/screenshots',
    videosFolder: 'reports/videos',
    downloadsFolder: 'reports/downloads',

    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 10_000,
    pageLoadTimeout: 30_000,
    requestTimeout: 15_000,
    responseTimeout: 15_000,

    retries: { runMode: 2, openMode: 0 },

    reporter: 'spec',
    reporterOptions: {
      toConsole: true,
    },

    env: {
      apiBaseUrl: process.env.API_BASE_URL ?? 'http://localhost:5000/api/v1',
      testUserEmail: process.env.TEST_USER_EMAIL ?? 'testuser@example.com',
      testUserPassword: process.env.TEST_USER_PASSWORD ?? 'TestPass123!',
      adminEmail: process.env.TEST_ADMIN_EMAIL ?? 'admin@example.com',
      adminPassword: process.env.TEST_ADMIN_PASSWORD ?? 'AdminPass123!',
    },

    setupNodeEvents(on, config) {
      on('task', {
        log(message: string) {
          console.log(message)
          return null
        },
      })
      return config
    },
  },
})
