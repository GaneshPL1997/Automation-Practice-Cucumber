Feature: File upload

  Background:
    Given I open the practice website

  Scenario: Upload a single file
    When I upload the single file "a.txt"
    Then the single upload status should mention "a.txt"

  Scenario: Upload multiple files
    When I upload the multiple files "a.txt, b.txt"
    Then the multiple upload status should mention "b.txt"
