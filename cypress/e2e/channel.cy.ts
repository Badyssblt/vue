describe('Page Channel', () => {
  beforeEach(() => {
    // Auth
    cy.intercept('GET', '**/api/ws-b/users/me', {
      statusCode: 200,
      body: { displayName: 'Alice', email: 'alice@example.com' },
    }).as('getUser')

    cy.intercept('GET', '**/api/ws-b/channels', {
      fixture: 'channels.json',
    }).as('getChannels')

    // Channel detail
    cy.intercept('GET', '**/api/ws-b/channels/general', {
      fixture: 'channel-general.json',
    }).as('getChannel')

    // Publications
    cy.fixture('publications').then((pubs) => {
      cy.intercept('GET', '**/api/ws-b/publications/1', {
        statusCode: 200,
        body: pubs.pub1,
      }).as('getPub1')

      cy.intercept('GET', '**/api/ws-b/publications/2', {
        statusCode: 200,
        body: pubs.pub2,
      }).as('getPub2')
    })

    cy.loginByToken('fake-jwt-token')
    cy.visit('/channel/general')

    // Attendre que la page soit chargee (donnees client-side)
    cy.get('[data-testid="channel-name"]', { timeout: 10000 }).should('contain', 'general')
  })

  it('affiche le nom du channel dans le header', () => {
    cy.get('[data-testid="channel-name"]').should('contain', 'general')
  })

  it('affiche le message de bienvenue du channel', () => {
    cy.contains('Bienvenue dans #general').should('be.visible')
  })

  it('affiche les publications', () => {
    cy.get('[data-testid="publication"]', { timeout: 10000 }).should('have.length.at.least', 1)
  })

  it('affiche le titre et le corps des publications', () => {
    cy.get('[data-testid="publication-title"]').first().should('not.be.empty')
    cy.get('[data-testid="publication-body"]').first().should('not.be.empty')
  })

  describe('Creation de publication', () => {
    it('le bouton envoyer est desactive sans titre ni message', () => {
      cy.get('[data-testid="channel-send-btn"]').should('be.disabled')
    })

    it('le bouton envoyer est desactive sans titre', () => {
      cy.get('[data-testid="channel-input-body"]').should('be.visible').type('Un message')
      cy.get('[data-testid="channel-send-btn"]').should('be.disabled')
    })

    it('le bouton envoyer est desactive sans message', () => {
      cy.get('[data-testid="channel-input-title"]').should('be.visible').type('Un titre')
      cy.get('[data-testid="channel-send-btn"]').should('be.disabled')
    })

    it('active le bouton avec titre et message remplis', () => {
      cy.get('[data-testid="channel-input-title"]').should('be.visible').type('Mon titre')
      cy.get('[data-testid="channel-input-body"]').should('be.visible').type('Mon message')
      cy.get('[data-testid="channel-send-btn"]').should('not.be.disabled')
    })

    it('envoie une publication avec titre et corps', () => {
      cy.intercept('POST', '**/api/ws-b/publications', {
        statusCode: 201,
        body: {
          '@id': '/api/ws-b/publications/99',
          title: 'Mon titre',
          body: 'Mon message',
          author: { displayName: 'Alice', email: 'alice@example.com' },
          reactions: [],
          comments: [],
          createdAt: new Date().toISOString(),
        },
      }).as('createPub')

      cy.get('[data-testid="channel-input-title"]').should('be.visible').type('Mon titre')
      cy.get('[data-testid="channel-input-body"]').should('be.visible').type('Mon message')
      cy.get('[data-testid="channel-send-btn"]').should('not.be.disabled').click()

      cy.wait('@createPub')
      cy.get('[data-testid="channel-input-title"]').should('have.value', '')
      cy.get('[data-testid="channel-input-body"]').should('have.value', '')
    })

    it('envoie une publication avec Enter', () => {
      cy.intercept('POST', '**/api/ws-b/publications', {
        statusCode: 201,
        body: {
          '@id': '/api/ws-b/publications/100',
          title: 'Titre Enter',
          body: 'Message Enter',
          author: { displayName: 'Alice', email: 'alice@example.com' },
          reactions: [],
          comments: [],
          createdAt: new Date().toISOString(),
        },
      }).as('createPubEnter')

      cy.get('[data-testid="channel-input-title"]').should('be.visible').type('Titre Enter')
      cy.get('[data-testid="channel-input-body"]').should('be.visible').type('Message Enter{enter}')

      cy.wait('@createPubEnter')
    })
  })

  describe('Panel membres', () => {
    it('le panel membres est visible par defaut', () => {
      cy.contains('Membres').should('be.visible')
    })

    it('masque le panel membres au clic', () => {
      cy.contains('Membres').should('be.visible')
      cy.get('[data-testid="channel-toggle-members"]').click()
      cy.contains('Membres').should('not.exist')
    })

    it('reaffiche le panel membres au second clic', () => {
      cy.get('[data-testid="channel-toggle-members"]').click()
      cy.contains('Membres').should('not.exist')
      cy.get('[data-testid="channel-toggle-members"]').click()
      cy.contains('Membres').should('be.visible')
    })
  })

  describe('Reactions', () => {
    it('supprime une reaction au clic sur le compteur', () => {
      cy.intercept('DELETE', '**/api/ws-b/reactions/*', {
        statusCode: 204,
      }).as('deleteReaction')

      cy.get('[data-testid="publication-reaction-btn"]', { timeout: 10000 }).first().click()
      cy.wait('@deleteReaction')
    })
  })
})
