/// <reference types="cypress" />
import { LoginPage } from '../../pages/LoginPage'

const loginPage = new LoginPage()

describe('Authentication — Cypress POM style', () => {
  beforeEach(() => {
    loginPage.visit()
  })

  context('Login form', () => {
    it('displays all form elements', () => {
      cy.get('input[type="email"]').should('be.visible')
      cy.get('input[type="password"]').should('be.visible')
      cy.get('button[type="submit"]').should('be.visible')
    })

    it('logs in with valid credentials', () => {
      loginPage
        .fillEmail(Cypress.env('testUserEmail'))
        .fillPassword(Cypress.env('testUserPassword'))
        .submit()
        .expectRedirectToDashboard()
    })

    it('shows error for wrong password', () => {
      loginPage
        .fillEmail(Cypress.env('testUserEmail'))
        .fillPassword('wrongpassword')
        .submit()
        .expectError('Invalid email or password')
        .expectToBeOnLoginPage()
    })

    it('shows error for unknown email', () => {
      loginPage
        .fillEmail('nonexistent@example.com')
        .fillPassword('anypassword')
        .submit()
        .expectError('Invalid email or password')
    })

    it('navigates to register page', () => {
      loginPage.clickRegisterLink()
      cy.url().should('include', '/register')
    })
  })

  context('Protected routes', () => {
    it('redirects unauthenticated user from dashboard', () => {
      cy.visit('/dashboard')
      cy.url().should('include', '/login')
    })

    it('allows authenticated user to access dashboard', () => {
      cy.loginAsUser()
      cy.url().should('include', '/dashboard')
    })
  })

  context('Logout', () => {
    it('logs out and redirects to login', () => {
      cy.loginAsUser()
      cy.logout()
      cy.url().should('include', '/login')
    })

    it('clears session after logout', () => {
      cy.loginAsUser()
      cy.logout()
      cy.visit('/dashboard')
      cy.url().should('include', '/login')
    })
  })
})
