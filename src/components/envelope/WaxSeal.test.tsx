import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { WaxSeal } from './WaxSeal';

describe('WaxSeal Component', () => {
  it('renders the accessible button with initials B and J', () => {
    render(<WaxSeal onClick={vi.fn()} />);

    const button = screen.getByRole('button', {
      name: /abrir invitación de boda de bárbara y jesús/i,
    });

    expect(button).toBeInTheDocument();
    expect(screen.getByText('B')).toBeInTheDocument();
    expect(screen.getByText('J')).toBeInTheDocument();
  });

  it('invokes onClick handler when clicked', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<WaxSeal onClick={handleClick} />);

    const button = screen.getByRole('button', {
      name: /abrir invitación de boda/i,
    });
    await user.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('prevents interaction when disabled during envelope opening animation', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<WaxSeal onClick={handleClick} disabled />);

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();

    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });
});