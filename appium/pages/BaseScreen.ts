export abstract class BaseScreen {
  protected driver: WebdriverIO.Browser

  constructor(driver: WebdriverIO.Browser) {
    this.driver = driver
  }

  async waitForElement(selector: string, timeout = 15_000): Promise<WebdriverIO.Element> {
    const el = await this.driver.$(selector)
    await el.waitForDisplayed({ timeout })
    return el
  }

  async tap(selector: string): Promise<void> {
    const el = await this.waitForElement(selector)
    await el.click()
  }

  async typeText(selector: string, text: string): Promise<void> {
    const el = await this.waitForElement(selector)
    await el.clearValue()
    await el.setValue(text)
  }

  async getText(selector: string): Promise<string> {
    const el = await this.waitForElement(selector)
    return el.getText()
  }

  async isDisplayed(selector: string, timeout = 5_000): Promise<boolean> {
    try {
      const el = await this.driver.$(selector)
      return el.waitForDisplayed({ timeout })
    } catch {
      return false
    }
  }

  async waitForText(selector: string, text: string, timeout = 10_000): Promise<void> {
    await this.driver.waitUntil(
      async () => {
        const el = await this.driver.$(selector)
        const currentText = await el.getText()
        return currentText.includes(text)
      },
      { timeout, timeoutMsg: `Text "${text}" not found in ${selector}` },
    )
  }

  async scrollDown(): Promise<void> {
    await this.driver.execute('mobile: scroll', [{ direction: 'down' }])
  }

  async hideKeyboard(): Promise<void> {
    try {
      await this.driver.hideKeyboard()
    } catch {
      // Keyboard may not be visible
    }
  }

  async takeScreenshot(name: string): Promise<void> {
    const screenshot = await this.driver.takeScreenshot()
    const fs = await import('fs/promises')
    await fs.mkdir('reports/screenshots', { recursive: true })
    await fs.writeFile(`reports/screenshots/${name}_${Date.now()}.png`, screenshot, 'base64')
  }
}
