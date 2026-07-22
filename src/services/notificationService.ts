import { client } from '../api/client';
import { Notification } from '../types';

export const notificationService = {
  /**
   * Fetches pending notifications for a specific user ID
   */
  async getNotifications(userId: string): Promise<Notification[]> {
    return client.get<Notification[]>(`/api/notifications?userId=${userId}`);
  },

  /**
   * Marks all notifications as read for a specific user ID
   */
  async markRead(userId: string): Promise<{ success: boolean }> {
    return client.post<{ success: boolean }>('/api/notifications/read', { userId });
  }
};
