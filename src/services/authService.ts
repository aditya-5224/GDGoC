import { client } from '../api/client';
import { User, UserRole } from '../types';

export interface SessionResponse {
  user: User;
  allUsers: User[];
}

export const authService = {
  /**
   * Fetches active session user based on current simulation role context
   */
  async getSession(role: UserRole = 'STUDENT'): Promise<SessionResponse> {
    return client.get<SessionResponse>(`/api/auth/session?role=${role}`);
  }
};
