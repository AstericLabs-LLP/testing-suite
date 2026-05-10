/**
 * Selenium — simple style (no POM).
 * Direct driver calls for quick, straightforward tests.
 */
import { Builder, By, until, WebDriver } from 'selenium-webdriver'
import { Options } from 'selenium-webdriver/chrome'

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'

describe('Login — Selenium simple style', () => {
  let driver: WebDriver

  beforeAll(async () => {
    const options = new Options()
    options.addArguments('--headless=new', '--no-sandbox', '--disable-dev-shm-usage')
    driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build()
    await driver.manage().setTimeouts({ implicit: 5_000, pageLoad: 30_000 })
  })

  afterAll(async () => {
    await driver?.quit()
  })

  test('login page loads', async () => {
    await driver.get(`${BASE_URL}/login`)
    const title = await driver.getTitle()
    expect(title).toBeTruthy()
  })

  test('can type in form fields', async () => {
    await driver.get(`${BASE_URL}/login`)
    const emailInput = await driver.wait(until.elementLocated(By.css('input[type="email"]')), 5_000)
    await emailInput.sendKeys('test@example.com')
    const value = await emailInput.getAttribute('value')
    expect(value).toBe('test@example.com')
  })

  test('shows error on invalid login', async () => {
    await driver.get(`${BASE_URL}/login`)
    await driver.findElement(By.css('input[type="email"]')).sendKeys('bad@example.com')
    await driver.findElement(By.css('input[type="password"]')).sendKeys('badpass')
    await driver.findElement(By.css('button[type="submit"]')).click()
    const alert = await driver.wait(until.elementLocated(By.css('[role="alert"]')), 5_000)
    const text = await alert.getText()
    expect(text.toLowerCase()).toContain('invalid')
  })
})
