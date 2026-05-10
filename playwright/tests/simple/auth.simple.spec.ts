/**
 * Simple spec style — no Page Object Model.
 * Great for quick tests or when the team prefers flat structure.
 */
import { test, expect } from '@playwright/test'
import { testUsers } from '../../../../shared/fixtures/testData'

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'

test.describe('Authentication — simple style', () => {

  test('login page renders correctly', async ({ page }) => {
    await page.goto('/login')
    await expect(page).toHaveTitle(/sign in|login|react starter/i)
    await expect(page.getByLabel('Email')).toBeVisible()
    await expect(page.getByLabel('Password')).toBeVisible()
    await expect(page.getByRole('button', { name: /sign in/i })).toBeVisible()
  })

  test('successful login redirects to dashboard', async ({ page }) => {
    await page.goto('/login')
    await page.getByLabel('Email').fill(testUsers.standard.email)
    await page.getByLabel('Password').fill(testUsers.standard.password)
    await page.getByRole('button', { name: /sign in/i }).click()
    await expect(page).toHaveURL(/dashboard/, { timeout: 10_000 })
  })

  test('failed login shows error message', async ({ page }) => {
    await page.goto('/login')
    await page.getByLabel('Email').fill('wrong@example.com')
    await page.getByLabel('Password').fill('wrongpassword')
    await page.getByRole('button', { name: /sign in/i }).click()
    await expect(page.getByRole('alert')).toBeVisible()
    await expect(page.getByRole('alert')).toContainText(/invalid/i)
  })

  test('dashboard is protected', async ({ page }) => {
    await page.goto('/dashboard')
    await expect(page).toHaveURL(/login/)
  })

  test('register page has all fields', async ({ page }) => {
    await page.goto('/register')
    await expect(page.getByLabel(/name/i)).toBeVisible()
    await expect(page.getByLabel(/email/i)).toBeVisible()
    await expect(page.getByLabel(/password/i)).toBeVisible()
    await expect(page.getByRole('button', { name: /create account/i })).toBeVisible()
  })

})
