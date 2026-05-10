import { By } from 'selenium-webdriver'
import { BasePage } from './BasePage'

export class LoginPage extends BasePage {
  readonly path = '/login'

  // Locators
  private emailInput = By.css('input[type="email"]')
  private passwordInput = By.css('input[type="password"]')
  private submitButton = By.css('button[type="submit"]')
  private errorAlert = By.css('[role="alert"]')
  private registerLink = By.partialLinkText('Create one')
  private forgotPasswordLink = By.partialLinkText('Forgot')

  async fillEmail(email: string): Promise<this> {
    await this.type(this.emailInput, email)
    return this
  }

  async fillPassword(password: string): Promise<this> {
    await this.type(this.passwordInput, password)
    return this
  }

  async submit(): Promise<this> {
    await this.click(this.submitButton)
    return this
  }

  async login(email: string, password: string): Promise<void> {
    await this.navigate()
    await this.fillEmail(email)
    await this.fillPassword(password)
    await this.submit()
  }

  async getErrorText(): Promise<string> {
    return this.getText(this.errorAlert)
  }

  async isErrorVisible(): Promise<boolean> {
    return this.isVisible(this.errorAlert)
  }

  async clickRegisterLink(): Promise<void> {
    await this.click(this.registerLink)
  }
}
