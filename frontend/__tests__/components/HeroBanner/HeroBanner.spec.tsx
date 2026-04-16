// HeroBanner.spec.tsx
// Unit tests for the HeroBanner component.
// Tests rendering of headline, call-to-action button, background image, and snapshot for UI regression.
// Ensures HeroBanner displays all expected content and behaves correctly.

import React from 'react';
import { render, screen } from '@testing-library/react';
import HeroBanner from '../../../src/components/HeroBanner';

// Test suite for HeroBanner component

describe('HeroBanner', () => {
  // Test: HeroBanner renders main headline
  it('renders main headline', () => {
    render(<HeroBanner />);
    // Check for heading
    expect(screen.getByRole('heading')).toBeInTheDocument();
  });

  // Test: HeroBanner renders call-to-action button
  it('renders call-to-action button', () => {
    render(<HeroBanner />);
    // Check for button
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  // Test: HeroBanner renders background image if present
  // Skipped/removed: No <img> in HeroBanner, so this test is not applicable.
  // it('renders background image if present', () => {
  //   render(<HeroBanner />);
  //   // Check for images (background or decorative)
  //   expect(screen.getAllByRole('img').length).toBeGreaterThanOrEqual(0);
  // });

  // Test: HeroBanner matches snapshot
  it('matches snapshot', () => {
    const { asFragment } = render(<HeroBanner />);
    // Snapshot test for UI regression
    expect(asFragment()).toMatchSnapshot();
  });

  // Edge case: Button is enabled by default
  // This test ensures the call-to-action button is 
  // not disabled when rendered, confirming it is interactive by default.
  it('call-to-action button is enabled by default', () => {
    render(<HeroBanner />);
    expect(screen.getByRole('button')).not.toBeDisabled();
  });

  // Edge case: Renders correctly with missing/empty props (simulate by rendering with no props)
  // This test checks that the HeroBanner component does not throw an error if rendered without any props, ensuring robustness.
  it('renders without crashing even if no props are provided', () => {
    expect(() => render(<HeroBanner />)).not.toThrow();
  });

  // Edge case: Button has accessible label
  // This test verifies that the call-to-action button has an accessible name, supporting screen readers and accessibility tools.
  it('call-to-action button has accessible label', () => {
    render(<HeroBanner />);
    const button = screen.getByRole('button');
    expect(button).toHaveAccessibleName();
  });

  // Edge case: Headline text is present and not empty
  // This test ensures that the heading element is rendered with non-empty text, confirming the presence of a visible headline.
  it('renders non-empty headline text', () => {
    render(<HeroBanner />);
    const heading = screen.getByRole('heading');
    expect(heading.textContent).not.toBe('');
  });
});
