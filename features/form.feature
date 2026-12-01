Feature: Data entry form

  Background:
    Given I open the practice website
    Then the page title should match "Automation Testing Practice"

  @smoke
  Scenario: Fill the data entry form
    When I enter name "John Doe", email "john.doe@example.com", phone "9876543210" and address "221B Baker Street, London"
    And I select gender "Male"
    And I select the days "Monday, Wednesday"
    And I select country "India"
    And I select the colors "Red, Green"
    And I select the animal "Dog"
    Then the name field should contain "John Doe"
    And gender "Male" should be selected and "Female" should not
    And the day "Monday" should be checked
    And the country field should have value "india"

  Scenario: Date pickers
    When I pick day 15 from the jQuery date picker
    And I enter "2026-12-25" in the native date field
    Then the jQuery date picker should contain day 15
    And the native date field should have value "2026-12-25"
