import { Builder, WebDriver, Browser, Capabilities } from 'selenium-webdriver'
import { Options as ChromeOptions } from 'selenium-webdriver/chrome'
import { Options as FirefoxOptions } from 'selenium-webdriver/firefox'
import dotenv from 'dotenv'
import path from 'path'

dotenv.config({ path: path.resolve(__dirname, '../../.env') })

export type BrowserName = 'chrome' | 'firefox' | 'edge'

export async function buildDriver(browser: BrowserName = 'chrome'): Promise<WebDriver> {
  const headless = process.env.HEADLESS !== 'false'

  if (browser === 'chrome') {
    const options = new ChromeOptions()
    if (headless) {
      options.addArguments('--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage')
    }
    options.addArguments('--window-size=1280,720', '--disable-extensions')

    return new Builder()
      .forBrowser(Browser.CHROME)
      .setChromeOptions(options)
      .build()
  }

  if (browser === 'firefox') {
    const options = new FirefoxOptions()
    if (headless) options.addArguments('--headless')

    return new Builder()
      .forBrowser(Browser.FIREFOX)
      .setFirefoxOptions(options)
      .build()
  }

  // Default fallback
  return new Builder().forBrowser(Browser.CHROME).build()
}

export async function quitDriver(driver: WebDriver): Promise<void> {
  try {
    await driver.quit()
  } catch {
    // Ignore quit errors
  }
}
