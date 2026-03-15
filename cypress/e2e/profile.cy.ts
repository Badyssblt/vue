describe('Page Profil', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/api/ws-b/users/me', {
      statusCode: 200,
      body: {
        '@id': '/api/ws-b/users/1',
        displayName: 'Alice Dupont',
        email: 'alice@example.com',
      },
    }).as('getUser')

    cy.intercept('GET', '**/api/ws-b/channels', {
      fixture: 'channels.json',
    }).as('getChannels')

    cy.loginByToken('fake-jwt-token')
    cy.visit('/profile')
  })

  it('affiche le nom de utilisateur', () => {
    cy.wait('@getUser')
    cy.get('[data-testid="profile-name"]').should('contain', 'Alice Dupont')
  })

  it('affiche email de utilisateur', () => {
    cy.wait('@getUser')
    cy.get('[data-testid="profile-email"]').should('contain', 'alice@example.com')
  })

  it('affiche le bouton de deconnexion', () => {
    cy.get('[data-testid="profile-logout"]').should('be.visible')
    cy.get('[data-testid="profile-logout"]').should('contain', 'deconnecter')
  })

  it('deconnecte et redirige vers login', () => {
    cy.get('[data-testid="profile-logout"]').click()
    cy.url().should('include', '/login')
    cy.getCookie('token').should('be.null')
  })
})
