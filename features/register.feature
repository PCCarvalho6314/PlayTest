Feature: WEB – Register User
  As a Client
  I want to log in to the local app
  So that I can verify entered data saved to the system

  Scenario: Email validation error
    Given I am on the register page
    When I fill in "first_name" with "John Doe" by datatest
    And I fill in "last_name" with "invalid-email" by datatest
    And I fill in "email" with "securepassword123" by datatest
    Then I should see the email error message

  Scenario: Form completed successfully
    Given I am on the register page
    When I fill in "first_name" with "John" by datatest
    And I fill in "last_name" with "Doe" by datatest
    And I fill in "email" with "valid-email@pmi.com" by datatest
    And I fill in "password" with "securepassword123" by datatest
    And I fill in "age" with "18" by datatest
    And I select in "gender" with "Male" by datatest
    And I fill in "address" with "local address" by datatest
    And I fill in "phone" with "0123456789" by datatest
    And I fill textarea in "bio" with "I am just a robot" by datatest
    And I click "submit" by datatest
    Then the page is refreshed
    And I see in "First_Name" with "John" by datatest
    And I see in "Last Name" with "Doe" by datatest
    And I see in "Email" with "valid-email@pmi.com" by datatest
    And I see in "Password" with "securepassword123" by datatest
    And I see in "Age" with "18" by datatest
    And I see in "Gender" with "Male" by datatest
    And I see in "Address" with "local address" by datatest
    And I see in "Phone" with "0123456789" by datatest
    And I see in "Bio" with "I am just a robot" by datatest