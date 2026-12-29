import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import LoginPage from './LoginPage';

afterEach(cleanup); // clear the screen after each test

// Draws the login page with a fake login function
function setup() {
  const login = vi.fn(); // records whether it was called
  render(
    <AuthContext.Provider value={{ login }}>
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    </AuthContext.Provider>
  );
  return login;
}

test('shows an error when the field is empty', async () => {
  const login = setup();
  await userEvent.click(screen.getByRole('button', { name: 'Login' }));
  expect(screen.getByRole('alert').textContent).toBe('Phone number is required');
  expect(login).not.toHaveBeenCalled();
});

test('logs in with the valid number', async () => {
  const login = setup();
  await userEvent.type(screen.getByLabelText('Phone number'), '+254712345678');
  await userEvent.click(screen.getByRole('button', { name: 'Login' }));
  expect(login).toHaveBeenCalled();
});