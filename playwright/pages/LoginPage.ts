import { Page, Locator, expect } from '@playwright/test'
import { BasePage } from './BasePage'

export class LoginPage extends BasePage {
  readonly url = '/login'

  // Locators
  readonly emailInput: Locator
  readonly passwordInput: Locator
  readonly submitButton: Locator
  readonly forgotPasswordLink: Locator
  readonly registerLink: Locator
  readonly errorAlert: Locator
  readonly googleButton: Locator
  readonly githubButton: Locator

  constructor(page: Page) {
    super(page)
    this.emailInput = page.getByLabel('Email')
    this.passwordInput = page.getByLabel('Password')
    this.submitButton = page.getByRole('button', { name: /sign in/i })
    this.forgotPasswordLink = page.getByRole('link', { name: /forgot password/i })
    this.registerLink = page.getByRole('link', { name: /create one|register/i })
    this.errorAlert = page.getByRole('alert')
    this.googleButton = page.getByRole('button', { name: /google/i })
    this.githubButton = page.getByRole('button', { name: /github/i })
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email)
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password)
  }

  async submit(): Promise<void> {
    await this.submitButton.click()
  }

  async login(email: string, password: string): Promise<void> {
    await this.navigate()
    await this.fillEmail(email)
    await this.fillPassword(password)
    await this.submit()
  }

  async expectError(message: string): Promise<void> {
    await expect(this.errorAlert).toBeVisible()
    await expect(this.errorAlert).toContainText(message)
  }

  async expectRedirectToDashboard(): Promise<void> {
    await expect(this.page).toHaveURL(/dashboard/)
  }

  async expectToBeOnLoginPage(): Promise<void> {
    await expect(this.page).toHaveURL(/login/)
    await expect(this.submitButton).toBeVisible()
  }
}
