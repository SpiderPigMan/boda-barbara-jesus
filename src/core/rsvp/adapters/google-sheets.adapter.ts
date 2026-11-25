import { google, sheets_v4 } from 'googleapis';
import { IGuestRepository } from '../repository.interface';
import {
  AttendanceStatus,
  GuestRecord,
  GuestSearchQuery,
  MenuType,
  RsvpSubmissionPayload,
  RsvpUpdateResult,
} from '../types';

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function parseAttendance(raw?: string): AttendanceStatus {
  const normalized = (raw || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();

  if (normalized === 'si' || normalized === 'confirmado' || normalized === 'yes') {
    return 'sí';
  }
  if (normalized === 'no') {
    return 'no';
  }
  return 'PENDIENTE';
}

function parseMenu(raw?: string): MenuType {
  const normalized = (raw || '').trim().toLowerCase();
  return normalized === 'niño' || normalized === 'nino' ? 'niño' : 'adulto';
}

export class GoogleSheetsGuestAdapter implements IGuestRepository {
  private sheetsClient: sheets_v4.Sheets | null = null;

  private get sheetId(): string {
    const id = process.env.GOOGLE_SHEET_ID;
    if (!id) throw new Error('GOOGLE_SHEET_ID is not configured');
    return id;
  }

  private get tabName(): string {
    return process.env.GOOGLE_SHEET_TAB_NAME || 'Invitados';
  }

  private getClient(): sheets_v4.Sheets {
    if (this.sheetsClient) return this.sheetsClient;

    const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');

    if (!clientEmail || !privateKey) {
      throw new Error('Google Service Account credentials are missing');
    }

    const auth = new google.auth.JWT({
      email: clientEmail,
      key: privateKey,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    this.sheetsClient = google.sheets({ version: 'v4', auth });
    return this.sheetsClient;
  }

  private async fetchAllRows(): Promise<GuestRecord[]> {
    const sheets = this.getClient();
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: this.sheetId,
      range: `${this.tabName}!A2:H`,
    });

    const rows = response.data.values || [];

    return rows
      .map((row, index): GuestRecord => {
        const rowNumber = index + 2; // Fila 1 reservada para cabeceras
        const parsedId = Number(row[0]);

        return {
          id: Number.isFinite(parsedId) && parsedId >= 2 ? parsedId : rowNumber,
          nombre: (row[1] || '').toString().trim(),
          apellidos: (row[2] || '').toString().trim(),
          asistencia: parseAttendance(row[3]?.toString()),
          alergias: (row[4] || '').toString().trim(),
          comentarios: (row[5] || '').toString().trim(),
          menu: parseMenu(row[6]?.toString()),
          fechaRespuesta: (row[7] || '').toString().trim(),
        };
      })
      .filter((guest) => guest.nombre.length > 0);
  }

  async searchGuests(query: GuestSearchQuery): Promise<GuestRecord[]> {
    const allGuests = await this.fetchAllRows();
    const targetNombre = normalizeText(query.nombre);
    const targetApellidos = normalizeText(query.apellidos || '');

    return allGuests.filter((guest) => {
      const guestNombre = normalizeText(guest.nombre);
      const guestApellidos = normalizeText(guest.apellidos);

      const matchesNombre = guestNombre.includes(targetNombre);
      const matchesApellidos =
        targetApellidos.length === 0 || guestApellidos.includes(targetApellidos);

      return matchesNombre && matchesApellidos;
    });
  }

  async findById(id: number): Promise<GuestRecord | null> {
    const allGuests = await this.fetchAllRows();
    return allGuests.find((guest) => guest.id === id) || null;
  }

  async updateGuestRsvp(payload: RsvpSubmissionPayload): Promise<RsvpUpdateResult> {
    const existingGuest = await this.findById(payload.id);
    if (!existingGuest) {
      throw new Error(`Invitado con fila/id ${payload.id} no encontrado`);
    }

    const isUpdate = existingGuest.asistencia !== 'PENDIENTE';
    const timestamp = new Date().toLocaleString('es-ES', {
      timeZone: 'Europe/Madrid',
      dateStyle: 'short',
      timeStyle: 'medium',
    });

    const updatedGuest: GuestRecord = {
      ...existingGuest,
      asistencia: payload.asistencia,
      alergias: payload.alergias,
      comentarios: payload.comentarios,
      menu: payload.menu,
      fechaRespuesta: timestamp,
    };

    const sheets = this.getClient();
    // Actualizamos columnas D:H (asistencia, alergias, comentarios, menú, fecha_respuesta)
    await sheets.spreadsheets.values.update({
      spreadsheetId: this.sheetId,
      range: `${this.tabName}!D${existingGuest.id}:H${existingGuest.id}`,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [
          [
            updatedGuest.asistencia,
            updatedGuest.alergias,
            updatedGuest.comentarios,
            updatedGuest.menu,
            updatedGuest.fechaRespuesta,
          ],
        ],
      },
    });

    return {
      guest: updatedGuest,
      isUpdate,
      previousStatus: existingGuest.asistencia,
    };
  }
}