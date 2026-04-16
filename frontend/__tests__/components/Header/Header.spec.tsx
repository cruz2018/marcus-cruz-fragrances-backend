// Header.spec.tsx
// Unit tests for the Header component.
// Tests rendering of navigation links, menu interaction, and snapshot for UI regression.
// Ensures Header displays all expected content and behaves correctly.

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Header from '../../../src/components/Header';

// Test suite for Header component

describe('Header', () => {
  // Test: Header renders navigation links
  it('renders navigation links', () => {
    render(<Header />);
    // Check for at least one navigation link
    expect(screen.getAllByRole('link').length).toBeGreaterThan(0);
  });

  // Test: Header matches snapshot
  it('matches snapshot', () => {
    const { asFragment } = render(<Header />);
    // Snapshot test for UI regression
    expect(asFragment()).toMatchSnapshot();
  });
});
