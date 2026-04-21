import { authSelectors } from '../selectors/auth.selectors'
import { LoginCredentials, UserData } from '../types/user.types'

Cypress.Commands.add('loginUser', (credentials: LoginCredentials) => {
  cy.visit('/login')
  cy.get(authSelectors.loginEmailInput).type(credentials.email)
  cy.get(authSelectors.loginPasswordInput).type(credentials.password)
  cy.get(authSelectors.loginButton).click()
})

Cypress.Commands.add('registerUser', (user: UserData) => {
  cy.visit('/login')
  cy.get(authSelectors.signupNameInput).type(user.name)
  cy.get(authSelectors.signupEmailInput).type(user.email)
  cy.get(authSelectors.signupButton).click()

  cy.get(authSelectors.accountInfoTitleMr).click()
  cy.get(authSelectors.passwordInput).type(user.password)
  cy.get(authSelectors.firstNameInput).type(user.firstName)
  cy.get(authSelectors.lastNameInput).type(user.lastName)
  cy.get(authSelectors.addressInput).type(user.address)
  cy.get(authSelectors.countrySelect).select(user.country)
  cy.get(authSelectors.stateInput).type(user.state)
  cy.get(authSelectors.cityInput).type(user.city)
  cy.get(authSelectors.zipcodeInput).type(user.zipcode)
  cy.get(authSelectors.mobileNumberInput).type(user.mobileNumber)
  cy.get(authSelectors.createAccountButton).click()
})