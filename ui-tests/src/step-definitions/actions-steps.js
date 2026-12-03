const { When } = require('@wdio/cucumber-framework')
const HomePage = require('../po/HomePage')
const LoginPage = require('../po/LoginPage')
const ProductsPage = require('../po/ProductsPage')

When('I open {string} page', async function (pagePath) {
  await HomePage.open(pagePath)
})

When('I search for product {string}', async function (query) {
  await ProductsPage.searchProduct(query)
})

When(
  'I login with email {string} and password {string}',
  async function (email, password) {
    await LoginPage.login(email, password)
  },
)
