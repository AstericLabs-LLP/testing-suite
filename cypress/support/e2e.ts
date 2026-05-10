// Support file — loaded before every spec
import './commands'

// Hide fetch/XHR requests from Cypress command log (optional)
const app = window.top
if (app && !app.document.head.querySelector('[data-hide-command-log-request]')) {
  const style = app.document.createElement('style')
  style.innerHTML = '.command-name-request, .command-name-xhr { display: none }'
  style.setAttribute('data-hide-command-log-request', '')
  app.document.head.appendChild(style)
}

// Prevent tests from failing on uncaught exceptions from the app
Cypress.on('uncaught:exception', (err) => {
  // Ignore ResizeObserver errors (common in SPAs)
  if (err.message.includes('ResizeObserver')) return false
  return true
})
