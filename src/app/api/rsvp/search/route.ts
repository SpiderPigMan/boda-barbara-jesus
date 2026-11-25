import { NextRequest, NextResponse } from 'next/server';
import { guestSearchSchema } from '@/core/rsvp/validation';
import { GoogleSheetsGuestAdapter } from '@/core/rsvp/adapters/google-sheets.adapter';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rawQuery = {
    nombre: searchParams.get('nombre') || '',
    apellidos: searchParams.get('apellidos') || '',
  };

  const parsed = guestSearchSchema.safeParse(rawQuery);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Parámetros de búsqueda no válidos' },
      { status: 400 }
    );
  }

  try {
    const repository = new GoogleSheetsGuestAdapter();
    const guests = await repository.searchGuests(parsed.data);

    return NextResponse.json({ guests }, { status: 200 });
  } catch (err) {
    console.error('Error searching guests in Google Sheets:', err);
    return NextResponse.json(
      { error: 'No se pudo consultar la lista de invitados en este momento' },
      { status: 500 }
    );
  }
}