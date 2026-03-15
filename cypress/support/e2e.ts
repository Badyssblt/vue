import './commands'

// Ignore les erreurs non-catchees venant de l'app Nuxt
// (imports dynamiques de layouts/pages, chunks qui echouent au chargement)
Cypress.on('uncaught:exception', (err) => {
  if (
    err.message.includes('dynamically imported module') ||
    err.message.includes('Failed to fetch dynamically imported module') ||
    err.message.includes('error loading')
  ) {
    return false
  }
})
