import {
  GuestRecord,
  GuestSearchQuery,
  RsvpSubmissionPayload,
  RsvpUpdateResult,
} from './types';

export interface IGuestRepository {
  searchGuests(query: GuestSearchQuery): Promise<GuestRecord[]>;
  findById(id: number): Promise<GuestRecord | null>;
  updateGuestRsvp(payload: RsvpSubmissionPayload): Promise<RsvpUpdateResult>;
}