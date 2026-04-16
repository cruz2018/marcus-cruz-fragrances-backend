# Functional Test Cases: Admin Login Logs Dashboard

## Feature: Search and Filter Login Logs

### Test Case 1: Search by Email
- **Objective:** Verify that searching by email filters the logs correctly.
- **Description:** This test ensures that when an admin enters a partial or full email address in the search box, only login logs matching the input are displayed. It checks for case-insensitive and partial matches, confirming the search functionality is robust and user-friendly.
- **Steps:**
  1. Enter a partial or full email in the search box.
  2. Observe the table results.
- **Expected Result:** Only logs with matching email addresses are shown.

### Test Case 2: Filter by Status (Success/Fail)
- **Objective:** Verify that filtering by login status works.
- **Description:** This test validates that the status dropdown correctly filters logs by successful or failed login attempts. It ensures that selecting 'Success' or 'Fail' updates the table to show only relevant entries.
- **Steps:**
  1. Select 'Success' from the status dropdown.
  2. Observe the table results.
  3. Select 'Fail' and observe results.
- **Expected Result:** Only logs with the selected status are shown.

### Test Case 3: Filter by Date Range
- **Objective:** Verify that filtering by date range works.
- **Description:** This test checks that the date pickers allow the admin to filter logs within a specific date range. It ensures that only logs within the selected 'From' and 'To' dates are displayed, and handles edge cases like invalid date ranges.
- **Steps:**
  1. Set 'From' and 'To' dates.
  2. Observe the table results.
- **Expected Result:** Only logs within the selected date range are shown.

### Test Case 4: Combined Filters
- **Objective:** Verify that combining filters works as expected.
- **Description:** This test confirms that the admin can use multiple filters (email, status, date range) simultaneously, and that the table displays only logs matching all criteria. It checks the interaction between filters for accuracy.
- **Steps:**
  1. Enter an email, select a status, and set a date range.
  2. Observe the table results.
- **Expected Result:** Only logs matching all criteria are shown.

### Test Case 5: Clear Filters
- **Objective:** Verify that the 'Clear' button resets all filters.
- **Description:** This test ensures that clicking the 'Clear' button resets all filter inputs and displays the full set of login logs. It checks that the UI returns to its default state and all logs are visible.
- **Steps:**
  1. Apply any filters.
  2. Click 'Clear'.
- **Expected Result:** All filters are reset and all logs are shown.

---

## Edge Case Test Scenarios

### Edge Case 1: No Results Found
- **Objective:** Ensure the dashboard handles searches/filters that return no results.
- **Description:** When filters are applied that do not match any logs, the table should display an appropriate empty state message (e.g., "No logs found").
- **Steps:**
  1. Enter a non-existent email or set filters that exclude all logs.
  2. Observe the table.
- **Expected Result:** Table displays a clear empty state message.

### Edge Case 2: Invalid Date Range
- **Objective:** Ensure the dashboard handles invalid date ranges (From > To).
- **Description:** If the 'From' date is after the 'To' date, the dashboard should either disable filtering or show a warning, and not display any logs.
- **Steps:**
  1. Set 'From' date to a value after the 'To' date.
  2. Observe the table and UI feedback.
- **Expected Result:** Filtering is disabled or a warning is shown; no logs are displayed.

### Edge Case 3: Empty Logs Table
- **Objective:** Ensure the dashboard handles the case where there are no login logs in the system.
- **Description:** If the logs table is empty (e.g., after a fresh deployment), the dashboard should display a clear message indicating no data is available.
- **Steps:**
  1. Ensure the database has no login logs.
  2. Load the dashboard.
- **Expected Result:** Table displays a message such as "No login logs available."

