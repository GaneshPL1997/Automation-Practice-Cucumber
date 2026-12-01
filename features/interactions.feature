Feature: Mouse interactions

  Background:
    Given I open the practice website

  Scenario: Double click copies text
    When I type "Hello Playwright" in Field1 and double click Copy Text
    Then Field2 should contain "Hello Playwright"

  Scenario: Drag and drop
    When I drag the draggable element onto the drop target
    Then the drop target should say "Dropped!"

  Scenario: Mouse hover menu
    When I hover over the Point Me button
    Then the "Mobiles" hover link should be visible
    And the "Laptops" hover link should be visible
