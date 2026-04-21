import { productsSelectors } from '../selectors/products.selectors'

describe('Products page', () => {
    it('should open products page and display product list', () => {
        cy.visit('/');

        cy.get(productsSelectors.productsMenuLink).click()

        cy.url().should('include', '/products')
        cy.get(productsSelectors.productsContainer).should('be.visible')
        cy.get(productsSelectors.productNames).its('length').should('be.greaterThan', 0)
    })

    it('should search for a product and display matching results', () => {
        cy.visit('/products')

        cy.get(productsSelectors.searchInput).type('Blue Top')
        cy.get(productsSelectors.searchButton).click()

        cy.contains('Searched Products').should('be.visible')
        cy.get(productsSelectors.productsContainer).should('be.visible')
        cy.get(productsSelectors.productNames).then(($products) => {
            expect($products.length).to.be.greaterThan(0)
        })

        cy.contains(productsSelectors.productNames, 'Blue Top')
            .should('be.visible')
    })

    it('should open product details page for the first product', () => {
        cy.visit('/products')

        cy.get(productsSelectors.productCards)
            .first()
            .find(productsSelectors.viewProductLinks)
            .first()
            .click()

        cy.url().should('include', '/product_details/')
        cy.get(productsSelectors.productDetailsContainer).should('be.visible')
        cy.get(productsSelectors.productInformation).should('be.visible')
        cy.get(productsSelectors.productInformation).find('h2').should('be.visible')
        cy.get(productsSelectors.productInformation).contains('Category').should('be.visible')
        cy.get(productsSelectors.productInformation).contains('Availability').should('be.visible')
        cy.get(productsSelectors.productInformation).contains('Condition').should('be.visible')
        cy.get(productsSelectors.productInformation).contains('Brand').should('be.visible')
    })
})