### Edge Case 4: Invalid Input in Search
- **Objective:** Ensure the dashboard handles invalid or special character input in the search box.
- **Description:** Entering special characters or invalid input should not break the search functionality or the UI.
- **Steps:**
  1. Enter special characters (e.g., !@#$%^&*) in the search box.
  2. Observe the table and UI.
- **Expected Result:** No errors occur; table updates as expected.

### Edge Case 5: Rapid Filter Changes
- **Objective:** Ensure the dashboard remains stable when filters are changed rapidly.
- **Description:** Quickly changing filter values should not cause UI glitches or errors.
- **Steps:**
  1. Rapidly change search, status, and date filters.
  2. Observe the table and UI.
- **Expected Result:** UI remains stable and responsive; no errors or crashes.

---

## Test Data Strategy

- **Objective:** Ensure comprehensive coverage of all functional and edge case scenarios by preparing, managing, and documenting test data for the admin login logs dashboard.

### Test Data Types
- **Valid Data:**
  - Admin login logs with various emails, statuses (success/fail), and timestamps (covering different dates).
  - Logs with typical and edge-case email formats (e.g., uppercase, mixed case, special characters).
- **Invalid Data:**
  - Logs with missing or malformed fields (e.g., missing email, invalid timestamp).
  - Attempts to access dashboard/API with invalid or expired JWT tokens.
- **Edge Data:**
  - No logs in the database (empty state).
  - Large volume of logs (performance testing).
  - Logs with special characters in email or IP fields.
  - Logs with identical timestamps or duplicate entries.

### Data Preparation Process
1. **QA Lead/Analyst** defines required data sets for each test case and edge scenario.
2. **QA Engineers** create and insert test data using:
   - SQL scripts or Prisma seed scripts for the database.
   - API calls to simulate real login attempts (success and failure).
3. **Automation Engineer** prepares data setup/teardown scripts for automated tests.
4. **Manual Tester** verifies data in the UI and database for exploratory and usability testing.

### Data Management
- Maintain a versioned set of test data scripts in the test/ or database-tests/ directory.
- Document all test data scenarios and their purpose in a shared QA data README.
- Clean up or reset test data after each test cycle to ensure repeatability.

### Ownership
- **QA Lead:** Oversees the strategy, reviews data coverage, and assigns responsibilities.
- **QA Analyst:** Designs data requirements and ensures traceability to test cases.
- **QA Engineers/Automation:** Implement and maintain data scripts and setup.

---

## Notes
- All test cases should be executed with both valid and invalid data.
- Edge cases (e.g., no results, invalid dates) should be covered.

## QA Team Roles & Collaboration

- **QA Lead (You):** Responsible for planning, assigning, and reviewing all test activities. Coordinates with Product Owner and Dev Lead, ensures requirements and acceptance criteria are covered, and signs off on release readiness.
- **QA Engineers:** Execute test cases, document results, report defects, and suggest improvements. Each engineer is assigned specific test cases (functional, edge, or non-functional).
- **Automation Engineer:** Develops and maintains automated test scripts for regression and repetitive scenarios. Works closely with QA Engineers to automate high-value cases.
- **Manual Tester:** Focuses on exploratory, usability, and edge case testing that cannot be easily automated.
- **QA Analyst:** Reviews requirements, helps design test cases, and ensures traceability between requirements and tests.

### Team Process
- QA Lead assigns test cases and reviews execution progress.
- QA Engineers and Testers execute assigned cases, log results, and report issues in the defect tracker.
- Regular standups and syncs to discuss blockers, risks, and test coverage.
- QA Lead compiles the final QA report and presents it to management.

---

## Example QA Team Members

- **QA Lead:** Marcus Cruz
- **QA Engineer 1:** Priya Patel
- **QA Engineer 2:** Lucas Schmidt
- **Automation Engineer:** Sarah Lee
- **Manual Tester:** John Okoro
- **QA Analyst:** Emily Chen

### Example Assignment Table
| Test Case / Scenario                | Owner         |
|-------------------------------------|---------------|
| Search by Email                     | Priya Patel   |
| Filter by Status (Success/Fail)     | Lucas Schmidt |
| Filter by Date Range                | Priya Patel   |
| Combined Filters                    | Lucas Schmidt |
| Clear Filters                       | John Okoro    |
| No Results Found (Edge)             | John Okoro    |
| Invalid Date Range (Edge)           | Sarah Lee     |
| Empty Logs Table (Edge)             | Emily Chen    |
| Invalid Input in Search (Edge)      | Sarah Lee     |
| Rapid Filter Changes (Edge)         | Lucas Schmidt |
