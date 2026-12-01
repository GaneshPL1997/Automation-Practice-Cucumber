Feature: Alerts and popups

  Background:
    Given I open the practice website

  Scenario: Simple alert
    When I click the simple alert button and accept it
    Then the dialog message should be "I am an alert box!"

  Scenario: Confirmation alert - accept
    When I click the confirm button and accept it
    Then the result text should be "You pressed OK!"

  Scenario: Confirmation alert - dismiss
    When I click the confirm button and dismiss it
    Then the result text should be "You pressed Cancel!"

  Scenario: Prompt alert
    When I click the prompt button and enter "Playwright"
    Then the result text should contain "Playwright"
