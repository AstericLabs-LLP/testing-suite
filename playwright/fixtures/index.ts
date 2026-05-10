import { test as base, expect } from '@playwright/test'
import { STORAGE_STATE, ADMIN_STORAGE_STATE } from './auth.setup'
import { LoginPage } from '../pages/LoginPage'
import { DashboardPage } from '../pages/DashboardPage'

// Extend base test with page objects and auth state
export const test = base.extend<{
  loginPage: LoginPage
  dashboardPage: DashboardPage
  authenticatedPage: void
  adminPage: void
}>({
  // Page objects
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page))
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page))
  },

  // Inject saved auth state for standard user
  authenticatedPage: [
    async ({ browser }, use) => {
      const context = await browser.newContext({ storageState: STORAGE_STATE })
      await use(undefined)
      await context.close()
    },
    { scope: 'test' },
  ],

  // Inject saved auth state for admin
  adminPage: [
    async ({ browser }, use) => {
      const context = await browser.newContext({ storageState: ADMIN_STORAGE_STATE })
      await use(undefined)
      await context.close()
    },
    { scope: 'test' },
  ],
})

export { expect }
