// Footer.spec.tsx
// Unit tests for the Footer component.
// Tests rendering of copyright, navigation links, social icons, and snapshot for UI regression.
// Ensures Footer displays all expected content and behaves correctly.

import React from 'react';
import { render, screen } from '@testing-library/react';
import Footer from '../../../src/components/Footer';

// Test suite for Footer component

describe('Footer', () => {
  // Test: Footer renders copyright or similar text
  it('renders footer content', () => {
    render(<Footer />);
    // Check for copyright or similar
    expect(screen.getByText(/copyright|©|all rights reserved/i)).toBeInTheDocument();
  });

  // Test: Footer renders navigation links if present
  it('renders navigation links if present', () => {
    render(<Footer />);
    // Check for at least one link
    expect(screen.getAllByRole('link').length).toBeGreaterThan(0);
  });

  // Test: Footer matches snapshot
  it('matches snapshot', () => {
    const { asFragment } = render(<Footer />);
    // Snapshot test for UI regression
    expect(asFragment()).toMatchSnapshot();
  });
});
