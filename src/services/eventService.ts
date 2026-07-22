import { client } from '../api/client';
import { Event } from '../types';

export const eventService = {
  /**
   * Fetches the complete list of events/workshops
   */
  async getEvents(): Promise<Event[]> {
    return client.get<Event[]>('/api/events');
  },

  /**
   * Creates a new event/workshop
   */
  async createEvent(eventData: Omit<Event, 'id' | 'status'>): Promise<Event> {
    return client.post<Event>('/api/events', eventData);
  },

  /**
   * Updates existing event details
   */
  async updateEvent(id: string, eventData: Partial<Event>): Promise<Event> {
    return client.put<Event>(`/api/events/${id}`, eventData);
  },

  /**
   * Removes an event (and cascade deletes associate logs on server)
   */
  async deleteEvent(id: string): Promise<{ success: boolean; message: string }> {
    return client.delete<{ success: boolean; message: string }>(`/api/events/${id}`);
  }
};
