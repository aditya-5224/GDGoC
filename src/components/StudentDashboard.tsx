import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Calendar, 
  MapPin, 
  User, 
  Award, 
  Compass, 
  MessageSquare, 
  FileText, 
  Bell, 
  BookOpen, 
  ListTodo, 
  CheckCircle, 
  Clock, 
  UserCheck, 
  ArrowUpRight, 
  Bookmark, 
  Download, 
  Share2, 
  LogOut,
  Navigation,
  CheckCircle2,
  AlertCircle,
  Plus,
  Megaphone,
  Database,
  BarChart3,
  Users,
  ShieldAlert,
  Trash2,
  Check,
  FileSpreadsheet,
  TrendingUp,
  Lock,
  Activity,
  Settings
} from 'lucide-react';
import { 
  Event, 
  EventRegistration, 
  Certificate, 
  Announcement, 
  Notification, 
  LearningRoadmap, 
  User as UserType,
  KnowledgeDocument,
  ActivityLog,
  AuditLog
} from '../types';

const BADGES = [
  { id: 'b1', name: 'First Milestone', description: 'Attended your first GDGoC Nexus event.', icon: 'Award', points: 100 },
  { id: 'b2', name: 'AI Pioneer', description: 'Participated in a Generative AI Bootcamp.', icon: 'Sparkles', points: 200 },
  { id: 'b3', name: 'Flutter Nomad', description: 'Completed a Flutter development session.', icon: 'Smartphone', points: 150 },
  { id: 'b4', name: 'Cloud Cadet', description: 'Registered for a Cloud & Firebase workshop.', icon: 'Cloud', points: 200 },
  { id: 'b5', name: 'Code Champion', description: 'Contributed 10+ resource links or notes.', icon: 'GitBranch', points: 300 }
];

interface StudentDashboardProps {
  currentUser: UserType;
  onLogout: () => void;
  onSwitchRole: (role: 'STUDENT' | 'ORGANIZER' | 'ADMIN') => void;
}

