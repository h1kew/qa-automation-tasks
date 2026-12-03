@storefront
Feature: Automation Exercise Storefront

  @smoke @home
  Scenario: Home page displays logo and navigation menu
    When I open "/" page
    Then logo should be displayed on home page
    And navigation menu should be displayed on home page

  @smoke @search
  Scenario Outline: User searches for a product on Products page
    When I open "/products" page
    And I search for product "<product>"
    Then searched products heading should be visible
    And product cards should be displayed

    Examples:
      | product |
      | Tshirt  |
      | Dress   |
      | Jeans   |

  @regression @cart
  Scenario: Cart page shows empty cart message
    When I open "/view_cart" page
    Then empty cart message should be displayed

  @regression @contact
  Scenario: Contact Us page displays form heading
    When I open "/contact_us" page
    Then contact form heading should be displayed

  @regression @login
  Scenario Outline: Invalid login shows error message
    When I open "/login" page
    And I login with email "<email>" and password "<password>"
    Then login error message should be displayed

    Examples:
      | email                 | password      |
      | invalid@example.com   | wrongpassword |
      | nonuser123@test.com   | 123456        |