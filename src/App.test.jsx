import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App', () => {
  it('shows the heading', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /welcome to my react app/i })
    ).toBeInTheDocument();
  });

  it('counts clicks', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button'));
    expect(screen.getByRole('button'))
      .toHaveTextContent(/clicked 1 times/i);
  });
});
