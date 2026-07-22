import { client } from '../api/client';
import { Attendance } from '../types';

export const attendanceService = {
  /**
   * Fetches the complete attendance log
   */
  async getAttendance(): Promise<Attendance[]> {
    return client.get<Attendance[]>('/api/attendance');
  },

  /**
   * Submits an attendance code with simulated geo-coordinates
   */
  async checkIn(eventId: string, userId: string, code: string, lat?: number, lon?: number): Promise<{ success: boolean; attendance: Attendance }> {
    return client.post<{ success: boolean; attendance: Attendance }>('/api/attendance/checkin', {
      eventId,
      userId,
      code,
      latitude: lat,
      longitude: lon
    });
  }
};
