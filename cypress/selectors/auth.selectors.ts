export const authSelectors = {
  signupLoginLink: 'a[href="/login"]',

  signupNameInput: 'input[data-qa="signup-name"]',
  signupEmailInput: 'input[data-qa="signup-email"]',
  signupButton: 'button[data-qa="signup-button"]',

  loginEmailInput: 'input[data-qa="login-email"]',
  loginPasswordInput: 'input[data-qa="login-password"]',
  loginButton: 'button[data-qa="login-button"]',

  accountInfoTitleMr: '#id_gender1',
  passwordInput: 'input[data-qa="password"]',
  firstNameInput: 'input[data-qa="first_name"]',
  lastNameInput: 'input[data-qa="last_name"]',
  addressInput: 'input[data-qa="address"]',
  countrySelect: 'select[data-qa="country"]',
  stateInput: 'input[data-qa="state"]',
  cityInput: 'input[data-qa="city"]',
  zipcodeInput: 'input[data-qa="zipcode"]',
  mobileNumberInput: 'input[data-qa="mobile_number"]',
  createAccountButton: 'button[data-qa="create-account"]',

  continueButton: 'a[data-qa="continue-button"]',
  loggedInAs: 'li:has(a i.fa-user)',
  logoutLink: 'a[href="/logout"]'
}