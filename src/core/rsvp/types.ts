export type AttendanceStatus = 'PENDIENTE' | 'sí' | 'no';
export type MenuType = 'adulto' | 'niño';

export interface GuestRecord {
  id: number; // Número de fila en Google Sheets (ej. fila 2, 3...)
  nombre: string;
  apellidos: string;
  asistencia: AttendanceStatus;
  alergias: string;
  comentarios: string;
  menu: MenuType;
  fechaRespuesta: string;
}

export interface GuestSearchQuery {
  nombre: string;
  apellidos?: string;
}

export interface RsvpSubmissionPayload {
  id: number;
  asistencia: 'sí' | 'no';
  alergias: string;
  comentarios: string;
  menu: MenuType;
}

export interface RsvpUpdateResult {
  guest: GuestRecord;
  isUpdate: boolean;
  previousStatus?: AttendanceStatus;
}