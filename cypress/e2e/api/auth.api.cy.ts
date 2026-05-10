/// <reference types="cypress" />

const API = () => Cypress.env('apiBaseUrl')

describe('Auth API — Cypress', () => {
  it('POST /auth/login — returns 200 with tokens', () => {
    cy.request({
      method: 'POST',
      url: `${API()}/auth/login`,
      body: {
        email: Cypress.env('testUserEmail'),
        password: Cypress.env('testUserPassword'),
      },
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body.success).to.be.true
      expect(res.body.data.tokens.accessToken).to.be.a('string')
      expect(res.body.data.tokens.refreshToken).to.be.a('string')
      expect(res.body.data.user).not.to.have.property('passwordHash')
    })
  })

  it('POST /auth/login — returns 401 for wrong credentials', () => {
    cy.request({
      method: 'POST',
      url: `${API()}/auth/login`,
      body: { email: 'wrong@example.com', password: 'wrongpass' },
      failOnStatusCode: false,
    }).then((res) => {
      expect(res.status).to.eq(401)
      expect(res.body.success).to.be.false
    })
  })

  it('GET /auth/me — returns user with valid token', () => {
    cy.request({
      method: 'POST',
      url: `${API()}/auth/login`,
      body: {
        email: Cypress.env('testUserEmail'),
        password: Cypress.env('testUserPassword'),
      },
    }).then((loginRes) => {
      const token = loginRes.body.data.tokens.accessToken

      cy.request({
        method: 'GET',
        url: `${API()}/auth/me`,
        headers: { Authorization: `Bearer ${token}` },
      }).then((meRes) => {
        expect(meRes.status).to.eq(200)
        expect(meRes.body.data.email).to.eq(Cypress.env('testUserEmail'))
      })
    })
  })

  it('GET /auth/me — returns 401 without token', () => {
    cy.request({
      method: 'GET',
      url: `${API()}/auth/me`,
      failOnStatusCode: false,
    }).then((res) => {
      expect(res.status).to.eq(401)
    })
  })

  it('POST /auth/register — creates user with unique email', () => {
    const uniqueEmail = `cypress_${Date.now()}@example.com`
    cy.request({
      method: 'POST',
      url: `${API()}/auth/register`,
      body: { name: 'Cypress User', email: uniqueEmail, password: 'TestPass123!' },
    }).then((res) => {
      expect(res.status).to.eq(201)
      expect(res.body.data.user.email).to.eq(uniqueEmail)
      expect(res.body.data.tokens.accessToken).to.be.a('string')
    })
  })
})
