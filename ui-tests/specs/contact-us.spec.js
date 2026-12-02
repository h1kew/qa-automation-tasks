const ContactUsPage = require('../pages/ContactUsPage')

describe('Contact Us page (https://automationexercise.com/contact_us)', () => {
  beforeEach(async () => {
    await browser.maximizeWindow()
    await ContactUsPage.open('/')
    await ContactUsPage.goToContactUs()
  })

  it('should open Contact Us page and display GET IN TOUCH form', async () => {
    await expect(browser).toHaveUrl('https://automationexercise.com/contact_us')

    await expect(ContactUsPage.formHeading).toBeDisplayed()
    await expect(ContactUsPage.formHeading).toHaveText('GET IN TOUCH')

    await expect(ContactUsPage.submitButton).toBeDisplayed()
  })
})
