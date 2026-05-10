/**
 * Cypress Page Object — LoginPage
 * Uses cy.* chainable commands throughout.
 */
export class LoginPage {
  visit() {
    cy.visit('/login')
    return this
  }

  fillEmail(email: string) {
    cy.get('input[type="email"]').clear().type(email)
    return this
  }

  fillPassword(password: string) {
    cy.get('input[type="password"]').clear().type(password, { log: false })
    return this
  }

  submit() {
    cy.get('button[type="submit"]').click()
    return this
  }

  login(email: string, password: string) {
    return this.visit().fillEmail(email).fillPassword(password).submit()
  }

  expectError(text: string) {
    cy.get('[role="alert"]').should('be.visible').and('contain.text', text)
    return this
  }

  expectToBeOnLoginPage() {
    cy.url().should('include', '/login')
    cy.get('button[type="submit"]').should('be.visible')
    return this
  }

  expectRedirectToDashboard() {
    cy.url().should('include', '/dashboard')
    return this
  }

  clickRegisterLink() {
    cy.contains('a', /create one|register/i).click()
    return this
  }

  clickForgotPassword() {
    cy.contains('a', /forgot password/i).click()
    return this
  }
}
