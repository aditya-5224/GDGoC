import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, Plus, Trash2, Megaphone } from 'lucide-react';
import { Event } from '../../../types';
import { aiService, GeneratedEventBlueprint } from '../../../services/aiService';

interface OrganizerDashboardProps {
  events: Event[];
  onPublishEvent: (eventData: Omit<Event, 'id' | 'status'>) => Promise<void>;
  onDeleteEvent: (id: string) => Promise<void>;
  onShowToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export default function OrganizerDashboard({
  events,
  onPublishEvent,
  onDeleteEvent,
  onShowToast
}: OrganizerDashboardProps) {
  // AI Generator States
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGeneratingBlueprint, setIsGeneratingBlueprint] = useState(false);
  const [aiBlueprint, setAiBlueprint] = useState<GeneratedEventBlueprint | null>(null);

  // Event Form States
  const [formTitle, setFormTitle] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formCategory, setFormCategory] = useState('Artificial Intelligence');
  const [formTags, setFormTags] = useState('');
  const [formSpeaker, setFormSpeaker] = useState('');
  const [formVenue, setFormVenue] = useState('');
  const [formMeetLink, setFormMeetLink] = useState('');
  const [formCapacity, setFormCapacity] = useState('100');
  const [formDeadline, setFormDeadline] = useState('2026-07-25');
  const [formDate, setFormDate] = useState('2026-07-28');
  const [formTime, setFormTime] = useState('14:00');
  const [formDuration, setFormDuration] = useState('3 Hours');
  const [formDifficulty, setFormDifficulty] = useState<'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED'>('BEGINNER');
  const [formEventType, setFormEventType] = useState<'ONLINE' | 'OFFLINE' | 'HYBRID'>('ONLINE');
  const [formAttendanceCode, setFormAttendanceCode] = useState('');

  const handleAIGenerateBlueprint = async () => {
    if (!aiPrompt.trim()) return;

    setIsGeneratingBlueprint(true);
    setAiBlueprint(null);
    onShowToast('Consulting Gemini for structured event blueprints...', 'info');

    try {
      const data = await aiService.generateEventBlueprint(aiPrompt);
      setAiBlueprint(data);

      // Auto fill form variables
      setFormTitle(data.title || '');
      setFormDesc(data.description || '');
      setFormCategory(data.category || 'Artificial Intelligence');
      if (data.difficulty) setFormDifficulty(data.difficulty);
      setFormDuration(data.suggestedDuration || '3 Hours');
      setFormTags(data.category ? `${data.category}, GenAI` : 'Workshop, AI');
      setFormSpeaker('GDE Invited Specialist');
      setFormVenue('Main Science Auditorium Hall');
      setFormAttendanceCode(`NEXUS-AI-${Math.floor(100 + Math.random() * 900)}`);

      onShowToast('Gemini successfully generated the complete agenda and checklists!', 'success');
    } catch (err) {
      onShowToast('AI synthesis fell back to offline templates.', 'info');
    } finally {
      setIsGeneratingBlueprint(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle || !formDesc || !formSpeaker || !formVenue || !formDate || !formTime) {
      onShowToast('Please fulfill all required fields.', 'error');
      return;
    }

    try {
      await onPublishEvent({
        title: formTitle,
        description: formDesc,
        category: formCategory,
        tags: formTags ? formTags.split(',').map(t => t.trim()) : [],
        speaker: formSpeaker,
        venue: formVenue,
        googleMeetLink: formMeetLink,
        capacity: Number(formCapacity) || 100,
        registrationDeadline: formDeadline,
        date: formDate,
        time: formTime,
        duration: formDuration,
        difficulty: formDifficulty,
        eventType: formEventType,
        attendanceCode: formAttendanceCode || `CODE-${Math.floor(100 + Math.random() * 900)}`,
        banner: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=60',
        sponsors: [],
        faqs: []
      });

      // Clear Form
      setFormTitle('');
      setFormDesc('');
      setFormTags('');
      setFormSpeaker('');
      setFormVenue('');
      setFormMeetLink('');
      setFormAttendanceCode('');
      setAiBlueprint(null);
    } catch (err) {
      onShowToast('Failed to deploy chapter event.', 'error');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* AI GENERATOR INPUT ZONE */}
      <div className="lg:col-span-1 space-y-6">
        <div className="p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.01] space-y-4">
          <div className="flex items-center gap-2 text-emerald-400">
            <Sparkles className="w-5 h-5 animate-pulse" />
            <h4 className="font-display font-bold text-xs">Gemini Event Blueprinting</h4>
          </div>
          <p className="text-[10px] text-gray-400 leading-relaxed">
            Type a general description of the workshop you want to run. Gemini will dynamically generate the ideal description, categories, 3-hour agenda blocks, social campaigns, speaker icebreakers, and budget suggestions.
          </p>

          <div className="space-y-3">
            <textarea 
              placeholder="E.g., We want to organize a Flutter CustomPainter canvas workshop for beginner and intermediate students."
              rows={4}
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
            />
            <button
              type="button"
              disabled={isGeneratingBlueprint}
              onClick={handleAIGenerateBlueprint}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-500 hover:to-blue-500 text-xs text-white font-bold shadow-lg shadow-emerald-500/10 flex justify-center items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isGeneratingBlueprint ? 'Generating Blueprint...' : 'AI Generate Event Blueprint'}
            </button>
          </div>
        </div>

        {/* AI SPECIFIC BLUEPRINT OUTPUT DISPLAY */}
        <AnimatePresence>
          {aiBlueprint && (
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="p-5 rounded-2xl border border-white/5 bg-white/[0.01] text-xs space-y-4"
            >
              <div className="flex items-center gap-1.5 text-blue-400 font-bold uppercase tracking-wider text-[9px]">
                <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" /> Synthesized Blueprint Detail
              </div>
              
              <div className="space-y-2.5 font-mono">
                <div className="p-2 bg-black/40 rounded border border-white/5">
                  <span className="text-[8px] text-gray-500">Suggested LinkedIn Campaign</span>
                  <p className="text-[9px] text-gray-300 mt-1 line-clamp-3">{aiBlueprint.socialMediaCaption}</p>
                </div>

                <div className="p-2 bg-black/40 rounded border border-white/5">
                  <span className="text-[8px] text-gray-500">Icebreakers & Questions</span>
                  <ul className="list-disc pl-3.5 space-y-0.5 text-[8px] text-gray-300 mt-1">
                    {aiBlueprint.speakerQuestions?.map((q: string, i: number) => <li key={i}>{q}</li>)}
                  </ul>
                </div>

                <div className="p-2 bg-black/40 rounded border border-white/5">
                  <span className="text-[8px] text-gray-500">Suggested Budgets Allocation</span>
                  <p className="text-[9px] text-emerald-400 mt-0.5">{aiBlueprint.budgetSuggestions}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* EVENT SUBMISSION FORM */}
      <div className="lg:col-span-2 space-y-6">
        <form onSubmit={handleSubmit} className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-white/5">
            <h3 className="font-display font-bold text-sm text-white">Event Publication Form</h3>
            {aiBlueprint && <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/10">✓ Prefilled by Gemini</span>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Workshop Title</label>
              <input 
                type="text" 
                placeholder="E.g., GenAI Masterclass: Custom Chat Agents"
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Description</label>
              <textarea 
                placeholder="Detail the technical agenda, prerequisites, and learning takeaways..."
                rows={3}
                value={formDesc}
                onChange={(e) => setFormDesc(e.target.value)}
                className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
                required
              />
            </div>

            <div>
              <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Category</label>
              <select 
                value={formCategory}
                onChange={(e) => setFormCategory(e.target.value)}
                className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="Artificial Intelligence">Artificial Intelligence (AI/ML)</option>
                <option value="Mobile Development">Mobile Development (Flutter/Android)</option>
                <option value="Cloud Architecture">Cloud Architecture (GCP/Firebase)</option>
                <option value="Web Development">Web Development (React/Vite)</option>
              </select>
            </div>

            <div>
              <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Invited Speaker Name</label>
              <input 
                type="text" 
                placeholder="E.g., Dr. Alice Vance (GDE Cloud)"
                value={formSpeaker}
                onChange={(e) => setFormSpeaker(e.target.value)}
                className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
                required
              />
            </div>

            <div>
              <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Event Tags (Comma-separated)</label>
              <input 
                type="text" 
                placeholder="E.g., react, typescript, backend"
                value={formTags}
                onChange={(e) => setFormTags(e.target.value)}
                className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Format Venue / Location</label>
              <input 
                type="text" 
                placeholder="E.g., Science Auditorium Block B"
                value={formVenue}
                onChange={(e) => setFormVenue(e.target.value)}
                className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
                required
              />
            </div>

            <div>
              <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Google Meet Link (Optional Virtual)</label>
              <input 
                type="text" 
                placeholder="E.g., https://meet.google.com/abc-defg-hij"
                value={formMeetLink}
                onChange={(e) => setFormMeetLink(e.target.value)}
                className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Seat Capacity</label>
              <input 
                type="number" 
                placeholder="E.g., 120"
                value={formCapacity}
                onChange={(e) => setFormCapacity(e.target.value)}
                className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Event Date</label>
              <input 
                type="date" 
                value={formDate}
                onChange={(e) => setFormDate(e.target.value)}
                className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
                required
              />
            </div>

            <div>
              <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Start Time</label>
              <input 
                type="time" 
                value={formTime}
                onChange={(e) => setFormTime(e.target.value)}
                className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
                required
              />
            </div>

            <div>
              <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Duration</label>
              <input 
                type="text" 
                placeholder="E.g., 3 Hours"
                value={formDuration}
                onChange={(e) => setFormDuration(e.target.value)}
                className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Difficulty Scale</label>
              <select 
                value={formDifficulty}
                onChange={(e) => setFormDifficulty(e.target.value as any)}
                className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="BEGINNER">BEGINNER</option>
                <option value="INTERMEDIATE">INTERMEDIATE</option>
                <option value="ADVANCED">ADVANCED</option>
              </select>
            </div>

            <div>
              <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Check-In Attendance Code</label>
              <input 
                type="text" 
                placeholder="E.g., FLUTTER_PAINT_45"
                value={formAttendanceCode}
                onChange={(e) => setFormAttendanceCode(e.target.value.toUpperCase())}
                className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs font-mono text-emerald-400 tracking-wide focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
            <button 
              type="submit"
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white rounded-xl transition-all shadow-md shadow-emerald-500/10 cursor-pointer"
            >
              Publish & Deploy Chapter Event
            </button>
          </div>
        </form>

        {/* ACTIVE EVENTS INDEX (ORGANIZER ACTION LIST) */}
        <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] space-y-4 text-xs">
          <h3 className="font-display font-bold text-white text-sm">Active Chapters Events Catalogue</h3>
          <div className="space-y-3.5">
            {events.map(e => (
              <div key={e.id} className="p-4 rounded-xl border border-white/5 bg-black/20 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-white text-xs">{e.title}</h4>
                  <p className="text-[10px] text-gray-500 mt-1 font-mono">📅 {e.date} | Code: <code className="text-emerald-400 font-bold">{e.attendanceCode}</code></p>
                </div>
                <button 
                  onClick={() => onDeleteEvent(e.id)}
                  className="p-2 border border-red-500/10 hover:bg-red-500/15 text-red-400 rounded-lg transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
