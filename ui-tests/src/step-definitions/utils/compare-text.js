const { expect } = require('chai')

function compareText(firstText, secondText, compareOption) {
  switch (compareOption) {
    case 'contain':
      return expect(firstText).to.include(secondText)
    case 'not contain':
      return expect(firstText).to.not.include(secondText)
    case 'be equal to':
      return expect(firstText).to.equal(secondText)
    case 'not be equal to':
      return expect(firstText).to.not.equal(secondText)
    default:
      throw new Error(`"${compareOption}" is not a valid comparison option!`)
  }
}

module.exports = compareText
