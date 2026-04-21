import { LoginCredentials, UserData } from './cypress/types/user.types'

declare global {
  namespace Cypress {
    interface Chainable {
      loginUser(credentials: LoginCredentials): Chainable<void>
      registerUser(user: UserData): Chainable<void>
    }
  }
}

export {}