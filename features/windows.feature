Feature: Windows and links

  Background:
    Given I open the practice website

  Scenario: New tab
    When I click the New Tab button
    Then a new page should open with a URL

  Scenario: Popup window
    When I click the Popup Windows button
    Then a new page should open with a URL

  @smoke
  Scenario: Page links are present
    Then the "Home" link should be visible
    And the page should have more than 10 links
