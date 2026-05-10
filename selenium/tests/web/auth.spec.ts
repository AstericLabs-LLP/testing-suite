import { WebDriver } from 'selenium-webdriver'
import { buildDriver, quitDriver } from '../../drivers/driverFactory'
import { LoginPage } from '../../pages/LoginPage'

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'

describe('Authentication — Selenium POM', () => {
  let driver: WebDriver
  let loginPage: LoginPage

  beforeAll(async () => {
    driver = await buildDriver('chrome')
    loginPage = new LoginPage(driver)
  })

  afterAll(async () => {
    await quitDriver(driver)
  })

  beforeEach(async () => {
    await loginPage.navigate()
  })

  test('should display login form elements', async () => {
    await loginPage.waitForVisible({ using: 'css selector', value: 'input[type="email"]' })
    const url = await loginPage.getCurrentUrl()
    expect(url).toContain('/login')
  })

  test('should login with valid credentials', async () => {
    const email = process.env.TEST_USER_EMAIL ?? 'testuser@example.com'
    const password = process.env.TEST_USER_PASSWORD ?? 'TestPass123!'

    await loginPage.login(email, password)
    await loginPage.waitForUrl('/dashboard')

    const url = await loginPage.getCurrentUrl()
    expect(url).toContain('/dashboard')
  })

  test('should show error for invalid credentials', async () => {
    await loginPage.login('invalid@example.com', 'wrongpassword')

    const isError = await loginPage.isErrorVisible()
    expect(isError).toBe(true)

    const errorText = await loginPage.getErrorText()
    expect(errorText.toLowerCase()).toContain('invalid')
  })

  test('should redirect unauthenticated user from dashboard', async () => {
    await driver.get(`${BASE_URL}/dashboard`)
    await loginPage.waitForUrl('/login')
    const url = await loginPage.getCurrentUrl()
    expect(url).toContain('/login')
  })

  test('should navigate to register page', async () => {
    await loginPage.clickRegisterLink()
    await loginPage.waitForUrl('/register')
    const url = await loginPage.getCurrentUrl()
    expect(url).toContain('/register')
  })
})
