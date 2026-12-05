import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { EventDetailsSection } from './EventDetailsSection';
import { LocationSection } from './LocationSection';
import { WedShootsSection } from './WedShootsSection';

describe('Invitation Main Sections', () => {
  it('renders couple names, Tierra Media quote, date, and triggers RSVP callback', async () => {
    const user = userEvent.setup();
    const handleOpenRsvp = vi.fn();

    render(<EventDetailsSection onOpenRsvp={handleOpenRsvp} />);

    expect(screen.getByText(/Bárbara/i)).toBeInTheDocument();
    expect(screen.getByText(/Jesús/i)).toBeInTheDocument();
    expect(screen.getByText(/Tierra Media/i)).toBeInTheDocument();
    expect(screen.getByText(/06/)).toBeInTheDocument();
    expect(screen.getByText(/Marzo/i)).toBeInTheDocument();
    expect(screen.getByText(/13:00 H/i)).toBeInTheDocument();

    const rsvpButton = screen.getByRole('button', { name: /confirmar asistencia/i });
    await user.click(rsvpButton);

    expect(handleOpenRsvp).toHaveBeenCalledTimes(1);
  });

  it('renders venue address and clickable Google Maps link', () => {
    render(<LocationSection />);

    expect(
      screen.getByRole('heading', { name: /Finca Jardín de Acadi/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Camino de Batres, 7/i)).toBeInTheDocument();
    expect(screen.getByText(/Cubas de la Sagra, Madrid/i)).toBeInTheDocument();

    const mapsLink = screen.getByRole('link', {
      name: /abrir ubicación de finca jardín de acadi en google maps/i,
    });
    expect(mapsLink).toHaveAttribute('target', '_blank');
    expect(mapsLink.getAttribute('href')).toContain('google.com/maps');
  });

  it('renders WedShoots album link, QR code SVG, and download button', () => {
    const { container } = render(<WedShootsSection />);

    const albumLink = screen.getByRole('link', { name: /Accede a nuestro álbum desde el móvil/i });
    expect(albumLink).toHaveAttribute('target', '_blank');

    expect(
      screen.getByRole('button', { name: /Escanea el QR para descargar la app de WebShoots/i })
    ).toBeInTheDocument();

    // Verifica que QRCodeSVG ha renderizado el elemento vectorial
    const qrSvg = container.querySelector('svg[height="168"][width="168"]');
    expect(qrSvg).toBeInTheDocument();
  });
});