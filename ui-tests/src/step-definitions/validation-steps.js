const { Then } = require('@wdio/cucumber-framework')
const { expect } = require('chai')
const HomePage = require('../po/HomePage')
const LoginPage = require('../po/LoginPage')
const ProductsPage = require('../po/ProductsPage')
const CartPage = require('../po/CartPage')
const ContactUsPage = require('../po/ContactUsPage')

Then('logo should be displayed on home page', async function () {
  await expect(await HomePage.logo.isDisplayed()).to.be.true
})

Then('navigation menu should be displayed on home page', async function () {
  await expect(await HomePage.navMenu.isDisplayed()).to.be.true
})

Then('searched products heading should be visible', async function () {
  await expect(await ProductsPage.searchedProductsTitle.isDisplayed()).to.be
    .true
})

Then('product cards should be displayed', async function () {
  const count = await ProductsPage.productCards.length
  await expect(count).to.be.greaterThan(0)
})

Then('empty cart message should be displayed', async function () {
  await expect(await CartPage.emptyCartMessage.isDisplayed()).to.be.true
})

Then('contact form heading should be displayed', async function () {
  await expect(await ContactUsPage.formHeading.isDisplayed()).to.be.true
})

Then('login error message should be displayed', async function () {
  await LoginPage.errorMessage.waitForDisplayed({ timeout: 5000 })
  await expect(await LoginPage.errorMessage.isDisplayed()).to.be.true
})
