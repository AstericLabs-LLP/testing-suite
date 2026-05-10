# 🧪 Testing Suite

A complete, production-ready test suite covering **Playwright**, **Cypress**, **Selenium**, and **Appium** — all in TypeScript, with both **Page Object Model (POM)** and **simple spec** patterns, testing web UIs and REST APIs.

![Playwright](https://img.shields.io/badge/Playwright-1.44-2EAD33?logo=playwright)
![Cypress](https://img.shields.io/badge/Cypress-13-04C38E?logo=cypress)
![Selenium](https://img.shields.io/badge/Selenium-4-43B02A?logo=selenium)
![Appium](https://img.shields.io/badge/Appium-2-662D91?logo=appium)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)

---

## 📁 Project Structure

```
testing-suite/
├── playwright/                    # E2E + API tests (fastest, recommended)
│   ├── playwright.config.ts       # Multi-browser + API project config
│   ├── fixtures/
│   │   ├── auth.setup.ts          # Global auth state setup
│   │   └── index.ts               # Custom fixtures + page objects
│   ├── pages/
│   │   ├── BasePage.ts            # Shared page methods
│   │   ├── LoginPage.ts           # Login POM
│   │   └── DashboardPage.ts       # Dashboard POM
│   └── tests/
│       ├── e2e/auth.spec.ts       # POM-style E2E tests
│       ├── api/auth.api.spec.ts   # REST API tests (no browser)
│       └── simple/auth.simple.spec.ts # Simple spec style
│
├── cypress/                       # E2E + API tests (great DX, interactive)
│   ├── cypress.config.ts          # Cypress configuration
│   ├── support/
│   │   ├── e2e.ts                 # Global setup
│   │   └── commands.ts            # Custom: cy.login, cy.loginViaApi, cy.logout
│   ├── pages/LoginPage.ts         # Cypress POM (chainable pattern)
│   └── e2e/
│       ├── web/auth.cy.ts         # POM-style web tests
│       └── api/auth.api.cy.ts     # API tests via cy.request
│
├── selenium/                      # Cross-browser E2E (Java interop, legacy CI)
│   ├── drivers/driverFactory.ts   # Chrome/Firefox headless builder
│   ├── pages/
│   │   ├── BasePage.ts            # wait/click/type/screenshot helpers
│   │   └── LoginPage.ts           # Login POM
│   └── tests/
│       ├── web/auth.spec.ts       # POM-style tests
│       └── simple/login.simple.spec.ts # Simple style
│
├── appium/                        # Mobile (Android + iOS)
│   ├── utils/driverFactory.ts     # Android/iOS capability builder
│   ├── pages/
│   │   ├── BaseScreen.ts          # Mobile tap/type/scroll helpers
│   │   └── LoginScreen.ts         # Cross-platform login screen POM
│   └── tests/
│       ├── android/login.android.spec.ts
│       ├── ios/login.ios.spec.ts
│       └── simple/login.simple.spec.ts
│
├── shared/
│   ├── fixtures/testData.ts       # Test users, URLs, invalid credentials
│   └── types/index.ts             # Shared TypeScript interfaces
│
├── .github/workflows/test.yml     # CI — runs all suites in parallel
└── .env.example                   # All env vars
```

---

## 🚀 Quick Start

### 1. Setup

```bash
git clone https://github.com/your-username/testing-suite.git
cd testing-suite
cp .env.example .env
# Edit .env with your app's URLs and test credentials
```

### 2. Run tests

```bash
# Playwright (recommended to start)
cd playwright && npm install
npx playwright install chromium
npm test

# Playwright — specific suites
npm run test:e2e      # Web E2E only
npm run test:api      # REST API only
npm run test:ui       # Interactive UI mode

# Cypress
cd cypress && npm install
npm test              # Headless
npm run open          # Interactive Cypress Studio

# Selenium
cd selenium && npm install
npm test

# Appium (requires Appium server + device/emulator)
appium &              # Start Appium server
cd appium && npm install
npm run test:android
npm run test:ios
```

---

## 🏗️ Test Patterns

### Page Object Model (POM)

Encapsulates page interactions — changes to selectors only need updating in one place:

```ts
// Playwright POM example
import { LoginPage } from '../pages/LoginPage'

test('should login', async ({ page }) => {
  const loginPage = new LoginPage(page)
  await loginPage.login('user@example.com', 'password')
  await loginPage.expectRedirectToDashboard()
})
```

```ts
// Cypress POM example (chainable)
const loginPage = new LoginPage()
loginPage
  .visit()
  .fillEmail('user@example.com')
  .fillPassword('password')
  .submit()
  .expectRedirectToDashboard()
```

### Simple Style

Direct, flat spec files — great for quick tests and less abstraction:

```ts
// Playwright simple style
test('login page loads', async ({ page }) => {
  await page.goto('/login')
  await expect(page.getByLabel('Email')).toBeVisible()
})
```

---

## 📡 API Testing (Playwright)

Playwright's `request` fixture makes API testing fast with zero browser overhead:

```ts
test('POST /auth/login returns tokens', async ({ request }) => {
  const res = await request.post(`${API_URL}/auth/login`, {
    data: { email: 'user@example.com', password: 'pass' },
  })
  expect(res.status()).toBe(200)
  const body = await res.json()
  expect(body.data.tokens.accessToken).toBeTruthy()
})
```

---

## 🌐 Browser Coverage

| Tool | Chrome | Firefox | Safari | Mobile | API |
|---|---|---|---|---|---|
| Playwright | ✅ | ✅ | ✅ | ✅ | ✅ |
| Cypress | ✅ | ✅ | ✅ | — | ✅ |
| Selenium | ✅ | ✅ | ✅ | — | — |
| Appium | — | — | — | Android + iOS | — |

---

## 🔧 When to Use Each Tool

| Scenario | Recommended Tool |
|---|---|
| E2E web + API in one suite | **Playwright** |
| Interactive test development | **Cypress** |
| Cross-browser legacy support | **Selenium** |
| Mobile native apps | **Appium** |
| CI speed matters | **Playwright** (parallel, no server) |
| Visual debugging | **Cypress** (time-travel, Studio) |

---

## 🛠️ Scripts (root)

```bash
npm run test:playwright       # All Playwright tests
npm run test:playwright:e2e   # E2E only
npm run test:playwright:api   # API only
npm run test:cypress          # Cypress headless
npm run test:selenium         # Selenium
npm run test:all              # Everything (except Appium)
```

---

## 📄 License

MIT
