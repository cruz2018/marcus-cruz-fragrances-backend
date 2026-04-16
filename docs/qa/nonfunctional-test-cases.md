# Non-Functional Test Cases: Admin Login Logs Dashboard

## Performance
- **Test:** Dashboard loads logs within 2 seconds for up to 1000 records.
- **Test:** Filtering/searching updates results in under 500ms.

## Security
- **Test:** Only authenticated admin users can access the dashboard and API.
- **Test:** No sensitive data (e.g., passwords) is shown in the logs.
- **Test:** API rejects requests without valid JWT.

## Usability
- **Test:** All filter controls are accessible and labeled in English.
- **Test:** UI is responsive and usable on desktop and mobile.
- **Test:** Error and loading states are clear to the user.

## Compatibility
- **Test:** Dashboard works in latest Chrome, Firefox, Safari, and Edge.

## Reliability
- **Test:** Dashboard handles API errors gracefully (shows error message, does not crash).

---

## Notes
- Non-functional tests should be automated where possible (e.g., performance, security).
- Manual review for usability and accessibility is recommended.
