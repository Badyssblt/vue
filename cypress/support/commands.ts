/// <reference types="cypress" />

declare namespace Cypress {
  interface Chainable {
    /**
     * Login via the UI form
     */
    login(email: string, password: string): Chainable<void>

    /**
     * Login by setting token cookie directly (faster, skips UI)
     */
    loginByToken(token?: string): Chainable<void>
  }
}

// Login via the login form
Cypress.Commands.add('login', (email: string, password: string) => {
  cy.visit('/login')
  cy.get('[data-testid="login-email"]').type(email)
  cy.get('[data-testid="login-password"]').type(password)
  cy.get('[data-testid="login-submit"]').click()
})

// Login by injecting token cookie directly (skips UI for faster tests)
Cypress.Commands.add('loginByToken', (token = 'fake-jwt-token') => {
  cy.setCookie('token', token)
})
