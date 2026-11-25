import { z } from 'zod';

export const guestSearchSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(4, 'Introduce al menos 4 caracteres del nombre para buscar'),
  apellidos: z.string().trim().optional().default(''),
});

export const rsvpSubmissionSchema = z.object({
  id: z.number().int().min(2, 'Identificador de invitado no válido'),
  asistencia: z.enum(['sí', 'no'], {
    message: 'Debes seleccionar si asistirás o no',
  }),
  alergias: z.string().trim().max(500, 'Máximo 500 caracteres').default(''),
  comentarios: z.string().trim().max(800, 'Máximo 800 caracteres').default(''),
  menu: z.enum(['adulto', 'niño']).default('adulto'),
});

export type GuestSearchInput = z.infer<typeof guestSearchSchema>;
export type RsvpSubmissionInput = z.infer<typeof rsvpSubmissionSchema>;