/// <reference types="cypress" />

// ─── Type declarations ────────────────────────────────────────────────────────

declare global {
  namespace Cypress {
    interface Chainable {
      login(email: string, password: string): Chainable<void>
      loginAsAdmin(): Chainable<void>
      loginAsUser(): Chainable<void>
      loginViaApi(email: string, password: string): Chainable<string>
      logout(): Chainable<void>
      preserveAuth(): Chainable<void>
    }
  }
}

// ─── Commands ─────────────────────────────────────────────────────────────────

// UI login
Cypress.Commands.add('login', (email: string, password: string) => {
  cy.visit('/login')
  cy.get('[data-testid="email-input"], input[type="email"]').type(email)
  cy.get('[data-testid="password-input"], input[type="password"]').type(password, { log: false })
  cy.get('[data-testid="login-button"], button[type="submit"]').click()
  cy.url().should('include', '/dashboard')
})

// API login (faster — skips UI)
Cypress.Commands.add('loginViaApi', (email: string, password: string) => {
  cy.request({
    method: 'POST',
    url: `${Cypress.env('apiBaseUrl')}/auth/login`,
    body: { email, password },
  }).then((response) => {
    expect(response.status).to.eq(200)
    const { accessToken, refreshToken } = response.body.data.tokens

    // Store tokens in localStorage to simulate logged-in state
    window.localStorage.setItem('auth-storage', JSON.stringify({
      state: {
        accessToken,
        refreshToken,
        isAuthenticated: true,
        user: response.body.data.user,
      },
    }))

    return accessToken
  })
})

// Shorthand commands
Cypress.Commands.add('loginAsUser', () => {
  cy.loginViaApi(Cypress.env('testUserEmail'), Cypress.env('testUserPassword'))
  cy.visit('/dashboard')
})

Cypress.Commands.add('loginAsAdmin', () => {
  cy.loginViaApi(Cypress.env('adminEmail'), Cypress.env('adminPassword'))
  cy.visit('/dashboard')
})

Cypress.Commands.add('logout', () => {
  cy.get('[data-testid="logout-button"], button:contains("Sign out")').click()
  cy.url().should('include', '/login')
})

// Preserve auth between tests (use in beforeEach)
Cypress.Commands.add('preserveAuth', () => {
  cy.window().then((win) => {
    const state = win.localStorage.getItem('auth-storage')
    if (state) Cypress.env('authState', state)
  })
})

export {}
