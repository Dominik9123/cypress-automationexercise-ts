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
        // PL: Sprawdzamy tekst zamiast ikony, bo to stabilniejsze.
        // EN: We assert text instead of an icon because it is more stable.
        cy.contains('Logged in as').should('be.visible')
    })

    it('should logout after successful login', () => {
        cy.loginUser(validUser)

        cy.contains('Logged in as').should('be.visible')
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

    it('should register new user', () => {
    // PL: Unikalny email zapobiega konfliktom przy ponownym uruchamianiu testu.
    // EN: A unique email prevents conflicts when the test is rerun.
    const user = {
    name: 'Test User',
    email: `test_${Date.now()}@mail.com`,
    password: '123456',
    firstName: 'Test',
    lastName: 'User',
    address: 'Street 1',
    country: 'Canada',
    state: 'State',
    city: 'City',
    zipcode: '12345',
    mobileNumber: '1234567890'
  }

  cy.registerUser(user)
  cy.contains('Account Created!').should('be.visible')
})
})
