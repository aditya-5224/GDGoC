import { client } from '../api/client';
import { LearningRoadmap } from '../types';

export const roadmapService = {
  /**
   * Fetches active learning paths for a specific user ID
   */
  async getRoadmap(userId: string): Promise<LearningRoadmap | null> {
    return client.get<LearningRoadmap | null>(`/api/roadmaps?userId=${userId}`);
  },

  /**
   * Updates progress of a specific node checklist milestone
   */
  async updateNodeStatus(nodeId: string, userId: string, status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED'): Promise<LearningRoadmap> {
    return client.put<LearningRoadmap>(`/api/roadmaps/nodes/${nodeId}`, { userId, status });
  }
};
