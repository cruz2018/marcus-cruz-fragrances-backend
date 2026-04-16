# User Story: Admin Login Logs Dashboard — Search & Filter

## Title
As an admin, I want to search and filter login logs so that I can efficiently monitor and audit user login activity.

## Description
The admin dashboard should allow an admin user to:
- Search login logs by email address (partial or full match)
- Filter logs by login status (success or failure)
- Filter logs by a date range (from/to)
- Combine filters for precise results
- Clear all filters with a single action

## Acceptance Criteria
- The dashboard displays a table of login logs with columns: Email, Success, IP Address, Timestamp
- The search box filters logs by email (case-insensitive, partial match)
- The status dropdown filters logs by success or failure
- The date pickers filter logs by a selected date range
- All filters can be combined
- The 'Clear' button resets all filters and shows all logs
- UI is in English, responsive, and shows loading/error states
- Only authenticated admin users can access the dashboard

## Edge Cases
- No logs match the filters (show empty state)
- Invalid date range (from > to) disables filtering or shows a warning
- Empty logs table (no data)

## Security
- Only admin users with a valid JWT can access the dashboard and API
- No sensitive data (e.g., passwords) is shown in the logs

---

*This user story can be copied into Jira or any project management tool for tracking and validation.*