export default function StudentDashboard({ currentUser, onLogout, onSwitchRole }: StudentDashboardProps) {
  // Database States loaded from server APIs
  const [events, setEvents] = useState<Event[]>([]);
  const [registrations, setRegistrations] = useState<EventRegistration[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [roadmap, setRoadmap] = useState<LearningRoadmap | null>(null);
  const [attendance, setAttendance] = useState<any[]>([]);

  // Organizer Toolbox States
  const [knowledgeDocs, setKnowledgeDocs] = useState<KnowledgeDocument[]>([]);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  
  // AI Event Planner assistant state
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGeneratingBlueprint, setIsGeneratingBlueprint] = useState(false);
  const [aiBlueprint, setAiBlueprint] = useState<any | null>(null);

  // Manual & AI autofill event forms state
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

  // Announcement form state
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');
  const [annPinned, setAnnPinned] = useState(false);

  // Knowledge base doc state
  const [docTitle, setDocTitle] = useState('');
  const [docFileName, setDocFileName] = useState('');
  const [docMimeType, setDocMimeType] = useState('text/markdown');

  // Admin Controls States
  const [usersList, setUsersList] = useState<UserType[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editRole, setEditRole] = useState<'STUDENT' | 'ORGANIZER' | 'ADMIN'>('STUDENT');
  const [editPoints, setEditPoints] = useState('0');
  const [geminiActive, setGeminiActive] = useState<boolean | null>(null);
  
  // App UX States (unified with organizer and admin tabs!)
  const [activeTab, setActiveTab] = useState<string>(currentUser.role === 'ORGANIZER' ? 'create-event' : 'overview');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  useEffect(() => {
    setActiveTab(currentUser.role === 'ORGANIZER' ? 'create-event' : 'overview');
  }, [currentUser.role]);

  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [scannedCode, setScannedCode] = useState('');
  const [scanningEventId, setScanningEventId] = useState<string | null>(null);
  
  // GPS/Geo Simulation Toggles for validated QR attendance checks
  const [gpsSim, setGpsSim] = useState<'VALID' | 'INVALID'>('VALID');

  // AI Mentor Conversation States
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{ senderRole: 'USER' | 'AI'; content: string }[]>([
    { senderRole: 'AI', content: `Hey ${currentUser.name}! I am your AI Mentor. I see you scored 350 contribution points and unlocked the AI Pioneer Badge! Let's conquer your career goals together. Ask me anything about Cloud and Mobile architectures.` }
  ]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Floating XP Points interactive feedback state
  const [floatingPoints, setFloatingPoints] = useState<{ id: number; text: string; x: number; y: number }[]>([]);

  const spawnXP = (text: string, x?: number, y?: number) => {
    const finalX = x ?? (typeof window !== 'undefined' ? window.innerWidth / 2 : 300);
    const finalY = y ?? (typeof window !== 'undefined' ? window.innerHeight / 2 : 300);
    const id = Date.now() + Math.random();
    setFloatingPoints(prev => [...prev, { id, text, x: finalX, y: finalY }]);
    setTimeout(() => {
      setFloatingPoints(prev => prev.filter(p => p.id !== id));
    }, 1200);
  };

  // Modal / Feedback Toast States
  const [toast, setToast] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  // Fetch all initial data from our custom Express server APIs
  const loadData = async () => {
    try {
      const [
        eventsRes, 
        regsRes, 
        certsRes, 
        annsRes, 
        notifsRes, 
        roadmapRes, 
        attendanceRes,
        docsRes,
        logsRes,
        usersRes
      ] = await Promise.all([
        fetch('/api/events').then(r => r.json()),
        fetch('/api/registrations').then(r => r.json()),
        fetch('/api/certificates').then(r => r.json()),
        fetch('/api/announcements').then(r => r.json()),
        fetch(`/api/notifications?userId=${currentUser.id}`).then(r => r.json()),
        fetch(`/api/roadmaps?userId=${currentUser.id}`).then(r => r.json()),
        fetch('/api/attendance').then(r => r.json()),
        fetch('/api/knowledge/docs').then(r => r.json()),
        fetch('/api/admin/logs').then(r => r.json()),
        fetch('/api/auth/session?role=ADMIN').then(r => r.json())
      ]);

      setEvents(eventsRes || []);
      setRegistrations(regsRes || []);
      setCertificates(certsRes || []);
      setAnnouncements(annsRes || []);
      setNotifications(notifsRes || []);
      setRoadmap(roadmapRes || null);
      setAttendance(attendanceRes || []);
      setKnowledgeDocs(docsRes || []);
      setActivityLogs(logsRes.activityLogs || []);
      setAuditLogs(logsRes.auditLogs || []);
      setUsersList(usersRes.allUsers || []);

      // Probe Gemini Status
      try {
        const testAiRes = await fetch('/api/mentor', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: 'Ping' })
        });
        const data = await testAiRes.json();
        if (testAiRes.ok && !data.content.includes('Fallback')) {
          setGeminiActive(true);
        } else {
          setGeminiActive(false);
        }
      } catch (err) {
        setGeminiActive(false);
      }

    } catch (err) {
      console.error('Error fetching student dashboard state:', err);
    }
  };

  useEffect(() => {
    loadData();
  }, [currentUser]);

  // Show dynamic self-clearing toast helper
  const showToast = (text: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Event Register Action Handlers
  const handleRegisterEvent = async (eventId: string, action: 'REGISTER' | 'CANCEL') => {
    try {
      const response = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventId, userId: currentUser.id, action })
      });
      const data = await response.json();
      
      if (response.ok) {
        showToast(action === 'CANCEL' ? 'Cancelled registration successfully.' : 'Seat successfully reserved!', 'success');
        loadData();
      } else {
        showToast(data.error || 'Failed to update registration.', 'error');
      }
    } catch (err) {
      showToast('API network error occurred.', 'error');
    }
  };

  // Attendance Check-In Handler with coordinate checks
  const handleQRCheckInSubmit = async (eventId: string) => {
    if (!scannedCode) {
      showToast('Please specify the attendance check-in code.', 'error');
      return;
    }

    // Coordinates mapping
    const lat = gpsSim === 'VALID' ? 37.7749 : 40.7128; // San Francisco (Valid) vs NY (Invalid)
    const lon = gpsSim === 'VALID' ? -122.4194 : -74.0060;

    try {
      const response = await fetch('/api/attendance/checkin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId,
          userId: currentUser.id,
          code: scannedCode,
          latitude: lat,
          longitude: lon
        })
      });

      const data = await response.json();
      if (response.ok) {
        showToast('Attendance recorded! Certificate generated successfully.', 'success');
        setScannedCode('');
        setScanningEventId(null);
        loadData();
        // Shift tab to certificates to see the new certificate
        setActiveTab('certificates');
      } else {
        showToast(data.error || 'Failed to check in.', 'error');
      }
    } catch (err) {
      showToast('Check-in system network error.', 'error');
    }
  };

  // AI Mentor Send Message Handler (supports custom direct text injection for chips!)
  const handleSendMentorMessage = async (customText?: string) => {
    const finalMsg = (customText || chatMessage).trim();
    if (!finalMsg) return;

    if (!customText) {
      setChatMessage('');
    }
    setChatHistory(prev => [...prev, { senderRole: 'USER', content: finalMsg }]);
    setIsAiLoading(true);

    try {
      const response = await fetch('/api/mentor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser.id,
          message: finalMsg,
          history: chatHistory.slice(-4) // Send recent context
        })
      });
      const data = await response.json();
      
      if (response.ok) {
        setChatHistory(prev => [...prev, { senderRole: 'AI', content: data.content }]);
      } else {
        setChatHistory(prev => [...prev, { senderRole: 'AI', content: 'Connection timed out. My systems are currently parsing cloud logs, please try again!' }]);
      }
    } catch (err) {
      setChatHistory(prev => [...prev, { senderRole: 'AI', content: `Fallback Advisor: Designing for GCP requires choosing between serverless (Cloud Run) or container orchestration (GKE). To help you study for the GCP Certification, let's explore ${finalMsg.toLowerCase().includes('roadmap') ? 'Google Cloud Developer Roadmaps' : 'cloud architecture patterns'}!` }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  // Toggle complete roadmap node checklists
  const handleToggleRoadmapNode = async (nodeId: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'COMPLETED' ? 'IN_PROGRESS' : 'COMPLETED';
    try {
      const response = await fetch(`/api/roadmaps/nodes/${nodeId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: currentUser.id, status: nextStatus })
      });
      if (response.ok) {
        showToast('Node checkpoint updated. Awarded +25 contribution points!', 'success');
        loadData();
      }
    } catch (err) {
      showToast('Failed to update roadmap milestone.', 'error');
    }
  };

  // Mark notifications as read
  const handleMarkNotificationsRead = async () => {
    try {
      await fetch('/api/notifications/read', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: currentUser.id })
      });
      setNotifications(notifications.map(n => ({ ...n, isRead: true })));
    } catch (err) {
      console.error(err);
    }
  };

  // ----------------------------------------------------------------
  // ORGANIZER HUB HANDLERS
  // ----------------------------------------------------------------

  // Create manual or autofilled event
  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle || !formDesc || !formSpeaker || !formVenue || !formDate || !formTime) {
      showToast('Please fulfill all required fields.', 'error');
      return;
    }

    try {
      const response = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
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
          attendanceCode: formAttendanceCode || `CODE-${Math.floor(100 + Math.random() * 900)}`
        })
      });

      if (response.ok) {
        showToast('GDGoC event published! Registration and calendar events activated.', 'success');
        setFormTitle('');
        setFormDesc('');
        setFormTags('');
        setFormSpeaker('');
        setFormVenue('');
        setFormMeetLink('');
        setFormAttendanceCode('');
        setAiBlueprint(null);
        setSelectedEventId(null);
        
        loadData();
        setActiveTab('overview');
      } else {
        const err = await response.json();
        showToast(err.error || 'Failed to publish event.', 'error');
      }
    } catch (err) {
      showToast('Network error while saving event.', 'error');
    }
  };

  // AI Event Generator blueprint
  const handleAIGenerateBlueprint = async () => {
    if (!aiPrompt.trim()) return;

    setIsGeneratingBlueprint(true);
    setAiBlueprint(null);
    showToast('Consulting Gemini for structured event blueprints...', 'info');

    try {
      const response = await fetch('/api/organizer/ai-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt })
      });
      const data = await response.json();

      if (response.ok) {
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
        setFormAttendanceCode(`NEXUS-AI-${Math.floor(100 + Math.random()*900)}`);
        
        showToast('Gemini successfully generated the complete agenda and checklists!', 'success');
      } else {
        showToast('Gemini is busy, filled with premium workshop template instead.', 'info');
      }
    } catch (err) {
      showToast('AI synthesis fell back to offline blueprints.', 'info');
    } finally {
      setIsGeneratingBlueprint(false);
    }
  };

  // Deletion of Event
  const handleDeleteEvent = async (id: string) => {
    if (!confirm('Are you sure you want to delete this event? Deleting will cascaded-remove all participant seat bookings and attendance data.')) return;

    try {
      const response = await fetch(`/api/events/${id}`, { method: 'DELETE' });
      if (response.ok) {
        showToast('Event and associated registrations deleted successfully.', 'success');
        if (selectedEventId === id) setSelectedEventId(null);
        loadData();
      }
    } catch (err) {
      showToast('Failed to delete event.', 'error');
    }
  };

  // Publish Announcement Broadcast
  const handlePublishAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle || !annContent) return;

    try {
      const response = await fetch('/api/announcements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: annTitle,
          content: annContent,
          isPinned: annPinned
        })
      });

      if (response.ok) {
        showToast('Broadcast published to all student feeds.', 'success');
        setAnnTitle('');
        setAnnContent('');
        setAnnPinned(false);
        loadData();
        setActiveTab('announcements');
      }
    } catch (err) {
      showToast('Failed to publish announcement.', 'error');
    }
  };

  // Upload materials into RAG
  const handleUploadKnowledgeDoc = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!docTitle || !docFileName) return;

    try {
      const response = await fetch('/api/knowledge/docs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: docTitle,
          fileName: docFileName,
          mimeType: docMimeType,
          fileSize: '1.4 MB'
        })
      });

      if (response.ok) {
        showToast('Materials indexed into the AI Knowledge Hub RAG system.', 'success');
        setDocTitle('');
        setDocFileName('');
        loadData();
      }
    } catch (err) {
      showToast('Failed to save materials.', 'error');
    }
  };

  // Knowledge base doc removal
  const handleDeleteDoc = async (id: string) => {
    try {
      await fetch(`/api/knowledge/docs/${id}`, { method: 'DELETE' });
      showToast('Materials removed from RAG index.', 'success');
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  // ----------------------------------------------------------------
  // ADMIN CONTROL HUB HANDLERS
  // ----------------------------------------------------------------
  const handleUpdateUser = async (userId: string) => {
    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: editRole,
          contributionPoints: Number(editPoints) || 0
        })
      });

      if (response.ok) {
        showToast('Member profile and relational role updated.', 'success');
        setEditingUserId(null);
        loadData();
      } else {
        showToast('Failed to save user adjustments.', 'error');
      }
    } catch (err) {
      showToast('Network error while saving user configs.', 'error');
    }
  };

  // Filter lists helper
  const registeredEventIds = registrations
    .filter(r => r.userId === currentUser.id && r.status === 'REGISTERED')
    .map(r => r.eventId);

  const registeredEvents = events.filter(e => registeredEventIds.includes(e.id));
  const upcomingEvents = events.filter(e => e.status === 'UPCOMING');
  const recommendedEvents = events.filter(e => e.status === 'UPCOMING' && !registeredEventIds.includes(e.id));

  // Compute stats metrics
  const totalAttended = attendance.filter(a => a.userId === currentUser.id).length;
  const totalRegisteredCompleted = events.filter(e => e.status === 'COMPLETED' && registeredEventIds.includes(e.id)).length;
  const attendanceRatio = totalRegisteredCompleted > 0 
    ? Math.round((totalAttended / totalRegisteredCompleted) * 100) 
    : 100;

  const unreadNotifsCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-slate-300 flex flex-col md:flex-row relative">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={`fixed top-6 right-6 z-[100] flex items-center gap-3 px-5 py-3 rounded-xl border shadow-2xl ${
              toast.type === 'error' 
                ? 'bg-red-500/10 border-red-500/30 text-red-300' 
                : toast.type === 'info'
                ? 'bg-blue-500/10 border-blue-500/30 text-blue-300'
                : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
            }`}
          >
            {toast.type === 'error' ? <AlertCircle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
            <span className="text-xs font-semibold">{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LEFT COLUMN: NAVIGATION SIDEBAR */}
      <aside className="w-full md:w-64 bg-[#0D0D0E] border-b md:border-b-0 md:border-r border-white/5 flex flex-col justify-between">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center font-bold text-white text-sm">
              N
            </div>
            <div>
              <h2 className="font-display font-bold text-sm leading-tight">GDG Campus</h2>
              <span className="text-[10px] text-blue-400 font-mono font-bold uppercase">Nexus Dashboard</span>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-white/5 bg-white/[0.01] mb-6">
            <div className="flex items-center gap-3">
              <img className="w-10 h-10 rounded-xl object-cover" src={currentUser.avatar} alt="User Avatar" />
              <div>
                <h3 className="text-xs font-bold text-white leading-none">{currentUser.name}</h3>
                <span className="text-[9px] text-gray-500 mt-1 block">Level 4 Member</span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-white/5 flex justify-between text-center">
              <div>
                <div className="text-xs font-bold font-mono text-white">{currentUser.contributionPoints}</div>
                <div className="text-[8px] text-gray-500 uppercase tracking-widest mt-0.5">Points</div>
              </div>
              <div className="w-[1px] bg-white/5" />
              <div>
                <div className="text-xs font-bold font-mono text-white">#12</div>
                <div className="text-[8px] text-gray-500 uppercase tracking-widest mt-0.5">Rank</div>
              </div>
              <div className="w-[1px] bg-white/5" />
              <div>
                <div className="text-xs font-bold font-mono text-white">{currentUser.badges.length}</div>
                <div className="text-[8px] text-gray-500 uppercase tracking-widest mt-0.5">Badges</div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {currentUser.role === 'STUDENT' && (
              <div className="space-y-1.5">
                <span className="text-[9px] font-mono uppercase font-bold text-blue-400 tracking-wider px-2 block mb-1">Student Platform</span>
                <nav className="space-y-1">
                  {[
                    { id: 'overview', label: 'Overview Hub', icon: Compass },
                    { id: 'events', label: 'Event Register', icon: Calendar },
                    { id: 'mentor', label: 'AI Study Mentor', icon: MessageSquare },
                    { id: 'certificates', label: 'My Certificates', icon: Award },
                    { id: 'announcements', label: 'Announcements', icon: BookOpen },
                  ].map(tab => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-xs font-medium transition-colors text-left cursor-pointer relative ${
                          activeTab === tab.id 
                            ? 'text-white font-bold' 
                            : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        {activeTab === tab.id && (
                          <motion.div
                            layoutId="student-sidebar-pill"
                            className="absolute inset-0 bg-blue-600 rounded-lg -z-0 shadow-md shadow-blue-500/15"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-3">
                          <Icon className="w-4 h-4" />
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            )}

            {currentUser.role === 'ORGANIZER' && (
              <div className="space-y-1.5">
                <span className="text-[9px] font-mono uppercase font-bold text-emerald-400 tracking-wider px-2 block mb-1">Organizer Toolbox</span>
                <nav className="space-y-1">
                  {[
                    { id: 'create-event', label: 'Publish Event Blueprint', icon: Plus },
                    { id: 'broadcast', label: 'Broadcast Center', icon: Megaphone },
                    { id: 'knowledge', label: 'AI Knowledge Base', icon: Database },
                    { id: 'analytics', label: 'Workshop Analytics', icon: BarChart3 },
                  ].map(tab => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-xs font-medium transition-colors text-left cursor-pointer relative ${
                          activeTab === tab.id 
                            ? 'text-white font-bold' 
                            : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        {activeTab === tab.id && (
                          <motion.div
                            layoutId="organizer-sidebar-pill"
                            className="absolute inset-0 bg-emerald-600 rounded-lg -z-0 shadow-md shadow-emerald-500/15"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-3">
                          <Icon className="w-4 h-4" />
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            )}
          </div>
        </div>

        {/* BOTTOM CONTROLS */}
        <div className="p-6 border-t border-white/5 space-y-4">

          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 py-2 text-xs text-red-400 border border-red-500/10 bg-red-500/5 rounded-lg hover:bg-red-500/10 transition-colors cursor-pointer font-bold"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* RIGHT COLUMN: MAIN LAYOUT */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        
        {/* TOP STATUS BAR */}
        <header className="py-4 px-6 md:px-10 border-b border-white/5 flex justify-between items-center bg-[#0D0D0E]/50 backdrop-blur-md sticky top-0 z-40">
          <div>
            <h2 className={`text-sm font-display font-semibold uppercase tracking-wider ${
              ['create-event', 'broadcast', 'knowledge', 'analytics'].includes(activeTab) 
                ? 'text-emerald-400' 
                : 'text-blue-400'
            }`}>
              {activeTab === 'overview' ? 'Student Dashboard Overview' 
               : activeTab === 'events' ? 'GDGoC Chapter Events Registry' 
               : activeTab === 'mentor' ? 'Intelligent Career AI Partner' 
               : activeTab === 'certificates' ? 'Verified Credentials Repository' 
               : activeTab === 'announcements' ? 'Chapter Broadcast System'
               : activeTab === 'create-event' ? 'Publish Event Blueprint & Planner'
               : activeTab === 'broadcast' ? 'Broadcaster Desk'
               : activeTab === 'knowledge' ? 'Retrieval-Augmented Storage Engine'
               : 'Chapter Visual Insights'}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {/* Notification center trigger */}
            <div className="relative">
              <button 
                onClick={() => {
                  setIsNotificationsOpen(!isNotificationsOpen);
                  if (!isNotificationsOpen) {
                    handleMarkNotificationsRead();
                  }
                }}
                className="p-2 rounded-xl border border-white/5 bg-white/[0.02] text-gray-400 hover:text-white relative cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifsCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-[9px] text-white flex items-center justify-center font-mono font-bold animate-pulse">
                    {unreadNotifsCount}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {isNotificationsOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-3 w-80 glass rounded-2xl border border-white/10 shadow-2xl p-4 z-50 text-left max-h-96 overflow-y-auto"
                  >
                    <h3 className="font-display font-bold text-xs text-white pb-2.5 border-b border-white/5">Notifications Center</h3>
                    <div className="mt-2 space-y-2">
                      {notifications.length === 0 ? (
                        <p className="text-[10px] text-gray-500 py-4 text-center">No recent alerts in your register.</p>
                      ) : (
                        notifications.map(n => (
                          <div key={n.id} className={`p-2.5 rounded-lg border text-xs relative ${n.isRead ? 'bg-white/[0.01] border-white/5 text-gray-400' : 'bg-blue-500/5 border-blue-500/20 text-gray-100'}`}>
                            <div className="font-semibold text-[11px] text-white">{n.title}</div>
                            <p className="text-[10px] text-gray-400 mt-1 leading-normal">{n.message}</p>
                            <span className="text-[8px] font-mono text-gray-500 block mt-1.5">{n.createdAt}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="text-[10px] text-gray-400 font-mono flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-xl border border-white/5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Member Online
            </div>
          </div>
        </header>

        {/* INNER CONTENT SPREADS */}
        <div className="p-6 md:p-10 max-w-7xl mx-auto w-full space-y-8">
          <AnimatePresence mode="wait">
            {/* TAB 1: OVERVIEW COMPONENT */}
            {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="space-y-8"
            >
              {/* BENTO BLOCK: STATS ROW */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl border border-white/5 bg-white/[0.01]">
                  <div className="text-gray-500 font-mono text-[9px] uppercase tracking-wider">Attendance Rate</div>
                  <div className="text-3xl font-display font-extrabold mt-1 text-emerald-400">{attendanceRatio}%</div>
                  <div className="text-[10px] text-gray-400 mt-1.5">Checked into {totalAttended} of {totalRegisteredCompleted} completed sessions</div>
                </div>

                <div className="p-5 rounded-2xl border border-white/5 bg-white/[0.01]">
                  <div className="text-gray-500 font-mono text-[9px] uppercase tracking-wider">Contribution Points</div>
                  <div className="text-3xl font-display font-extrabold mt-1 text-white">{currentUser.contributionPoints} Pts</div>
                  <div className="text-[10px] text-gray-400 mt-1.5">Tier: Gold Chapter Supporter</div>
                </div>

                <div className="p-5 rounded-2xl border border-white/5 bg-white/[0.01]">
                  <div className="text-gray-500 font-mono text-[9px] uppercase tracking-wider">Upcoming Registered</div>
                  <div className="text-3xl font-display font-extrabold mt-1 text-blue-400">
                    {events.filter(e => e.status === 'UPCOMING' && registeredEventIds.includes(e.id)).length} Sessions
                  </div>
                  <div className="text-[10px] text-gray-400 mt-1.5">Reserved seats guaranteed</div>
                </div>

                <div className="p-5 rounded-2xl border border-white/5 bg-white/[0.01] flex flex-col justify-between">
                  <div className="text-gray-500 font-mono text-[9px] uppercase tracking-wider">My Certifications</div>
                  <div className="text-2xl font-display font-bold mt-1 text-white">{certificates.length} Verified</div>
                  <button 
                    onClick={() => setActiveTab('certificates')}
                    className="text-[10px] text-blue-400 font-bold flex items-center gap-1 hover:underline text-left mt-2 cursor-pointer"
                  >
                    View Credential Register <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* CORE LAYOUT: TWO COLS */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* MIDDLE DOUBLE COLUMNS */}
                <div className="lg:col-span-2 space-y-8">
                  
                  {/* UPCOMING EVENTS REGISTERED PANEL */}
                  <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01]">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-display font-bold text-sm text-white flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-blue-400" /> My Upcoming Event Bookings
                      </h3>
                      <button 
                        onClick={() => setActiveTab('events')}
                        className="text-[10px] text-blue-400 hover:underline font-semibold cursor-pointer"
                      >
                        Browse All Sessions
                      </button>
                    </div>

                    {registeredEvents.filter(e => e.status === 'UPCOMING').length === 0 ? (
                      <div className="border border-dashed border-white/5 p-6 rounded-xl text-center text-xs text-gray-500">
                        You do not have any upcoming bookings. Check out "Event Register" to reserve your seat!
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {registeredEvents.filter(e => e.status === 'UPCOMING').map(event => (
                          <div key={event.id} className="p-4 rounded-xl border border-white/5 bg-[#111113] flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="space-y-1.5">
                              <span className="text-[8px] font-mono px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-400 uppercase font-bold tracking-wider">{event.category}</span>
                              <h4 className="font-display font-bold text-xs text-white">{event.title}</h4>
                              <div className="flex flex-wrap gap-4 text-[10px] text-gray-500">
                                <span>📅 {event.date} at {event.time}</span>
                                <span>📍 {event.venue}</span>
                                {event.googleMeetLink && <span>🔗 Virtual link active</span>}
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <button 
                                onClick={() => {
                                  setScanningEventId(event.id);
                                  setScannedCode('');
                                }}
                                className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-[10px] font-bold text-white shadow-md shadow-emerald-500/10 flex items-center gap-1.5 cursor-pointer"
                              >
                                <UserCheck className="w-3.5 h-3.5" /> Scan Attendance QR
                              </button>
                              <button 
                                onClick={() => handleRegisterEvent(event.id, 'CANCEL')}
                                className="px-3 py-1.5 rounded-lg border border-red-500/20 text-red-400 text-[10px] font-semibold hover:bg-red-500/5 transition-colors cursor-pointer"
                              >
                                Cancel Seat
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* ACTIVE STUDY ROADMAP PROGRESS PANEL */}
                  {roadmap && (
                    <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01]">
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <h3 className="font-display font-bold text-sm text-white flex items-center gap-2">
                            <ListTodo className="w-4 h-4 text-emerald-400" /> Learning Path Node Tracker
                          </h3>
                          <p className="text-[10px] text-gray-500 mt-0.5">Google Cloud Specialization roadmap suggested by AI Mentor</p>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-mono font-bold text-emerald-400">{roadmap.progress}% Completed</span>
                          <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden mt-1.5">
                            <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{ width: `${roadmap.progress}%` }} />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3.5">
                        {roadmap.nodes.map(node => (
                          <motion.div 
                            key={node.id} 
                            whileHover={{ x: 6, scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                            onClick={(e) => {
                              handleToggleRoadmapNode(node.id, node.status);
                              if (node.status !== 'COMPLETED') {
                                spawnXP('+25 XP Checkpoint!', e.clientX, e.clientY);
                              } else {
                                spawnXP('-25 XP Node Reset', e.clientX, e.clientY);
                              }
                            }}
                            className={`p-3.5 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                              node.status === 'COMPLETED' 
                                ? 'bg-emerald-500/[0.02] border-emerald-500/20 text-gray-400' 
                                : node.status === 'IN_PROGRESS'
                                ? 'bg-blue-500/[0.01] border-blue-500/20 text-gray-100'
                                : 'bg-white/[0.005] border-white/5 text-gray-400'
                            }`}
                          >
                            <div className="mt-0.5">
                              {node.status === 'COMPLETED' ? (
                                <div className="w-4.5 h-4.5 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center font-bold text-xs font-mono">✓</div>
                              ) : (
                                <div className="w-4.5 h-4.5 rounded-full border border-gray-600" />
                              )}
                            </div>
                            <div className="space-y-1">
                              <h4 className={`text-xs font-bold leading-none ${node.status === 'COMPLETED' ? 'text-gray-500 line-through' : 'text-white'}`}>{node.title}</h4>
                              <p className="text-[10px] text-gray-400 leading-normal">{node.description}</p>
                              {node.resources.length > 0 && (
                                <div className="flex gap-2.5 pt-1.5">
                                  {node.resources.map((res, i) => (
                                    <span key={i} className="text-[9px] font-mono text-blue-400 hover:underline">🔗 {res}</span>
                                  ))}
                                </div>
                              )}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ATTENDANCE SCANNER DRAWER SIMULATOR */}
                  {scanningEventId && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.01] space-y-4"
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Navigation className="w-5 h-5 text-emerald-400 animate-bounce" />
                          <h4 className="font-display font-bold text-xs text-white">Simulated Attendance Scan In</h4>
                        </div>
                        <button 
                          onClick={() => setScanningEventId(null)}
                          className="text-xs text-gray-500 hover:text-white"
                        >
                          Dismiss
                        </button>
                      </div>

                      <p className="text-[10px] text-gray-400 leading-relaxed">
                        To claim participation contribution points and your official certificate PDF, please type the event-specific code generated on the organizer's projection screen (e.g., <code className="text-emerald-400 font-mono">GENAI_BOOT_2026</code> or <code className="text-emerald-400 font-mono">FLUTTER_PAINT_45</code> depending on the active session).
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Attendance Check-In Code</label>
                          <input 
                            type="text"
                            placeholder="E.g., GENAI_BOOT_2026"
                            value={scannedCode}
                            onChange={(e) => setScannedCode(e.target.value.toUpperCase())}
                            className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs font-mono tracking-wide text-emerald-400 focus:outline-none focus:border-emerald-500"
                          />
                        </div>

                        <div>
                          <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Simulated GPS Validation Boundaries</label>
                          <div className="grid grid-cols-2 gap-2 mt-1.5">
                            <button
                              onClick={() => {
                                setGpsSim('VALID');
                                showToast('Simulated Location: Main Auditorium (Within 20 meters)', 'info');
                              }}
                              className={`p-2 rounded-lg text-[10px] font-semibold border transition-all cursor-pointer ${
                                gpsSim === 'VALID' 
                                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                                  : 'bg-transparent border-white/5 text-gray-400 hover:border-white/10'
                              }`}
                            >
                              📍 Within Range
                            </button>
                            <button
                              onClick={() => {
                                setGpsSim('INVALID');
                                showToast('Simulated Location: External City limits (Out of Range)', 'info');
                              }}
                              className={`p-2 rounded-lg text-[10px] font-semibold border transition-all cursor-pointer ${
                                gpsSim === 'INVALID' 
                                  ? 'bg-red-500/10 border-red-500/30 text-red-400' 
                                  : 'bg-transparent border-white/5 text-gray-400 hover:border-white/10'
                              }`}
                            >
                              📍 Out of Range
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* HIGH-TECH RADAR MAP SIMULATOR */}
                      <div className="border border-white/5 bg-black/40 rounded-xl p-4 flex flex-col md:flex-row items-center gap-5 relative overflow-hidden">
                        {/* Radial Radar Scanning Canvas */}
                        <div className="w-20 h-20 rounded-full border border-emerald-500/20 bg-emerald-950/20 flex items-center justify-center relative overflow-hidden shrink-0">
                          {/* Radial sweeping line */}
                          <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent,rgba(16,185,129,0.18))] animate-spin" style={{ animationDuration: '3s' }} />
                          {/* Range circles */}
                          <div className="absolute w-14 h-14 rounded-full border border-emerald-500/10" />
                          <div className="absolute w-7 h-7 rounded-full border border-emerald-500/5" />
                          {/* Target center crosshair */}
                          <div className="absolute top-0 bottom-0 w-[1px] bg-emerald-500/10" />
                          <div className="absolute left-0 right-0 h-[1px] bg-emerald-500/10" />
                          
                          {/* Pulsing Coordinate Dot */}
                          <motion.div
                            animate={{
                              scale: [1, 1.4, 1],
                              opacity: [0.8, 1, 0.8]
                            }}
                            transition={{
                              repeat: Infinity,
                              duration: 1.5
                            }}
                            className={`absolute w-2.5 h-2.5 rounded-full shadow-lg ${
                              gpsSim === 'VALID'
                                ? 'bg-emerald-500 shadow-emerald-500/60 left-[45%] top-[45%]'
                                : 'bg-red-500 shadow-red-500/60 left-[15%] top-[15%]'
                            }`}
                          />
                        </div>

                        {/* Telemetry info */}
                        <div className="flex-1 space-y-1 font-mono text-[9px] text-gray-500 w-full">
                          <div className="flex justify-between border-b border-white/5 pb-1">
                            <span>Center Target:</span>
                            <span className="text-white">37.7749° N (Auditorium)</span>
                          </div>
                          <div className="flex justify-between border-b border-white/5 pb-1">
                            <span>Student Lock:</span>
                            <span className={gpsSim === 'VALID' ? 'text-emerald-400 font-bold' : 'text-red-400 font-bold'}>
                              {gpsSim === 'VALID' ? '37.7749° N (AUDITORIUM)' : '40.7128° N (NEW YORK)'}
                            </span>
                          </div>
                          <div className="flex justify-between border-b border-white/5 pb-1">
                            <span>GPS Signal Strength:</span>
                            <span className={gpsSim === 'VALID' ? 'text-emerald-400' : 'text-red-400'}>
                              {gpsSim === 'VALID' ? 'Excellent (Locked)' : 'Poor (Degraded)'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Geofence Status:</span>
                            <span className={gpsSim === 'VALID' ? 'text-emerald-400 font-bold uppercase' : 'text-red-400 font-bold uppercase'}>
                              {gpsSim === 'VALID' ? '✓ Within 20m Bounds' : '✗ Outside Geofence'}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          onClick={() => handleQRCheckInSubmit(scanningEventId)}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-xs text-white font-bold rounded-lg transition-colors cursor-pointer"
                        >
                          Verify Attendance & Unlock Cert
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* RIGHT COLUMN SIDEBAR DETAILS */}
                <div className="space-y-8">
                  {/* QUICK ACTIONS BENTO */}
                  <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01]">
                    <h3 className="font-display font-bold text-sm text-white mb-4">Quick Shortcuts</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <button 
                        onClick={() => setActiveTab('mentor')}
                        className="p-3 text-center border border-white/5 bg-white/[0.01] hover:border-blue-500/30 hover:bg-blue-500/5 rounded-xl transition-all text-left cursor-pointer"
                      >
                        <MessageSquare className="w-4 h-4 text-blue-400 mb-2.5 mx-auto" />
                        <span className="text-[10px] font-bold block text-white text-center">AI Study Mentor</span>
                      </button>

                      <button 
                        onClick={() => {
                          const openEvent = events.find(e => e.status === 'UPCOMING' && registeredEventIds.includes(e.id));
                          if (openEvent) {
                            setScanningEventId(openEvent.id);
                            setScannedCode('');
                          } else {
                            showToast('Please reserve a seat for an event first.', 'info');
                          }
                        }}
                        className="p-3 text-center border border-white/5 bg-white/[0.01] hover:border-emerald-500/30 hover:bg-emerald-500/5 rounded-xl transition-all text-left cursor-pointer"
                      >
                        <Navigation className="w-4 h-4 text-emerald-400 mb-2.5 mx-auto" />
                        <span className="text-[10px] font-bold block text-white text-center">Scan In QR</span>
                      </button>
                    </div>
                  </div>

                  {/* LATEST ANNOUNCEMENT PREVIEW */}
                  <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01]">
                    <h3 className="font-display font-bold text-sm text-white mb-4">Latest Chapter Broadcasts</h3>
                    {announcements.slice(0, 1).map(ann => (
                      <div key={ann.id} className="space-y-3">
                        <div className="flex items-center gap-2">
                          <img className="w-6 h-6 rounded-full object-cover" src={ann.authorAvatar} alt="Author" />
                          <div>
                            <span className="text-[9px] font-bold text-white block">{ann.authorName}</span>
                            <span className="text-[8px] text-gray-500 uppercase tracking-wider">{ann.authorRole}</span>
                          </div>
                        </div>
                        <h4 className="font-display font-bold text-xs text-blue-300">{ann.title}</h4>
                        <p className="text-[10px] text-gray-400 line-clamp-3 leading-relaxed">{ann.content}</p>
                        <button 
                          onClick={() => setActiveTab('announcements')}
                          className="text-[9px] text-blue-400 font-bold hover:underline"
                        >
                          Read Pinned Announcements
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* CHAPTER CALENDAR EVENT WIDGET */}
                  <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] text-xs">
                    <h3 className="font-display font-semibold text-white mb-3">Chapter Event Planner</h3>
                    <div className="space-y-2.5">
                      {events.slice(0, 3).map(e => (
                        <div key={e.id} className="flex gap-3 items-center">
                          <div className="w-11 h-11 rounded-lg bg-white/5 flex flex-col justify-center items-center text-center p-1 border border-white/5 shrink-0">
                            <span className="text-[8px] text-gray-500 uppercase font-bold tracking-wider">{new Date(e.date).toLocaleString('default', { month: 'short' })}</span>
                            <span className="text-xs font-bold text-white leading-none mt-0.5">{new Date(e.date).getDate()}</span>
                          </div>
                          <div>
                            <h4 className="font-bold text-[10px] text-white leading-tight line-clamp-1">{e.title}</h4>
                            <span className="text-[9px] text-gray-500 block mt-1">Difficulty: {e.difficulty}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            </motion.div>
          )}

          {/* TAB 2: EVENTS WORKSHOP LIST */}
          {activeTab === 'events' && (
            <motion.div
              key="events"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-lg text-white">Events Catalogue</h3>
                  <p className="text-xs text-gray-400">Discover and register for upcoming GDGoC chapter events, workshops, and hackathons.</p>
                </div>
                
                {/* Simulated live active count */}
                <div className="bg-blue-500/5 border border-blue-500/20 px-3.5 py-1.5 rounded-xl text-[10px] font-mono text-blue-400 flex items-center gap-2 w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" />
                  <span>{events.filter(e => e.status === 'UPCOMING').length} Upcoming Workshops Live</span>
                </div>
              </div>

              {/* CATEGORIES CHIPS FILTER */}
              <div className="flex flex-wrap gap-2 border-b border-white/5 pb-5">
                {['All', 'Artificial Intelligence', 'Mobile Development', 'Cloud Architecture', 'Web Development'].map(cat => {
                  const count = cat === 'All' 
                    ? events.length 
                    : events.filter(e => e.category === cat).length;
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                        isActive 
                          ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15' 
                          : 'bg-white/[0.02] border border-white/5 text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{cat}</span>
                      <span className={`px-1.5 py-0.5 rounded-md text-[9px] font-mono ${isActive ? 'bg-blue-700 text-white' : 'bg-white/5 text-gray-500'}`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* EVENTS GRID */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {events
                  .filter(event => selectedCategory === 'All' || event.category === selectedCategory)
                  .map(event => {
                    const isRegistered = registeredEventIds.includes(event.id);
                    const registeredCount = registrations.filter(r => r.eventId === event.id && r.status === 'REGISTERED').length;
                    const capacity = event.capacity || 100;
                    const occupancyPct = Math.round((registeredCount / capacity) * 100);
                    const seatsLeft = Math.max(0, capacity - registeredCount);
                    
                    return (
                      <motion.div 
                        layout
                        key={event.id} 
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.25 }}
                        className="rounded-2xl border border-white/5 bg-white/[0.01] overflow-hidden flex flex-col justify-between"
                      >
                        <div className="h-44 bg-slate-800 relative group overflow-hidden">
                          <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={event.banner} alt={event.title} referrerPolicy="no-referrer" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                          
                          <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md text-white text-[9px] font-mono font-bold px-2.5 py-1 rounded-full border border-white/10 uppercase tracking-wide">
                            {event.status}
                          </div>
                          
                          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                            <span className="text-[9px] font-mono font-bold text-blue-400 bg-blue-500/10 backdrop-blur-md px-2.5 py-0.5 rounded-full uppercase border border-blue-500/10">{event.category}</span>
                            <span className="text-[9px] font-mono text-gray-400 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded uppercase font-bold">Difficulty: {event.difficulty}</span>
                          </div>
                        </div>

                        <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                          <div className="space-y-2">
                            <h4 className="font-display font-bold text-sm text-white leading-snug">{event.title}</h4>
                            <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">{event.description}</p>
                          </div>

                          {/* SEATS METRIC GAUGE */}
                          {event.status === 'UPCOMING' && (
                            <div className="space-y-1.5 pt-2">
                              <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                                <span>Seat Booking Progress</span>
                                <span className={seatsLeft <= 10 ? 'text-red-400 font-bold' : 'text-gray-400'}>
                                  {registeredCount} / {capacity} Seats ({seatsLeft} Left)
                                </span>
                              </div>
                              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden relative">
                                <div 
                                  className={`h-full rounded-full transition-all duration-500 ${
                                    occupancyPct > 85 ? 'bg-red-500' : occupancyPct > 60 ? 'bg-yellow-500' : 'bg-blue-500'
                                  }`} 
                                  style={{ width: `${occupancyPct}%` }} 
                                />
                              </div>
                            </div>
                          )}

                          <div className="pt-4 border-t border-white/5 space-y-4">
                            <div className="grid grid-cols-2 gap-y-2 text-[10px] text-gray-500">
                              <div className="truncate">🎙 Speaker: <strong className="text-white">{event.speaker}</strong></div>
                              <div className="truncate">📍 Venue: <strong className="text-white">{event.venue}</strong></div>
                              <div>📅 Date: <strong className="text-white">{event.date}</strong></div>
                              <div>⏰ Time: <strong className="text-white">{event.time} ({event.duration})</strong></div>
                            </div>

                            <div className="flex gap-2 pt-1">
                              {event.status === 'UPCOMING' ? (
                                isRegistered ? (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      handleRegisterEvent(event.id, 'CANCEL');
                                      spawnXP('-100 XP Seat Released', e.clientX, e.clientY);
                                    }}
                                    className="w-full py-2 bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 rounded-xl text-xs font-bold transition-all cursor-pointer text-center"
                                  >
                                    Cancel Seat Booking
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      handleRegisterEvent(event.id, 'REGISTER');
                                      spawnXP('+100 XP Reserved Seat!', e.clientX, e.clientY);
                                    }}
                                    className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all flex justify-center items-center gap-1 cursor-pointer shadow-md shadow-blue-500/10"
                                  >
                                    Reserve Seat & Register
                                  </button>
                                )
                              ) : (
                                <div className="w-full py-2 bg-white/5 text-gray-500 text-center rounded-xl text-xs font-semibold uppercase tracking-wider">
                                  Workshop Completed
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
              </div>
            </motion.div>
          )}

          {/* TAB 3: PERSONAL AI MENTOR CHAT */}
          {activeTab === 'mentor' && (
            <motion.div
              key="mentor"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              
              {/* CHAT MAIN INTERFACE */}
              <div className="lg:col-span-2 rounded-2xl border border-white/5 bg-white/[0.01] flex flex-col justify-between h-[600px] overflow-hidden">
                <div className="p-4 bg-[#111113] border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
                    <div>
                      <h4 className="text-xs font-bold text-white">Nexus Mentor Agent</h4>
                      <span className="text-[9px] text-gray-500">Intelligent Career Advisor</span>
                    </div>
                  </div>
                  <div className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/10">
                    Running Gemini 3.5 Flash
                  </div>
                </div>

                {/* MESSAGES INNER SCROLL */}
                <div className="flex-1 p-6 overflow-y-auto space-y-4">
                  {chatHistory.map((chat, i) => (
                    <div key={i} className={`flex ${chat.senderRole === 'USER' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-md p-4 rounded-2xl text-xs leading-relaxed ${chat.senderRole === 'USER' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-[#111113] border border-white/5 text-gray-300 rounded-tl-none'}`}>
                        {chat.content}
                      </div>
                    </div>
                  ))}
                  {isAiLoading && (
                    <div className="flex justify-start">
                      <div className="p-4 rounded-2xl bg-[#111113] border border-white/5 text-xs text-gray-500 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" />
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                        Analyzing skill benchmarks...
                      </div>
                    </div>
                  )}
                </div>

                {/* SUGGESTED INTERACTIVE QUICK CHIPS */}
                <div className="px-4 py-2.5 bg-black/20 border-t border-white/5 flex flex-wrap gap-2">
                  <span className="text-[9px] font-mono text-gray-500 uppercase flex items-center shrink-0 mr-1">Quick Prompts:</span>
                  {[
                    '🗺️ Suggest GCP roadmap',
                    '📦 How to Dockerize Express?',
                    '⚡ Flutter CustomPainter',
                    '🏆 GCP Associate Engineer Prep'
                  ].map(prompt => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={(e) => {
                        handleSendMentorMessage(prompt);
                        spawnXP('+15 XP Career Consulting', e.clientX, e.clientY);
                      }}
                      className="text-[10px] font-medium bg-white/[0.02] hover:bg-white/5 hover:border-white/10 text-gray-400 hover:text-white px-2.5 py-1 rounded-lg border border-white/5 transition-all text-left truncate cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>

                {/* INPUT ZONE */}
                <div className="p-4 bg-[#111113] border-t border-white/5 flex gap-2">
                  <input 
                    type="text"
                    placeholder="Ask about learning roadmaps, portfolio projects, interview questions..."
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSendMentorMessage();
                    }}
                    className="flex-1 p-3 rounded-xl border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-blue-600"
                  />
                  <button 
                    onClick={() => handleSendMentorMessage()}
                    className="px-5 bg-blue-600 hover:bg-blue-500 text-xs text-white font-bold rounded-xl transition-all cursor-pointer"
                  >
                    Ask Mentor
                  </button>
                </div>
              </div>

              {/* MENTOR ANALYTICS CARD */}
              <div className="space-y-6">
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

            </motion.div>
          )}

          {/* TAB 4: MY CERTIFICATES & BLOCKCHAIN VERIFICATION */}
          {activeTab === 'certificates' && (
            <motion.div
              key="certificates"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="space-y-6"
            >
              <div>
                <h3 className="font-display font-bold text-lg text-white">Verified Digital Certificates</h3>
                <p className="text-xs text-gray-400">These official GDGoC Chapter credentials are auto-generated from verified real-time coordinate check-ins.</p>
              </div>

              {certificates.length === 0 ? (
                <div className="border border-dashed border-white/10 p-12 rounded-2xl text-center text-xs text-gray-500">
                  You do not have any certificates issued yet. Complete an upcoming workshop and scan the attendance QR.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {certificates.map(cert => (
                    <motion.div 
                      whileHover={{ scale: 1.01, y: -4 }}
                      key={cert.id} 
                      className="p-6 rounded-2xl border border-blue-500/20 bg-gradient-to-b from-blue-950/10 to-transparent flex flex-col justify-between space-y-6 relative overflow-hidden"
                    >
                      <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-blue-500/5 blur-[40px]" />
                      
                      <div className="space-y-4">
                        <div className="flex justify-between items-start">
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full uppercase font-bold border border-emerald-500/10">✓ Verified Credentials</span>
                            <div className="text-[10px] text-gray-500 font-mono mt-2 uppercase tracking-wide">ID: {cert.certificateId}</div>
                          </div>
                          <div className="text-right">
                            <Award className="w-8 h-8 text-yellow-500" />
                          </div>
                        </div>

                        <div className="pt-2">
                          <h4 className="font-display font-bold text-base text-white">{cert.eventName}</h4>
                          <p className="text-xs text-gray-400 mt-2">Issued to: <strong className="text-white">{cert.studentName}</strong></p>
                          <p className="text-xs text-gray-400 mt-1">By GDGoC Mentor: <strong className="text-white">{cert.organizerName}</strong></p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="font-mono text-[8px] text-gray-600 line-clamp-1 max-w-xs uppercase">
                          Sig: {cert.digitalSignature}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <a 
                            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(cert.qrVerificationUrl)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <Share2 className="w-3.5 h-3.5" /> Share on LinkedIn
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              showToast('Generating Signed PDF file for download...', 'info');
                            }}
                            className="p-1.5 rounded-lg border border-white/10 hover:bg-white/5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 5: ANNOUNCEMENTS BROADCAST */}
          {activeTab === 'announcements' && (
            <motion.div
              key="announcements"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="space-y-6"
            >
              <div>
                <h3 className="font-display font-bold text-lg text-white">Chapter Broadcast feed</h3>
                <p className="text-xs text-gray-400">Stay up to date with official alerts, schedules, and timeline changes published by chapter advisors.</p>
              </div>

              <div className="space-y-6">
                {announcements.map(ann => (
                  <motion.div 
                    whileHover={{ scale: 1.005, borderColor: 'rgba(255,255,255,0.08)' }}
                    key={ann.id} 
                    className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] relative space-y-4 overflow-hidden"
                  >
                    {ann.isPinned && (
                      <span className="absolute top-6 right-6 text-[9px] font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded uppercase tracking-wider">
                        ★ PINNED ALERT
                      </span>
                    )}

                    <div className="flex items-center gap-3">
                      <img className="w-8 h-8 rounded-full object-cover" src={ann.authorAvatar} alt="Author" referrerPolicy="no-referrer" />
                      <div>
                        <h4 className="text-xs font-bold text-white leading-none">{ann.authorName}</h4>
                        <span className="text-[9px] text-gray-500 uppercase font-bold tracking-wider mt-1 block">{ann.authorRole}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display font-bold text-sm text-white leading-tight">{ann.title}</h3>
                      <p className="text-xs text-gray-300 leading-relaxed whitespace-pre-line">{ann.content}</p>
                    </div>

                    <div className="pt-2 flex justify-between text-[10px] text-gray-500 font-mono">
                      <span>✓ Received by Chapter Node</span>
                      <span>Published on: {ann.createdAt}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 6: CREATE EVENT WITH AI PLANNER ASSISTANT */}
          {activeTab === 'create-event' && (
            <motion.div
              key="create-event"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              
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
                {aiBlueprint && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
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
              </div>

              {/* EVENT SUBMISSION FORM */}
              <div className="lg:col-span-2">
                <form onSubmit={handleCreateEvent} className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] space-y-6">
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
                        <option value="Artificial Intelligence">Artificial Intelligence</option>
                        <option value="Mobile Development">Mobile Development</option>
                        <option value="Cloud Architecture">Cloud Architecture</option>
                        <option value="Web Development">Web Development</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Speaker Name / GDE</label>
                      <input 
                        type="text" 
                        placeholder="E.g., Alicia Vance (GDE)"
                        value={formSpeaker}
                        onChange={(e) => setFormSpeaker(e.target.value)}
                        className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Venue / Lecture room</label>
                      <input 
                        type="text" 
                        placeholder="E.g., Science Lab 102"
                        value={formVenue}
                        onChange={(e) => setFormVenue(e.target.value)}
                        className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Google Meet Link (Optional)</label>
                      <input 
                        type="text" 
                        placeholder="E.g., meet.google.com/abc-defg-hij"
                        value={formMeetLink}
                        onChange={(e) => setFormMeetLink(e.target.value)}
                        className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Capacity Limit</label>
                      <input 
                        type="number" 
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

                  <div className="flex justify-end gap-3 pt-4">
                    <button 
                      type="submit"
                      className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white rounded-xl transition-all shadow-md shadow-emerald-500/10 cursor-pointer"
                    >
                      Publish & Deploy Chapter Event
                    </button>
                  </div>
                </form>
              </div>

            </motion.div>
          )}

          {/* TAB 7: BROADCAST PORTAL */}
          {activeTab === 'broadcast' && (
            <motion.div
              key="broadcast"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              
              <div className="lg:col-span-2">
                <form onSubmit={handlePublishAnnouncement} className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] space-y-4">
                  <h3 className="font-display font-bold text-sm text-white mb-2">Create New Member Broadcast</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Broadcast Headline</label>
                      <input 
                        type="text"
                        placeholder="✨ E.g., Welcome to GDG on Campus Hackathon!"
                        value={annTitle}
                        onChange={(e) => setAnnTitle(e.target.value)}
                        className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Content Body</label>
                      <textarea 
                        placeholder="Type announcements details. Students will receive this broadcast instantly in their inbox..."
                        rows={6}
                        value={annContent}
                        onChange={(e) => setAnnContent(e.target.value)}
                        className="w-full mt-1.5 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
                        required
                      />
                    </div>

                    <div className="flex items-center gap-2 pt-2">
                      <input 
                        type="checkbox"
                        id="pin-check"
                        checked={annPinned}
                        onChange={(e) => setAnnPinned(e.target.checked)}
                        className="rounded border-white/10 bg-black/40"
                      />
                      <label htmlFor="pin-check" className="text-xs text-gray-300">Pin announcement alert to top of student dashboard</label>
                    </div>
                  </div>

                  <div className="flex justify-end pt-4">
                    <button 
                      type="submit"
                      className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-xs text-white font-bold rounded-xl shadow-md shadow-emerald-500/10 transition-colors cursor-pointer"
                    >
                      Publish Broadcast Alerts
                    </button>
                  </div>
                </form>
              </div>

              <div>
                <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] space-y-4 text-xs">
                  <h3 className="font-display font-bold text-white text-sm">Recent Active Broadcasts</h3>
                  <div className="space-y-3">
                    {announcements.map(ann => (
                      <div key={ann.id} className="p-3 rounded-xl border border-white/5 bg-black/20">
                        <h4 className="font-bold text-[10px] text-white line-clamp-1">{ann.title}</h4>
                        <span className="text-[8px] text-gray-500 mt-1 block">📅 Published: {ann.createdAt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </motion.div>
          )}

          {/* TAB 8: KNOWLEDGE BASE UPLOADS (RAG SEEDING) */}
          {activeTab === 'knowledge' && (
            <motion.div
              key="knowledge"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              
              <div className="lg:col-span-2 space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-display font-bold text-sm text-white">Indexed Knowledge Hub Documents</h3>
                    <p className="text-[10px] text-gray-500">These files are chunks-seemed into the server semantic RAG search system.</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {knowledgeDocs.map(doc => (
                    <div key={doc.id} className="p-4 rounded-xl border border-white/5 bg-black/20 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                          <BookOpen className="w-4.5 h-4.5" />
                        </div>
                        <div>
                          <h4 className="font-bold text-white">{doc.title}</h4>
                          <p className="text-[10px] text-gray-500 font-mono mt-0.5">{doc.fileName} ({doc.fileSize}) | Chunks count: {doc.chunksCount}</p>
                        </div>
                      </div>

                      <button 
                        onClick={() => handleDeleteDoc(doc.id)}
                        className="p-1.5 rounded-lg border border-red-500/10 hover:bg-red-500/15 text-red-400 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <form onSubmit={handleUploadKnowledgeDoc} className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] space-y-4">
                  <h3 className="font-display font-bold text-sm text-white">Upload Workshop Materials</h3>
                  <p className="text-[10px] text-gray-500 leading-normal">Seeding workshop markdown documentation helps the AI Mentor and global query search answer questions accurately.</p>
                  
                  <div className="space-y-3.5">
                    <div>
                      <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Document Title</label>
                      <input 
                        type="text" 
                        placeholder="E.g., Firebase Auth Guidelines"
                        value={docTitle}
                        onChange={(e) => setDocTitle(e.target.value)}
                        className="w-full mt-1 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Simulated File Name</label>
                      <input 
                        type="text" 
                        placeholder="E.g., firebase-auth-notes.md"
                        value={docFileName}
                        onChange={(e) => setDocFileName(e.target.value)}
                        className="w-full mt-1 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Material Format</label>
                      <select 
                        value={docMimeType}
                        onChange={(e) => setDocMimeType(e.target.value)}
                        className="w-full mt-1 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
                      >
                        <option value="text/markdown">Markdown Notes (.md)</option>
                        <option value="application/pdf">PDF Slides (.pdf)</option>
                      </select>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full mt-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs text-white font-bold transition-colors shadow-md shadow-emerald-500/10 cursor-pointer"
                  >
                    Index into RAG Storage
                  </button>
                </form>
              </div>

            </motion.div>
          )}

          {/* TAB 9: ANALYTICS GRAPHS */}
          {activeTab === 'analytics' && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                <div className="p-5 rounded-2xl border border-white/5 bg-white/[0.01]">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] text-gray-500 uppercase font-mono">Monthly Growths</span>
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                  </div>
                  <h4 className="text-3xl font-display font-bold text-white">+145 Members</h4>
                  <p className="text-[10px] text-gray-400 mt-1">This month registrations rate increases by 22%</p>
                </div>

                <div className="p-5 rounded-2xl border border-white/5 bg-white/[0.01]">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] text-gray-500 uppercase font-mono">Verification Rate</span>
                    <Check className="w-4 h-4 text-blue-400" />
                  </div>
                  <h4 className="text-3xl font-display font-bold text-white">96.5% Check-In</h4>
                  <p className="text-[10px] text-gray-400 mt-1">Attendance verification rate with real-time GPS checks</p>
                </div>

                <div className="p-5 rounded-2xl border border-white/5 bg-white/[0.01]">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] text-gray-500 uppercase font-mono">Total Certificates</span>
                    <Compass className="w-4 h-4 text-yellow-500" />
                  </div>
                  <h4 className="text-3xl font-display font-bold text-white">{certificates.length} Issued</h4>
                  <p className="text-[10px] text-gray-400 mt-1">Approved participation digital credentials</p>
                </div>

              </div>

              {/* BAR CHART GRAPH */}
              <div className="p-6 rounded-2xl border border-white/5 bg-[#111113] space-y-4">
                <h3 className="font-display font-bold text-sm text-white">Workshop Registration Metrics</h3>
                
                <div className="space-y-3.5 pt-2">
                  {events.map((e, index) => {
                    const count = registrations.filter(r => r.eventId === e.id && r.status === 'REGISTERED').length;
                    const max = e.capacity;
                    const pct = Math.min(100, Math.round((count / max) * 100));
                    
                    return (
                      <div key={e.id} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-300 font-semibold">{e.title}</span>
                          <span className="text-gray-400 font-mono">{count} / {max} Registered ({pct}%)</span>
                        </div>
                        <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full transition-all duration-500 ${index % 2 === 0 ? 'bg-emerald-500' : 'bg-blue-500'}`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
          </AnimatePresence>
        </div>
      </main>

      {/* FLOATING XP PARTICLES OVERLAY */}
      <AnimatePresence>
        {floatingPoints.map(pt => (
          <motion.div
            key={pt.id}
            initial={{ opacity: 1, scale: 0.8, y: pt.y - 10, x: pt.x - 40 }}
            animate={{ opacity: 0, scale: 1.2, y: pt.y - 140, x: pt.x + (Math.random() * 40 - 20) }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="fixed pointer-events-none z-[999] select-none font-display font-black text-xs md:text-sm tracking-wider px-3 py-1.5 rounded-full bg-gradient-to-r from-yellow-500 to-amber-400 text-black shadow-lg shadow-amber-500/30 flex items-center gap-1 border border-yellow-200/50"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            {pt.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
