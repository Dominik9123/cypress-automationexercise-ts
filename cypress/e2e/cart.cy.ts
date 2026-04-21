import { cartSelectors } from '../selectors/cart.selectors'
import { productsSelectors } from '../selectors/products.selectors'

describe('Cart', () => {
    it('should add first product to cart from products page', () => {
        cy.visit('/products')

        cy.get(productsSelectors.productCards)
            .first()
            .trigger('mouseover')
            .find(productsSelectors.addToCartButtons)
            .first()
            .click({ force: true})

        cy.get(productsSelectors.cartModal).should('be.visible')
        // PL: Ograniczamy wyszukiwanie do modala, bo link "View Cart" wystepuje tez poza nim.
        // EN: We scope the lookup to the modal because "View Cart" also appears elsewhere.
        cy.contains(productsSelectors.cartModal, 'View Cart').click()


        cy.url().should('include', '/view_cart')
        cy.get(cartSelectors.cartTable).should('be.visible')
        cy.get(cartSelectors.cartRows).its('length').should('be.greaterThan', 0)
        cy.get(cartSelectors.productName).first().should('be.visible')
    })

     it('should add product with quantity 2 from product details page', () => {
        cy.visit('/products')

        cy.get(productsSelectors.productCards)
            .first()
            .find(productsSelectors.viewProductLinks)
            .first()
            .click()

        cy.url().should('include', '/product_details/')
        cy.get(productsSelectors.quantityInput).clear().type('2')
        cy.get(productsSelectors.addToCartButton).click()

        cy.get(productsSelectors.cartModal).should('be.visible')
        cy.contains(productsSelectors.cartModal, 'View Cart').click()


        cy.url().should('include', '/view_cart')
        cy.get(cartSelectors.cartTable).should('be.visible')
        cy.get(cartSelectors.productQuantityButton).first().should('contain', '2')
})
})
