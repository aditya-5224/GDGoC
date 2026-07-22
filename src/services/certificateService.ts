import { client } from '../api/client';
import { Certificate } from '../types';

export const certificateService = {
  /**
   * Fetches all issued credentials
   */
  async getCertificates(): Promise<Certificate[]> {
    return client.get<Certificate[]>('/api/certificates');
  },

  /**
   * Verifies a certificate signature hash by its unique ID
   */
  async verify(id: string): Promise<{ verified: boolean; certificate?: Certificate; error?: string }> {
    return client.get<{ verified: boolean; certificate?: Certificate; error?: string }>(`/api/certificates/verify/${id}`);
  }
};
