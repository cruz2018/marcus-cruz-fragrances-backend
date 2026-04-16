# Playwright E2E Test Structure

This folder contains all Playwright end-to-end tests and supporting files.

## Structure

- `tests/` — All Playwright test specs, organized by feature or module.
- `fixtures/` — Custom Playwright fixtures for test setup/teardown.
- `utils/` — Utility functions/helpers for Playwright tests.
- `config/` — Playwright configuration files (e.g., playwright.config.ts).

## Best Practices
- Keep tests isolated and independent.
- Use fixtures for shared setup/teardown logic.
- Place reusable helpers in `utils/`.
- Store all Playwright config in `config/`.
- Name test files with `.spec.ts` or `.test.ts`.
