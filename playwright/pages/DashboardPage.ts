import { Page, Locator, expect } from '@playwright/test'
import { BasePage } from './BasePage'

export class DashboardPage extends BasePage {
  readonly url = '/dashboard'

  readonly heading: Locator
  readonly userMenu: Locator
  readonly signOutButton: Locator
  readonly navItems: Locator
  readonly profileLink: Locator
  readonly settingsLink: Locator

  constructor(page: Page) {
    super(page)
    this.heading = page.getByRole('heading', { level: 1 })
    this.userMenu = page.getByTestId('user-menu')
    this.signOutButton = page.getByRole('button', { name: /sign out|logout/i })
    this.navItems = page.getByRole('navigation').getByRole('link')
    this.profileLink = page.getByRole('link', { name: /profile/i })
    this.settingsLink = page.getByRole('link', { name: /settings/i })
  }

  async expectToBeOnDashboard(): Promise<void> {
    await expect(this.page).toHaveURL(/dashboard/)
    await expect(this.heading).toBeVisible()
  }

  async signOut(): Promise<void> {
    await this.signOutButton.click()
    await this.page.waitForURL(/login/)
  }

  async navigateToProfile(): Promise<void> {
    await this.profileLink.click()
    await this.page.waitForURL(/profile/)
  }

  async expectGreeting(name: string): Promise<void> {
    await expect(this.page.getByText(new RegExp(name, 'i'))).toBeVisible()
  }
}
