const BasePage = require('./BasePage')

class ContactUsPage extends BasePage {
  get formHeading() {
    return $('div.contact-form h2.title')
  }
  get submitButton() {
    return $('input[data-qa="submit-button"]')
  }
}

module.exports = new ContactUsPage()
