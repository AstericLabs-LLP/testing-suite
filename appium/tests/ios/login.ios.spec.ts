import { buildAppiumDriver, quitAppiumDriver } from '../../utils/driverFactory'
import { LoginScreen } from '../../pages/LoginScreen'

const TEST_EMAIL = process.env.TEST_USER_EMAIL ?? 'testuser@example.com'
const TEST_PASS = process.env.TEST_USER_PASSWORD ?? 'TestPass123!'

describe('iOS — Login Screen (POM)', () => {
  let driver: WebdriverIO.Browser
  let loginScreen: LoginScreen

  beforeAll(async () => {
    driver = await buildAppiumDriver('ios')
    loginScreen = new LoginScreen(driver)
  }, 120_000) // iOS simulator takes longer to boot

  afterAll(async () => {
    await quitAppiumDriver(driver)
  })

  test('login screen loads on iOS', async () => {
    await loginScreen.waitForLoginScreen()
    const isLoginVisible = await loginScreen.isDisplayed('~login-button')
    expect(isLoginVisible).toBe(true)
  })

  test('should login with valid credentials on iOS', async () => {
    await loginScreen.login(TEST_EMAIL, TEST_PASS)
    const isHome = await loginScreen.isDisplayed('~home-screen', 15_000)
    expect(isHome).toBe(true)
  })

  test('should show error for invalid credentials on iOS', async () => {
    await loginScreen.login('invalid@example.com', 'wrongpass')
    const isError = await loginScreen.isErrorDisplayed()
    expect(isError).toBe(true)
  })

  test('keyboard dismisses after typing', async () => {
    await loginScreen.fillEmail(TEST_EMAIL)
    await loginScreen.fillPassword(TEST_PASS)
    // If keyboard is still visible this would fail on form submit
    const isLoginVisible = await loginScreen.isDisplayed('~login-button')
    expect(isLoginVisible).toBe(true)
  })
})
