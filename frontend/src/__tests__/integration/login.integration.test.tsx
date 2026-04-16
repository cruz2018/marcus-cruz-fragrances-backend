// Integration test for the Login flow
// This test simulates a user interacting with the login form and checks state, error, and success handling

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Login from '../../modules/auth/Login';

describe('Integration: Login flow', () => {
  beforeAll(() => {
    window.alert = jest.fn();
  });

  // Test: User submits empty form and sees error, then submits valid email and sees success
  it('handles error and success states in login flow', async () => {
    render(<Login />);

    // Step 1: Submit with empty email
    fireEvent.click(screen.getByRole('button', { name: /fortsätt/i }));
    await waitFor(() => {
      expect(screen.getByText('E-post krävs')).toBeInTheDocument();
    }, { timeout: 1500 });

    // Step 2: Enter valid email and submit
    fireEvent.change(screen.getByPlaceholderText('E-post'), { target: { value: 'integration@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: /fortsätt/i }));
    await waitFor(() => {
      expect(window.alert).toHaveBeenCalledWith('Login simulated for: integration@example.com');
    }, { timeout: 1500 });
    // Error message should be gone
    expect(screen.queryByText('E-post krävs')).not.toBeInTheDocument();
  });
});
