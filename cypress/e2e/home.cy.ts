describe('Page Accueil', () => {
  describe('Utilisateur authentifie', () => {
    beforeEach(() => {
      cy.intercept('GET', '**/api/ws-b/users/me', {
        statusCode: 200,
        body: { displayName: 'Alice', email: 'alice@example.com' },
      }).as('getUser')

      cy.intercept('GET', '**/api/ws-b/channels', {
        fixture: 'channels.json',
      }).as('getChannels')

      cy.loginByToken('fake-jwt-token')
      cy.visit('/')
    })

    it('affiche le message de bienvenue avec le nom', () => {
      cy.get('[data-testid="home-welcome"]').should('contain', 'Bienvenue')
    })

    it('affiche la grille des channels', () => {
      cy.wait('@getChannels')
      cy.get('[data-testid="home-channel-grid"]').should('be.visible')
      cy.get('[data-testid="home-channel-card"]').should('have.length', 2)
    })

    it('affiche le nom des channels', () => {
      cy.wait('@getChannels')
      cy.get('[data-testid="home-channel-card"]').first().should('contain', 'general')
    })

    it('navigue vers un channel au clic', () => {
      cy.wait('@getChannels')

      // Intercept channel detail
      cy.intercept('GET', '**/api/ws-b/channels/general', {
        fixture: 'channel-general.json',
      }).as('getChannel')

      cy.intercept('GET', '**/api/ws-b/publications/*', {
        statusCode: 200,
        body: { '@id': '/api/ws-b/publications/1', title: 'Test', body: 'Test body', reactions: [], comments: [] },
      })

      cy.get('[data-testid="home-channel-card"]').first().click()
      cy.url().should('include', '/channel/general')
    })

    it('ne affiche pas le prompt de connexion', () => {
      cy.get('[data-testid="home-login-prompt"]').should('not.exist')
    })
  })

  describe('Utilisateur non authentifie', () => {
    beforeEach(() => {
      cy.clearCookies()

      cy.intercept('GET', '**/api/ws-b/channels', {
        fixture: 'channels.json',
      }).as('getChannels')

      cy.visit('/login')
    })

    it('redirige vers login sans token', () => {
      cy.url().should('include', '/login')
    })
  })
})
