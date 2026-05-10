import { buildAppiumDriver, quitAppiumDriver } from '../../utils/driverFactory'
import { LoginScreen } from '../../pages/LoginScreen'

const TEST_EMAIL = process.env.TEST_USER_EMAIL ?? 'testuser@example.com'
const TEST_PASS = process.env.TEST_USER_PASSWORD ?? 'TestPass123!'

describe('Android — Login Screen (POM)', () => {
  let driver: WebdriverIO.Browser
  let loginScreen: LoginScreen

  beforeAll(async () => {
    driver = await buildAppiumDriver('android')
    loginScreen = new LoginScreen(driver)
  })

  afterAll(async () => {
    await quitAppiumDriver(driver)
  })

  test('login screen loads', async () => {
    await loginScreen.waitForLoginScreen()
    const isLoginVisible = await loginScreen.isDisplayed('~login-button')
    expect(isLoginVisible).toBe(true)
  })

  test('should login with valid credentials', async () => {
    await loginScreen.login(TEST_EMAIL, TEST_PASS)
    // Wait for home/dashboard screen to appear after login
    const isHome = await loginScreen.isDisplayed('~home-screen', 15_000)
    expect(isHome).toBe(true)
  })

  test('should show error for invalid credentials', async () => {
    await loginScreen.login('invalid@example.com', 'wrongpassword')
    const isError = await loginScreen.isErrorDisplayed()
    expect(isError).toBe(true)
    const errorText = await loginScreen.getErrorText()
    expect(errorText.toLowerCase()).toContain('invalid')
  })

  test('should navigate to register screen', async () => {
    await loginScreen.tapRegisterLink()
    const isRegister = await loginScreen.isDisplayed('~register-button', 10_000)
    expect(isRegister).toBe(true)
  })
})
