
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Login from './Login';

beforeAll(() => {
  // Mock window.alert for all tests
  window.alert = jest.fn();
});

describe('Login component', () => {
  // Test: Renders the login form UI
  // Steps: Render the component and check for main elements
  it('renders the login form', () => {
    render(<Login />);
    expect(screen.getByText('Logga in')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('E-post')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /fortsätt/i })).toBeInTheDocument();
  });

  // Test: Shows error if email is empty on submit
  // Steps: Render, click submit, wait for loading to finish, then check for error message
  it('shows error if email is empty on submit', async () => {
    render(<Login />);
    const button = screen.getByRole('button', { name: /fortsätt/i });
    fireEvent.click(button);
    // Wait for loading to finish (button enabled again)
    await waitFor(() => expect(button).not.toBeDisabled(), { timeout: 1500 });
    // Now check for the error message
    expect(screen.getByText('E-post krävs')).toBeInTheDocument();
  });

  // Test: Accepts email input and clears error
  // Steps: Enter email, submit, check error is gone
  it('accepts email input and clears error', async () => {
    render(<Login />);
    const input = screen.getByPlaceholderText('E-post');
    fireEvent.change(input, { target: { value: 'test@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: /fortsätt/i }));
    await waitFor(() => {
      expect(screen.queryByText('E-post krävs')).not.toBeInTheDocument();
    });
  });

  // Test: Shows loading state on submit and calls alert
  // Steps: Enter email, submit, check button disabled, wait, check enabled, check alert
  it('shows loading state on submit', async () => {
    render(<Login />);
    const input = screen.getByPlaceholderText('E-post');
    fireEvent.change(input, { target: { value: 'test@example.com' } });
    const button = screen.getByRole('button', { name: /fortsätt/i });
    fireEvent.click(button);
    expect(button).toBeDisabled();
    await waitFor(() => {
      expect(button).not.toBeDisabled();
    }, { timeout: 1500 });
    expect(window.alert).toHaveBeenCalledWith('Login simulated for: test@example.com');
  });

  // Test: Renders the "Logga in med shop" button
  // Steps: Render and check for the button
  it('renders the "Logga in med shop" button', () => {
    render(<Login />);
    expect(screen.getByRole('button', { name: /logga in med shop/i })).toBeInTheDocument();
  });
});
