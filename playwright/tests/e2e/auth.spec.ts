import { test, expect } from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'
import { DashboardPage } from '../../pages/DashboardPage'
import { testUsers, invalidCredentials } from '../../../../shared/fixtures/testData'

test.describe('Authentication — POM style', () => {
  let loginPage: LoginPage
  let dashboardPage: DashboardPage

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page)
    dashboardPage = new DashboardPage(page)
    await loginPage.navigate()
  })

  test.describe('Login', () => {
    test('should login with valid credentials', async () => {
      await loginPage.login(testUsers.standard.email, testUsers.standard.password)
      await loginPage.expectRedirectToDashboard()
      await dashboardPage.expectToBeOnDashboard()
    })

    test('should show error for wrong password', async () => {
      await loginPage.login(
        invalidCredentials.wrongPassword.email,
        invalidCredentials.wrongPassword.password,
      )
      await loginPage.expectError('Invalid email or password')
      await loginPage.expectToBeOnLoginPage()
    })

    test('should show error for non-existent email', async () => {
      await loginPage.login(
        invalidCredentials.wrongEmail.email,
        invalidCredentials.wrongEmail.password,
      )
      await loginPage.expectError('Invalid email or password')
    })

    test('should require email field', async () => {
      await loginPage.fillPassword(testUsers.standard.password)
      await loginPage.submit()
      // HTML5 validation prevents form submission
      await loginPage.expectToBeOnLoginPage()
    })

    test('should require password field', async () => {
      await loginPage.fillEmail(testUsers.standard.email)
      await loginPage.submit()
      await loginPage.expectToBeOnLoginPage()
    })

    test('should navigate to register page', async ({ page }) => {
      await loginPage.registerLink.click()
      await expect(page).toHaveURL(/register/)
    })

    test('should navigate to forgot password', async ({ page }) => {
      await loginPage.forgotPasswordLink.click()
      await expect(page).toHaveURL(/forgot-password/)
    })
  })

  test.describe('Logout', () => {
    test('should logout successfully', async () => {
      await loginPage.login(testUsers.standard.email, testUsers.standard.password)
      await dashboardPage.expectToBeOnDashboard()
      await dashboardPage.signOut()
      await loginPage.expectToBeOnLoginPage()
    })

    test('should redirect to login when accessing dashboard after logout', async ({ page }) => {
      await loginPage.login(testUsers.standard.email, testUsers.standard.password)
      await dashboardPage.signOut()
      await page.goto('/dashboard')
      await expect(page).toHaveURL(/login/)
    })
  })

  test.describe('Protected routes', () => {
    test('should redirect unauthenticated user to login', async ({ page }) => {
      await page.goto('/dashboard')
      await expect(page).toHaveURL(/login/)
    })

    test('should preserve intended URL after login', async ({ page }) => {
      await page.goto('/dashboard/profile')
      await expect(page).toHaveURL(/login/)
      await loginPage.login(testUsers.standard.email, testUsers.standard.password)
      await expect(page).toHaveURL(/profile/)
    })
  })
})
