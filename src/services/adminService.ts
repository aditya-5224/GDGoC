import { client } from '../api/client';
import { User, ActivityLog, AuditLog } from '../types';

export interface AdminLogsResponse {
  activityLogs: ActivityLog[];
  auditLogs: AuditLog[];
}

export const adminService = {
  /**
   * Fetches unified activity and security audit compliance logs
   */
  async getLogs(): Promise<AdminLogsResponse> {
    return client.get<AdminLogsResponse>('/api/admin/logs');
  },

  /**
   * Modifies a user's role or contribution points profile
   */
  async updateUserProfile(id: string, profileData: Partial<User>): Promise<User> {
    return client.put<User>(`/api/admin/users/${id}`, profileData);
  }
};
