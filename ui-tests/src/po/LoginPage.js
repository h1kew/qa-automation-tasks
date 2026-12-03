const BasePage = require('./BasePage')

class LoginPage extends BasePage {
  get emailInput() {
    return $('input[data-qa="login-email"]')
  }
  get passwordInput() {
    return $('input[data-qa="login-password"]')
  }
  get loginButton() {
    return $('button[data-qa="login-button"]')
  }
  get errorMessage() {
    return $('//form[@action="/login"]//p[contains(text(), "incorrect")]')
  }

  async login(email, password) {
    await this.emailInput.waitForDisplayed()
    await this.emailInput.setValue(email)
    await this.passwordInput.setValue(password)
    await this.clickElement(this.loginButton)
    await this.errorMessage.waitForDisplayed({ timeout: 5000 })
  }
}

module.exports = new LoginPage()
