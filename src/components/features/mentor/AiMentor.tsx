import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Terminal, Send, Award } from 'lucide-react';
import { User } from '../../../types';
import { aiService, ChatHistoryItem } from '../../../services/aiService';

interface AiMentorProps {
  currentUser: User;
  onShowToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export const BADGES = [
  { id: 'b1', name: 'First Milestone', description: 'Attended your first GDGoC Nexus event.', icon: 'Award', points: 100 },
  { id: 'b2', name: 'AI Pioneer', description: 'Participated in a Generative AI Bootcamp.', icon: 'Sparkles', points: 200 },
  { id: 'b3', name: 'Flutter Nomad', description: 'Completed a Flutter development session.', icon: 'Smartphone', points: 150 },
  { id: 'b4', name: 'Cloud Cadet', description: 'Registered for a Cloud & Firebase workshop.', icon: 'Cloud', points: 200 },
  { id: 'b5', name: 'Code Champion', description: 'Contributed 10+ resource links or notes.', icon: 'GitBranch', points: 300 }
];

export default function AiMentor({ currentUser, onShowToast }: AiMentorProps) {
  const [chatMessage, setChatMessage] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatHistoryItem[]>([
    { senderRole: 'AI', content: "Hello! I am your GDG on Campus Advisor. Ask me anything about Google Cloud Associate Engineer certifications, Flutter animation canvases, or the ideal software engineer roadmap!" }
  ]);

  const handleSend = async (textToSend?: string) => {
    const message = (textToSend || chatMessage).trim();
    if (!message) return;

    if (!textToSend) {
      setChatMessage('');
    }

    setChatHistory(prev => [...prev, { senderRole: 'USER', content: message }]);
    setIsAiLoading(true);

    try {
      const response = await aiService.promptMentor(currentUser.id, message, chatHistory.slice(-4));
      setChatHistory(prev => [...prev, { senderRole: 'AI', content: response.content }]);
    } catch (err) {
      setChatHistory(prev => [
        ...prev, 
        { 
          senderRole: 'AI', 
          content: `Fallback Advisor: Designing for GCP requires choosing between serverless (Cloud Run) or container orchestration (GKE). To help you study for the GCP Certification, let's explore ${message.toLowerCase().includes('roadmap') ? 'Google Cloud Developer Roadmaps' : 'cloud architecture patterns'}!` 
        }
      ]);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* LEFT COLUMN: CHAT WINDOW */}
      <div className="lg:col-span-2 border border-white/5 bg-[#0F0F11] rounded-2xl p-6 flex flex-col justify-between h-[620px]">
        
        {/* CHAT HEADER */}
        <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/20">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm text-white">AI study Advisor</h3>
              <p className="text-[10px] text-gray-500 font-mono">Powered by Google Gemini | Active session</p>
            </div>
          </div>
          
          <div className="text-[10px] text-emerald-400 font-mono bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/10">
            ● AI Online
          </div>
        </div>

        {/* CHAT BUBBLES STREAM */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4 scrollbar-thin">
          {chatHistory.map((item, index) => {
            const isUser = item.senderRole === 'USER';
            return (
              <div key={index} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-4 rounded-2xl max-w-md text-xs leading-relaxed ${
                  isUser 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-[#18181B] border border-white/5 text-gray-100 rounded-tl-none'
                }`}>
                  <p className="whitespace-pre-line">{item.content}</p>
                </div>
              </div>
            );
          })}

          {isAiLoading && (
            <div className="flex justify-start">
              <div className="p-4 rounded-2xl bg-[#18181B] border border-white/5 text-gray-500 text-xs rounded-tl-none flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span>Advisor is synthesizing answer...</span>
              </div>
            </div>
          )}
        </div>

        {/* MENTOR SUGGESTION CHIPS */}
        <div className="border-t border-white/5 pt-4">
          <div className="flex flex-wrap gap-2 mb-3.5">
            {[
              "Explain Google Cloud Run containerization",
              "How can I prepare for Associate Cloud Engineer exam?",
              "What is Flutter CustomPainter canvas?"
            ].map((chip, idx) => (
              <button
                key={idx}
                disabled={isAiLoading}
                onClick={() => handleSend(chip)}
                className="text-[10px] font-semibold text-gray-400 bg-white/[0.02] border border-white/5 hover:text-white hover:bg-white/5 rounded-xl px-3.5 py-1.5 transition-all text-left cursor-pointer disabled:opacity-50"
              >
                💡 {chip}
              </button>
            ))}
          </div>

          {/* INPUT FORM ZONE */}
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="Ask a question about GCP architecture, Firebase sessions, or Study roadmaps..."
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              disabled={isAiLoading}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSend();
              }}
              className="flex-1 p-3.5 rounded-xl border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-blue-600 disabled:opacity-50"
            />
            <button 
              onClick={() => handleSend()}
              disabled={isAiLoading}
              className="px-5 bg-blue-600 hover:bg-blue-500 text-xs text-white font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN SIDEBAR */}
      <div className="space-y-6">
        {/* CHECKLIST */}
        <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01]">
          <h3 className="font-display font-bold text-sm text-white mb-3">AI Suggestions Checklist</h3>
          <p className="text-[10px] text-gray-400 leading-relaxed">
            Based on your active attendance score, the AI Agent has highlighted these certification modules and upcoming hackathons:
          </p>

          <div className="mt-4 space-y-3 text-xs">
            <div className="p-3 bg-blue-500/5 rounded-xl border border-blue-500/10">
              <span className="text-[9px] font-mono font-bold text-blue-400">#1 GOOGLE CLOUD ASSIGNMENT</span>
              <h4 className="font-bold text-white mt-1">Containerize standard Express templates</h4>
              <p className="text-[10px] text-gray-400 mt-1">Deploy utilizing Docker inside Google Cloud Run instances.</p>
            </div>

            <div className="p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/10">
              <span className="text-[9px] font-mono font-bold text-emerald-400">#2 FLUTTER ANIMATION CHALLENGE</span>
              <h4 className="font-bold text-white mt-1">CustomPainter Particles Canvas</h4>
              <p className="text-[10px] text-gray-400 mt-1">Unlock high-fidelity fluid custom designs using Dart.</p>
            </div>
          </div>
        </div>

        {/* UNLOCKED BADGES COFFERS */}
        <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] text-xs">
          <h3 className="font-display font-semibold text-white mb-2">My Unlocked Badges</h3>
          <div className="grid grid-cols-2 gap-3 mt-4">
            {BADGES.map(badge => {
              const hasBadge = currentUser.badges.includes(badge.id);
              return (
                <div key={badge.id} className={`p-2.5 rounded-xl border text-center transition-all ${
                  hasBadge 
                    ? 'bg-blue-600/10 border-blue-500/30' 
                    : 'bg-white/[0.01] border-white/5 opacity-40'
                }`}>
                  <Award className={`w-5 h-5 mx-auto ${hasBadge ? 'text-blue-400' : 'text-gray-600'}`} />
                  <h4 className="font-bold text-[10px] text-white mt-1.5">{badge.name}</h4>
                  <span className="text-[8px] text-gray-500 block mt-0.5">+{badge.points} XP</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
}
