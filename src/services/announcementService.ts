import { client } from '../api/client';
import { Announcement } from '../types';

export const announcementService = {
  /**
   * Fetches community announcements
   */
  async getAnnouncements(): Promise<Announcement[]> {
    return client.get<Announcement[]>('/api/announcements');
  },

  /**
   * Publishes a new announcement (organizers/admins only)
   */
  async publish(announcementData: Omit<Announcement, 'id' | 'createdAt'>): Promise<Announcement> {
    return client.post<Announcement>('/api/announcements', announcementData);
  }
};
