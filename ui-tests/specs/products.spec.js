const ProductsPage = require('../pages/ProductsPage')

describe('Products page (https://automationexercise.com/products)', () => {
  beforeEach(async () => {
    await browser.maximizeWindow()
    await ProductsPage.open('/')
    await ProductsPage.goToProducts()
  })

  it('should open Products page and verify ALL PRODUCTS heading', async () => {
    await expect(browser).toHaveUrl('https://automationexercise.com/products')

    await expect(ProductsPage.pageTitle).toBeDisplayed()
    await expect(ProductsPage.pageTitle).toHaveText('ALL PRODUCTS')
  })

  it('should search for a product and display matching results', async () => {
    await ProductsPage.searchProduct('Tshirt')

    await expect(ProductsPage.searchedProductsTitle).toBeDisplayed()

    await expect(ProductsPage.productCards).toBeElementsArrayOfSize({ gte: 1 })
  })
})
