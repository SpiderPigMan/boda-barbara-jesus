import { NextRequest } from 'next/server';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { GET as searchGet } from './search/route';
import { POST as submitPost } from './route';

const mockSearchGuests = vi.fn();
const mockUpdateGuestRsvp = vi.fn();

vi.mock('@/core/rsvp/adapters/google-sheets.adapter', () => ({
  GoogleSheetsGuestAdapter: vi.fn().mockImplementation(function () {
    return {
      searchGuests: mockSearchGuests,
      updateGuestRsvp: mockUpdateGuestRsvp,
    };
  }),
}));

describe('RSVP Backend API Routes', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('rejects search queries when nombre has fewer than 4 characters', async () => {
    const req = new NextRequest('http://localhost:3000/api/rsvp/search?nombre=Ana');
    const res = await searchGet(req);
    const body = await res.json();

    expect(res.status).toBe(400);
    expect(body.error).toMatch(/4 caracteres/i);
    expect(mockSearchGuests).not.toHaveBeenCalled();
  });

  it('returns matching guests when nombre has at least 4 characters', async () => {
    mockSearchGuests.mockResolvedValueOnce([
      {
        id: 2,
        nombre: 'Bárbara',
        apellidos: 'García',
        asistencia: 'PENDIENTE',
        alergias: '',
        comentarios: '',
        menu: 'adulto',
        fechaRespuesta: '',
      },
    ]);

    const req = new NextRequest(
      'http://localhost:3000/api/rsvp/search?nombre=Bárbara&apellidos=García'
    );
    const res = await searchGet(req);
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.guests).toHaveLength(1);
    expect(body.guests[0].nombre).toBe('Bárbara');
  });

  it('updates Google Sheets row on valid POST submission', async () => {
    const fakeResult = {
      guest: {
        id: 2,
        nombre: 'Bárbara',
        apellidos: 'García',
        asistencia: 'sí',
        alergias: 'Sin gluten',
        comentarios: 'Mesa cerca de amigos',
        menu: 'adulto',
        fechaRespuesta: '25/11/2026 10:00:00',
      },
      isUpdate: false,
      previousStatus: 'PENDIENTE',
    };

    mockUpdateGuestRsvp.mockResolvedValueOnce(fakeResult);

    const req = new NextRequest('http://localhost:3000/api/rsvp', {
      method: 'POST',
      body: JSON.stringify({
        id: 2,
        asistencia: 'sí',
        alergias: 'Sin gluten',
        comentarios: 'Mesa cerca de amigos',
        menu: 'adulto',
      }),
    });

    const res = await submitPost(req);
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(mockUpdateGuestRsvp).toHaveBeenCalledTimes(1);
    expect(body.message).toMatch(/registrada correctamente/i);
  });
});