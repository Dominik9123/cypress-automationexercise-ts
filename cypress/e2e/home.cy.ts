// PL: Uzywamy contains(), bo ten test ma sprawdzac widoczne etykiety menu.
// EN: We use contains() because this test verifies visible menu labels.

describe('Home page', () => {
  it('should open home page and display main menu', () => {
    cy.visit('/')

    cy.contains('Home').should('be.visible')
    cy.contains('Products').should('be.visible')
    cy.contains('Cart').should('be.visible')
    cy.contains('Signup / Login').should('be.visible')
  })
})
