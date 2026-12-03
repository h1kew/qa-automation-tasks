class BasePage {
  get cartLink() {
    return $('//header//a[@href="/view_cart"]')
  }
  get contactUsLink() {
    return $('//header//a[@href="/contact_us"]')
  }
  get loginLink() {
    return $('//header//a[@href="/login"]')
  }
  get productsLink() {
    return $('//header//a[@href="/products"]')
  }

  async open(path = '/') {
    await browser.url(path)

    const maxAttempts = 3
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      const bodyText = await $('body')
        .getText()
        .catch(() => '')
      const isOverloaded =
        bodyText.toLowerCase().includes('heavy load') ||
        bodyText.toLowerCase().includes('queue full')

      if (!isOverloaded) {
        break
      }

      if (attempt < maxAttempts) {
        await browser.pause(3000)
        await browser.refresh()
      }
    }
  }

  async clickElement(element) {
    await element.waitForClickable()
    await element.click()
  }

  async goToCart() {
    await this.clickElement(this.cartLink)
  }

  async goToContactUs() {
    await this.clickElement(this.contactUsLink)
  }

  async goToLogin() {
    await this.clickElement(this.loginLink)
  }

  async goToProducts() {
    await this.clickElement(this.productsLink)
  }
}

module.exports = BasePage
