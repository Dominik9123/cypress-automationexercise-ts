import { authSelectors } from '../selectors/auth.selectors'
import { LoginCredentials } from '../types/user.types'

describe('Authentication', () => {
    let validUser: LoginCredentials

    beforeEach(() => {
        cy.fixture('users').then((users) => {
            validUser = users.validUser
        })
    })

    it('should login with valid credentials', () => {
        cy.loginUser(validUser)

        cy.url().should('not.include', '/login')
        cy.get(authSelectors.loggedInAs).should('be.visible')
        cy.contains('Logged in as').should('be.visible')
    })

    it('should logout after successful login', () => {
        cy.loginUser(validUser)

        cy.get(authSelectors.loggedInAs).should('be.visible')
        cy.get(authSelectors.logoutLink).click()

        cy.url().should('include', '/login')
        cy.contains('Login to your account').should('be.visible')
    })

    it('should not login with invalid credentials', () => {
        cy.loginUser({
            email: 'wrong@test.com',
            password: 'wrong123'
        })

        cy.contains('Your email or password is incorrect!').should('be.visible')
    })
})