import { client } from '../api/client';

export interface ChatHistoryItem {
  senderRole: 'USER' | 'AI';
  content: string;
}

export interface RagResponse {
  answer: string;
  chunks: Array<{
    source: string;
    confidenceScore: number;
    text: string;
  }>;
  confidenceScore: number;
}

export interface GeneratedEventBlueprint {
  title: string;
  description: string;
  category: string;
  difficulty: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  suggestedDuration: string;
  agenda: Array<{ time: string; title: string; details: string }>;
  checklist: string[];
  socialMediaCaption: string;
  emailTemplate: string;
  sponsors: string[];
  speakerQuestions: string[];
  budgetSuggestions: string;
}

export const aiService = {
  /**
   * Prompts the personal AI Study Mentor
   */
  async promptMentor(userId: string, message: string, history: ChatHistoryItem[]): Promise<{ content: string }> {
    return client.post<{ content: string }>('/api/mentor', { userId, message, history });
  },

  /**
   * Queries the Knowledge Base using the RAG Engine
   */
  async queryKnowledgeBase(query: string): Promise<RagResponse> {
    return client.post<RagResponse>('/api/knowledge/query', { query });
  },

  /**
   * Generates a structural event blueprint from an organizer prompt
   */
  async generateEventBlueprint(prompt: string): Promise<GeneratedEventBlueprint> {
    return client.post<GeneratedEventBlueprint>('/api/organizer/ai-generate', { prompt });
  }
};
