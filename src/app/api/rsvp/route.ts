import { NextRequest, NextResponse } from 'next/server';
import { rsvpSubmissionSchema } from '@/core/rsvp/validation';
import { GoogleSheetsGuestAdapter } from '@/core/rsvp/adapters/google-sheets.adapter';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = rsvpSubmissionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Datos del formulario no válidos' },
        { status: 400 }
      );
    }

    const repository = new GoogleSheetsGuestAdapter();
    const updateResult = await repository.updateGuestRsvp(parsed.data);

    return NextResponse.json(
      {
        message: updateResult.isUpdate
          ? 'Tu respuesta ha sido actualizada correctamente'
          : 'Confirmación registrada correctamente',
        result: updateResult,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('Error processing RSVP submission:', err);
    return NextResponse.json(
      { error: 'Ocurrió un error al guardar tu confirmación. Inténtalo de nuevo.' },
      { status: 500 }
    );
  }
}