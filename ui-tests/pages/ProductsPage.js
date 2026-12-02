const BasePage = require('./BasePage')

class ProductsPage extends BasePage {
  get pageTitle() {
    return $('h2.title.text-center')
  }
  get searchInput() {
    return $('#search_product')
  }
  get searchButton() {
    return $('#submit_search')
  }
  get searchedProductsTitle() {
    return $(
      '//h2[contains(@class, "title") and contains(text(), "Searched Products")]',
    )
  }
  get productCards() {
    return $$('.features_items .product-image-wrapper')
  }

  async searchProduct(query) {
    await this.searchInput.waitForDisplayed()
    await this.searchInput.setValue(query)
    await this.clickElement(this.searchButton)
  }
}

module.exports = new ProductsPage()
