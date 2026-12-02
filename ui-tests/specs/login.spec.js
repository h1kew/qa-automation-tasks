const LoginPage = require('../pages/LoginPage')

describe('Signup / Login page (https://automationexercise.com/login)', () => {
  beforeEach(async () => {
    await browser.maximizeWindow()
    await LoginPage.open('/')
    await LoginPage.goToLogin()
  })

  it('should show error message when logging in with invalid credentials', async () => {
    await expect(browser).toHaveUrl('https://automationexercise.com/login')

    await LoginPage.login('invalid_user_test@example.com', 'WrongPassword123')

    await expect(LoginPage.errorMessage).toBeDisplayed()
  })
})
