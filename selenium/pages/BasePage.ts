import {
  WebDriver, WebElement, By, until,
  type Locator,
} from 'selenium-webdriver'

export abstract class BasePage {
  protected driver: WebDriver
  protected baseUrl: string
  abstract readonly path: string

  constructor(driver: WebDriver) {
    this.driver = driver
    this.baseUrl = process.env.BASE_URL ?? 'http://localhost:3000'
  }

  async navigate(): Promise<void> {
    await this.driver.get(`${this.baseUrl}${this.path}`)
  }

  async getTitle(): Promise<string> {
    return this.driver.getTitle()
  }

  async getCurrentUrl(): Promise<string> {
    return this.driver.getCurrentUrl()
  }

  async waitForElement(locator: Locator, timeout = 10_000): Promise<WebElement> {
    return this.driver.wait(until.elementLocated(locator), timeout)
  }

  async waitForVisible(locator: Locator, timeout = 10_000): Promise<WebElement> {
    const el = await this.waitForElement(locator, timeout)
    await this.driver.wait(until.elementIsVisible(el), timeout)
    return el
  }

  async waitForUrl(urlContains: string, timeout = 10_000): Promise<void> {
    await this.driver.wait(until.urlContains(urlContains), timeout)
  }

  async findElement(locator: Locator): Promise<WebElement> {
    return this.driver.findElement(locator)
  }

  async findElements(locator: Locator): Promise<WebElement[]> {
    return this.driver.findElements(locator)
  }

  async click(locator: Locator): Promise<void> {
    const el = await this.waitForVisible(locator)
    await el.click()
  }

  async type(locator: Locator, text: string): Promise<void> {
    const el = await this.waitForVisible(locator)
    await el.clear()
    await el.sendKeys(text)
  }

  async getText(locator: Locator): Promise<string> {
    const el = await this.waitForVisible(locator)
    return el.getText()
  }

  async isVisible(locator: Locator, timeout = 5_000): Promise<boolean> {
    try {
      await this.waitForVisible(locator, timeout)
      return true
    } catch {
      return false
    }
  }

  async takeScreenshot(name: string): Promise<void> {
    const screenshot = await this.driver.takeScreenshot()
    const fs = await import('fs/promises')
    await fs.mkdir('reports/screenshots', { recursive: true })
    await fs.writeFile(`reports/screenshots/${name}_${Date.now()}.png`, screenshot, 'base64')
  }
}
