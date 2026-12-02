const CartPage = require('../pages/CartPage')

describe('Cart page (https://automationexercise.com/view_cart)', () => {
  beforeEach(async () => {
    await browser.maximizeWindow()
    await CartPage.open('/')
    await CartPage.goToCart()
  })

  it('should open Cart page and show empty cart message', async () => {
    await expect(browser).toHaveUrl('https://automationexercise.com/view_cart')

    await expect(CartPage.emptyCartMessage).toBeDisplayed()
    await expect(CartPage.emptyCartMessage).toHaveText(/Cart is empty!/)
  })
})
