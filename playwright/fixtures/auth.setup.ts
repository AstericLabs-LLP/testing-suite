import { test as setup, expect } from '@playwright/test'
import path from 'path'
import { testUsers } from '../../shared/fixtures/testData'

// Saved auth state paths — reused across all tests
export const STORAGE_STATE = path.join(__dirname, '../.auth/user.json')
export const ADMIN_STORAGE_STATE = path.join(__dirname, '../.auth/admin.json')

// Standard user login
setup('authenticate as standard user', async ({ page }) => {
  await page.goto('/login')
  await page.getByLabel('Email').fill(testUsers.standard.email)
  await page.getByLabel('Password').fill(testUsers.standard.password)
  await page.getByRole('button', { name: /sign in/i }).click()
  await expect(page).toHaveURL(/dashboard/)
  await page.context().storageState({ path: STORAGE_STATE })
})

// Admin user login
setup('authenticate as admin', async ({ page }) => {
  await page.goto('/login')
  await page.getByLabel('Email').fill(testUsers.admin.email)
  await page.getByLabel('Password').fill(testUsers.admin.password)
  await page.getByRole('button', { name: /sign in/i }).click()
  await expect(page).toHaveURL(/dashboard/)
  await page.context().storageState({ path: ADMIN_STORAGE_STATE })
})
