import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { RsvpModal } from './RsvpModal';
import { ASSETS_MANIFEST } from '@/config/assets.manifest';

describe('RsvpModal Component', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('enforces minimum 4 characters on nombre input before enabling search', async () => {
    const user = userEvent.setup();
    render(<RsvpModal isOpen onClose={vi.fn()} />);

    const nombreInput = screen.getByLabelText(/nombre \*/i);
    const searchButton = screen.getByRole('button', { name: /buscar mi nombre/i });

    expect(searchButton).toBeDisabled();

    await user.type(nombreInput, 'Jes');
    expect(searchButton).toBeDisabled();

    await user.type(nombreInput, 'ús');
    expect(searchButton).toBeEnabled();
  });

  it('warns user if attendance was already confirmed and preloads saved data on edit', async () => {
    const user = userEvent.setup();

    vi.spyOn(global, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        guests: [
          {
            id: 5,
            nombre: 'Jesús',
            apellidos: 'López',
            asistencia: 'sí',
            alergias: 'Intolerancia a la lactosa',
            comentarios: 'Llegaremos a las 12:45',
            menu: 'niño',
            fechaRespuesta: '20/11/2026',
          },
        ],
      }),
    } as Response);

    render(<RsvpModal isOpen onClose={vi.fn()} />);

    await user.type(screen.getByLabelText(/nombre \*/i), 'Jesús');
    await user.click(screen.getByRole('button', { name: /buscar mi nombre/i }));

    const resultButton = await screen.findByRole('button', { name: /Jesús López/i });
    await user.click(resultButton);

    // Verifica el aviso de confirmación previa y el resumen de datos guardados
    expect(screen.getByText(/ya habías confirmado/i)).toBeInTheDocument();
    expect(screen.getByText(/Intolerancia a la lactosa/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /sí, modificar confirmación/i }));

    // Verifica que los campos del formulario se precargan con la información de la tabla
    const menuSelect = screen.getByLabelText(/tipo de menú/i) as HTMLSelectElement;
    const alergiasInput = screen.getByLabelText(/alergias/i) as HTMLInputElement;
    const comentariosInput = screen.getByLabelText(/comentarios/i) as HTMLTextAreaElement;

    expect(menuSelect.value).toBe('niño');
    expect(alergiasInput.value).toBe('Intolerancia a la lactosa');
    expect(comentariosInput.value).toBe('Llegaremos a las 12:45');
    expect(screen.getByText(ASSETS_MANIFEST.rsvp.deadlineText)).toBeInTheDocument();
  });
});