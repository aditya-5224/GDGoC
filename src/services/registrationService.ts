import { client } from '../api/client';
import { EventRegistration } from '../types';

export const registrationService = {
  /**
   * Fetches all event registrations
   */
  async getRegistrations(): Promise<EventRegistration[]> {
    return client.get<EventRegistration[]>('/api/registrations');
  },

  /**
   * Registers a user for a specific event
   */
  async register(eventId: string, userId: string): Promise<EventRegistration> {
    return client.post<EventRegistration>('/api/registrations', { eventId, userId, action: 'REGISTER' });
  },

  /**
   * Cancels a user's registration for a specific event
   */
  async cancel(eventId: string, userId: string): Promise<{ success: boolean; status: 'CANCELLED' }> {
    return client.post<{ success: boolean; status: 'CANCELLED' }>('/api/registrations', { eventId, userId, action: 'CANCEL' });
  }
};
