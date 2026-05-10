/**
 * Appium — simple style (no POM).
 * Direct WebdriverIO calls, great for quick exploratory tests.
 */
import { remote } from 'webdriverio'

describe('Login — Appium simple style (Android)', () => {
  let driver: WebdriverIO.Browser

  beforeAll(async () => {
    driver = await remote({
      hostname: process.env.APPIUM_HOST ?? 'localhost',
      port: parseInt(process.env.APPIUM_PORT ?? '4723', 10),
      path: '/wd/hub',
      logLevel: 'warn',
      capabilities: {
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:deviceName': process.env.ANDROID_DEVICE_NAME ?? 'emulator-5554',
        'appium:app': process.env.ANDROID_APP_PATH ?? './app/android/app-debug.apk',
        'appium:noReset': false,
      },
    })
  }, 120_000)

  afterAll(async () => {
    await driver?.deleteSession()
  })

  test('can find and interact with email input', async () => {
    const emailInput = await driver.$('~email-input')
    await emailInput.waitForDisplayed({ timeout: 15_000 })
    await emailInput.setValue('test@example.com')
    const value = await emailInput.getText()
    expect(value).toContain('test@example.com')
  })

  test('login button is tappable', async () => {
    const loginBtn = await driver.$('~login-button')
    await loginBtn.waitForDisplayed({ timeout: 10_000 })
    const isEnabled = await loginBtn.isEnabled()
    expect(isEnabled).toBe(true)
  })
})
