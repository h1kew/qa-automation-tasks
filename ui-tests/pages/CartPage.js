const BasePage = require('./BasePage')

class CartPage extends BasePage {
  get emptyCartMessage() {
    return $('#empty_cart')
  }
}

module.exports = new CartPage()
