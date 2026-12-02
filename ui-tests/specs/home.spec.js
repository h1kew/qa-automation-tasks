const HomePage = require('../pages/HomePage')

describe('Home page (https://automationexercise.com/)', () => {
  beforeEach(async () => {
    await browser.maximizeWindow()
    await HomePage.open('/')
  })

  it('should display logo and main navigation menu on Home page', async () => {
    await expect(browser).toHaveUrl('https://automationexercise.com/')
    await expect(browser).toHaveTitle(/Automation Exercise/)

    await expect(HomePage.logo).toBeDisplayed()
    await expect(HomePage.navMenu).toBeDisplayed()
  })
})
