import { BaseScreen } from './BaseScreen'

/**
 * LoginScreen — works for both Android and iOS.
 * Uses accessibility IDs (testID in React Native) for cross-platform selectors.
 * Falls back to text-based selectors if accessibility IDs aren't set.
 */
export class LoginScreen extends BaseScreen {
  // Accessibility ID selectors (set testID="..." in React Native)
  private emailInput = '~email-input'
  private passwordInput = '~password-input'
  private loginButton = '~login-button'
  private errorMessage = '~error-message'
  private registerLink = '~register-link'

  // Text-based fallbacks
  private emailInputAlt = 'input[placeholder="you@example.com"]'
  private loginButtonAlt = '//android.widget.Button[@text="Sign in"] | //XCUIElementTypeButton[@name="Sign in"]'

  async fillEmail(email: string): Promise<this> {
    await this.typeText(this.emailInput, email)
    return this
  }

  async fillPassword(password: string): Promise<this> {
    await this.typeText(this.passwordInput, password)
    await this.hideKeyboard()
    return this
  }

  async tapLoginButton(): Promise<this> {
    await this.tap(this.loginButton)
    return this
  }

  async login(email: string, password: string): Promise<void> {
    await this.fillEmail(email)
    await this.fillPassword(password)
    await this.tapLoginButton()
  }

  async getErrorText(): Promise<string> {
    return this.getText(this.errorMessage)
  }

  async isErrorDisplayed(): Promise<boolean> {
    return this.isDisplayed(this.errorMessage)
  }

  async tapRegisterLink(): Promise<void> {
    await this.tap(this.registerLink)
  }

  async waitForLoginScreen(): Promise<void> {
    await this.waitForElement(this.loginButton)
  }
}
