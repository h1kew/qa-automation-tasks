const BasePage = require('./BasePage')

class HomePage extends BasePage {
  get logo() {
    return $('.logo img')
  }
  get navMenu() {
    return $('ul.navbar-nav')
  }
}

module.exports = new HomePage()
