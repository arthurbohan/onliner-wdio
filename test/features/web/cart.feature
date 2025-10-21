Feature: Cart

  Scenario: Add item to cart and restore
    Given I open the main page and accept cookies
    When I search for "Телефон Apple iPhone 15 Pro Max 256GB"
    And I select first item from search result
    And I verify item page and click buy button
    Then the cart modal should appear
    When I go to cart
    Then the cart should contain offer list
    When I remove the item
    Then I should see the text about deletion