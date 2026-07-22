import { client } from '../api/client';
import { KnowledgeDocument } from '../types';

export const knowledgeService = {
  /**
   * Fetches indexed resource files
   */
  async getDocs(): Promise<KnowledgeDocument[]> {
    return client.get<KnowledgeDocument[]>('/api/knowledge/docs');
  },

  /**
   * Submits a newly uploaded document resource to the Hub
   */
  async uploadDoc(docData: { title: string; fileName: string; fileSize?: string; mimeType?: string; uploadedBy?: string }): Promise<KnowledgeDocument> {
    return client.post<KnowledgeDocument>('/api/knowledge/docs', docData);
  },

  /**
   * Deletes a document resource
   */
  async deleteDoc(id: string): Promise<{ success: boolean }> {
    return client.delete<{ success: boolean }>(`/api/knowledge/docs/${id}`);
  }
};
