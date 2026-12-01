Feature: Web tables

  Background:
    Given I open the practice website

  @smoke
  Scenario: Static book table
    Then the book table should have 7 rows including the header
    And the book table headers should be "BookName, Author, Subject, Price"

  Scenario: Pagination table
    When I tick the first row on every page of the product table
    Then the product table should have been paged through successfully
