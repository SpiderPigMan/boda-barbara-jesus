import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { EnvelopeOverlay } from './EnvelopeOverlay';

describe('EnvelopeOverlay Component', () => {
  it('locks body scroll while closed and triggers onOpenStart on seal click', async () => {
    const user = userEvent.setup();
    const handleOpenStart = vi.fn();
    const handleOpenComplete = vi.fn();

    render(
      <EnvelopeOverlay
        onOpenStart={handleOpenStart}
        onOpenComplete={handleOpenComplete}
      />
    );

    expect(document.body.style.overflow).toBe('hidden');
    expect(screen.getByTestId('envelope-overlay')).toBeInTheDocument();

    const sealButton = screen.getByRole('button', {
      name: /abrir invitación de boda/i,
    });
    await user.click(sealButton);

    expect(handleOpenStart).toHaveBeenCalledTimes(1);
    expect(sealButton).toBeDisabled();
  });
});