describe('Authentification', () => {
  beforeEach(() => {
    cy.clearCookies()
    cy.clearLocalStorage()
  })

  describe('Login', () => {
    beforeEach(() => {
      cy.visit('/login')
    })

    it('affiche le formulaire de connexion', () => {
      cy.get('[data-testid="login-title"]').should('contain', 'Content de te revoir')
      cy.get('[data-testid="login-form"]').should('be.visible')
      cy.get('[data-testid="login-email"]').should('be.visible')
      cy.get('[data-testid="login-password"]').should('be.visible')
      cy.get('[data-testid="login-submit"]').should('be.visible')
    })

    it('affiche un lien vers inscription', () => {
      cy.get('[data-testid="login-register-link"]')
        .should('contain', "S'inscrire")
        .and('have.attr', 'href', '/register')
    })

    it('ne soumet pas avec des champs vides', () => {
      cy.get('[data-testid="login-submit"]').click()
      // Le formulaire HTML5 empêche la soumission (required)
      cy.url().should('include', '/login')
    })

    it('affiche une erreur avec des identifiants invalides', () => {
      cy.intercept('POST', '**/api/login', {
        statusCode: 401,
        body: { message: 'Identifiants incorrects' },
      }).as('loginFail')

      cy.get('[data-testid="login-email"]').type('wrong@email.com')
      cy.get('[data-testid="login-password"]').type('wrongpassword')
      cy.get('[data-testid="login-submit"]').click()

      cy.wait('@loginFail')
      cy.get('[data-testid="login-error"]').should('be.visible')
    })

    it('redirige vers accueil apres un login reussi', () => {
      cy.intercept('POST', '**/api/login', {
        statusCode: 200,
        body: { token: 'fake-jwt-token' },
      }).as('loginSuccess')

      cy.intercept('GET', '**/api/ws-b/users/me', {
        statusCode: 200,
        body: { displayName: 'Test User', email: 'test@example.com' },
      }).as('getUser')

      cy.intercept('GET', '**/api/ws-b/channels', {
        fixture: 'channels.json',
      }).as('getChannels')

      cy.get('[data-testid="login-email"]').type('test@example.com')
      cy.get('[data-testid="login-password"]').type('password123')
      cy.get('[data-testid="login-submit"]').click()

      cy.wait('@loginSuccess')
      cy.wait('@getUser')
      cy.url({ timeout: 10000 }).should('eq', Cypress.config().baseUrl + '/')
    })

    it('affiche un etat de chargement pendant la soumission', () => {
      cy.intercept('POST', '**/api/login', {
        statusCode: 200,
        body: { token: 'fake-jwt-token' },
        delay: 1000,
      }).as('loginSlow')

      cy.intercept('GET', '**/api/ws-b/users/me', {
        statusCode: 200,
        body: { displayName: 'Test User', email: 'test@example.com' },
      })

      cy.intercept('GET', '**/api/ws-b/channels', {
        fixture: 'channels.json',
      })

      cy.get('[data-testid="login-email"]').type('test@example.com')
      cy.get('[data-testid="login-password"]').type('password123')
      cy.get('[data-testid="login-submit"]').click()

      cy.get('[data-testid="login-submit"]').should('contain', 'Connexion...')
    })

    it('navigue vers la page inscription', () => {
      cy.get('[data-testid="login-register-link"]').click()
      cy.url().should('include', '/register')
    })
  })

  describe('Register', () => {
    beforeEach(() => {
      cy.visit('/register')
    })

    it('affiche le formulaire inscription', () => {
      cy.get('[data-testid="register-title"]').should('contain', 'Creer un compte')
      cy.get('[data-testid="register-form"]').should('be.visible')
      cy.get('[data-testid="register-email"]').should('be.visible')
      cy.get('[data-testid="register-displayname"]').should('be.visible')
      cy.get('[data-testid="register-password"]').should('be.visible')
      cy.get('[data-testid="register-code"]').should('be.visible')
      cy.get('[data-testid="register-submit"]').should('be.visible')
    })

    it('ne soumet pas avec des champs vides', () => {
      cy.get('[data-testid="register-submit"]').click()
      cy.url().should('include', '/register')
    })

    it('affiche une erreur si inscription echoue', () => {
      cy.intercept('POST', '**/api/register', {
        statusCode: 400,
        body: { message: 'Email deja utilise' },
      }).as('registerFail')

      cy.get('[data-testid="register-email"]').type('test@example.com')
      cy.get('[data-testid="register-displayname"]').type('Test User')
      cy.get('[data-testid="register-password"]').type('password123')
      cy.get('[data-testid="register-code"]').type('CODE-TEST')
      cy.get('[data-testid="register-submit"]').click()

      cy.wait('@registerFail')
      cy.get('[data-testid="register-error"]').should('be.visible')
    })

    it('redirige vers accueil apres inscription reussie', () => {
      cy.intercept('POST', '**/api/register', {
        statusCode: 200,
        body: { token: 'fake-jwt-token' },
      }).as('registerSuccess')

      cy.intercept('GET', '**/api/ws-b/users/me', {
        statusCode: 200,
        body: { displayName: 'Test User', email: 'test@example.com' },
      })

      cy.intercept('GET', '**/api/ws-b/channels', {
        fixture: 'channels.json',
      })

      cy.get('[data-testid="register-email"]').type('new@example.com')
      cy.get('[data-testid="register-displayname"]').type('New User')
      cy.get('[data-testid="register-password"]').type('password123')
      cy.get('[data-testid="register-code"]').type('CODE-TEST')
      cy.get('[data-testid="register-submit"]').click()

      cy.wait('@registerSuccess')
      cy.url().should('eq', Cypress.config().baseUrl + '/')
    })

    it('navigue vers la page login', () => {
      cy.get('[data-testid="register-login-link"]').click()
      cy.url().should('include', '/login')
    })
  })
})
