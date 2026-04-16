# UI Testing Strategy for Marcus Cruz Fragrances

## 1. Component-Level Testing
- Use React Testing Library and Jest for unit and integration tests.
- Test rendering, props, and user interactions (e.g., button clicks, form submissions).
- Ensure each UI component works in isolation and with parent components.

## 2. End-to-End Testing with Playwright
- Use Playwright for E2E tests simulating real user journeys.
- Test navigation, product display, cart actions, authentication, and consent banners.
- Write tests that:
  - Navigate to pages
  - Interact with UI components
  - Assert expected outcomes (visibility, text, interactivity)

## 3. Visual Regression Testing
- Use Playwright’s screenshot and comparison features to catch unexpected UI changes.
- Run visual checks after each deployment or major UI update.

## 4. Test Coverage
- Aim for high coverage on critical flows: navigation, product display, cart, authentication, consent.
- Use coverage tools to identify gaps.

## 5. CI Integration
- Run all tests automatically in CI pipeline before deployment.
- Fail builds if critical tests do not pass.

## 6. Responsive and Accessibility Testing
- Test UI on multiple screen sizes and devices.
- Use Playwright and accessibility tools to check for ARIA roles, keyboard navigation, and color contrast.

---

## Example Playwright Test
```ts
import { test, expect } from '@playwright/test';

test('Header navigation works', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await expect(page.locator('header')).toBeVisible();
  await page.click('text=Parfymer');
  await expect(page).toHaveURL(/parfymer/);
});
```

---

## Summary
- Combine component-level tests (Jest/RTL) for fast feedback and Playwright E2E tests for real-world validation.
- Add visual regression and accessibility checks for robust UI quality.
- Automate tests in CI to ensure reliability before every deployment.
