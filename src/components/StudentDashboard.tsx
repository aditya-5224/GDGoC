import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  Calendar, 
  Award, 
  BookOpen, 
  Plus, 
  Megaphone, 
  Database, 
  BarChart3, 
  Users, 
  ShieldAlert, 
  Sparkles,
  TrendingUp,
  Check,
  LogOut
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
  AuditLog,
  UserRole
} from '../types';

// Service Layer Modules
import { eventService } from '../services/eventService';
import { registrationService } from '../services/registrationService';
import { certificateService } from '../services/certificateService';
import { announcementService } from '../services/announcementService';
import { notificationService } from '../services/notificationService';
import { roadmapService } from '../services/roadmapService';
import { attendanceService } from '../services/attendanceService';
import { knowledgeService } from '../services/knowledgeService';
import { adminService } from '../services/adminService';

// Layout & Reusable UI/UX Elements
import Navbar from './layout/Navbar';
import Toast from './shared/Toast';

// Feature Workspace Components
import StatsRow from './features/overview/StatsRow';
import UpcomingBookings from './features/overview/UpcomingBookings';
import RoadmapTracker from './features/overview/RoadmapTracker';
import AttendanceScanner from './features/overview/AttendanceScanner';
import EventRegister from './features/events/EventRegister';
import CertificatesList from './features/certificates/CertificatesList';
import AnnouncementsList from './features/announcements/AnnouncementsList';
import KnowledgeHub from './features/knowledge/KnowledgeHub';
import AiMentor from './features/mentor/AiMentor';
import OrganizerDashboard from './features/organizer/OrganizerDashboard';
import UserManagement from './features/admin/UserManagement';
import AuditLogs from './features/admin/AuditLogs';

interface StudentDashboardProps {
  currentUser: UserType;
  onLogout: () => void;
  onSwitchRole: (role: UserRole) => void;
}

export default function StudentDashboard({ currentUser, onLogout, onSwitchRole }: StudentDashboardProps) {
  // CORE DB STATES
  const [events, setEvents] = useState<Event[]>([]);
  const [registrations, setRegistrations] = useState<EventRegistration[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [roadmap, setRoadmap] = useState<LearningRoadmap | null>(null);
  const [attendance, setAttendance] = useState<any[]>([]);
  const [knowledgeDocs, setKnowledgeDocs] = useState<KnowledgeDocument[]>([]);

  // ADMIN telemetry states
  const [usersList, setUsersList] = useState<UserType[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);

  // FLOATING STATES & TOGGLES
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);
  const [floatingPoints, setFloatingPoints] = useState<{ id: number; text: string; x: number; y: number }[]>([]);

  // QR GEOFENCING STATES
  const [scannedCode, setScannedCode] = useState('');
  const [scanningEventId, setScanningEventId] = useState<string | null>(null);
  const [gpsSim, setGpsSim] = useState<'VALID' | 'INVALID'>('VALID');

  // BROADCAST FORM STATES
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');
  const [annPinned, setAnnPinned] = useState(false);

  // AUTO REDIRECT DEFAULT TABS BASED ON CURRENT SWITCHED ROLE
  useEffect(() => {
    if (currentUser.role === 'ORGANIZER') {
      setActiveTab('create-event');
    } else if (currentUser.role === 'ADMIN') {
      setActiveTab('users');
    } else {
      setActiveTab('overview');
    }
  }, [currentUser.role]);

  // SELF-CLEARING TOASTS HELPER
  const showToast = (text: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3500);
  };

  // FLOATING INTERACTIVE MICRO-ANIMATIONS XP CHIPS
  const spawnXP = (text: string, x?: number, y?: number) => {
    const finalX = x ?? (typeof window !== 'undefined' ? window.innerWidth / 2 : 300);
    const finalY = y ?? (typeof window !== 'undefined' ? window.innerHeight / 2 : 300);
    const id = Date.now() + Math.random();
    setFloatingPoints(prev => [...prev, { id, text, x: finalX, y: finalY }]);
    setTimeout(() => {
      setFloatingPoints(prev => prev.filter(p => p.id !== id));
    }, 1200);
  };

  // UNIFIED REFRESH ORCHESTRATOR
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
        eventService.getEvents(),
        registrationService.getRegistrations(),
        certificateService.getCertificates(),
        announcementService.getAnnouncements(),
        notificationService.getNotifications(currentUser.id),
        roadmapService.getRoadmap(currentUser.id),
        attendanceService.getAttendance(),
        knowledgeService.getDocs(),
        adminService.getLogs(),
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
    } catch (err) {
      console.error('Data Sync Telemetry Error:', err);
    }
  };

  useEffect(() => {
    loadData();
  }, [currentUser]);

  // ----------------------------------------------------------------
  // ACTION DISPATCHERS
  // ----------------------------------------------------------------
  const handleRegisterEvent = async (eventId: string, action: 'REGISTER' | 'CANCEL') => {
    try {
      if (action === 'REGISTER') {
        await registrationService.register(eventId, currentUser.id);
        showToast('Seat reserved successfully! Registration logged.', 'success');
        spawnXP('+100 XP Registered', 200, 200);
      } else {
        await registrationService.cancel(eventId, currentUser.id);
        showToast('Your seat reservation has been canceled.', 'info');
        spawnXP('-100 XP seat released', 200, 200);
      }
      loadData();
    } catch (err) {
      showToast('Action dispatcher request failed.', 'error');
    }
  };

  const handleQRCheckInSubmit = async (eventId: string) => {
    if (!scannedCode.trim()) {
      showToast('Check-in passcode is required.', 'error');
      return;
    }

    const lat = gpsSim === 'VALID' ? 37.7749 : 40.7128;
    const lon = gpsSim === 'VALID' ? -122.4194 : -74.0060;

    try {
      const res = await attendanceService.checkIn(eventId, currentUser.id, scannedCode, lat, lon);
      if (res.success) {
        showToast('Attendance recorded! Official Certificate issued successfully.', 'success');
        spawnXP('+500 XP Workshop Check-In!', 400, 400);
        setScannedCode('');
        setScanningEventId(null);
        loadData();
        setActiveTab('certificates');
      } else {
        showToast('Check-in failed. Incorrect passcode or range mismatch.', 'error');
      }
    } catch (err) {
      showToast('PASSCODE VERIFICATION ERROR: Code mismatch or out of coordinate boundaries.', 'error');
    }
  };

  const handleToggleRoadmapNode = async (e: React.MouseEvent, nodeId: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'COMPLETED' ? 'IN_PROGRESS' : 'COMPLETED';
    try {
      await roadmapService.updateNodeStatus(nodeId, currentUser.id, nextStatus);
      if (nextStatus === 'COMPLETED') {
        showToast('Checkpoint node completed successfully! Earned +25 points.', 'success');
        spawnXP('+25 XP Checkpoint', e.clientX, e.clientY);
      } else {
        showToast('Node checkpoint status reset to study mode.', 'info');
        spawnXP('-25 XP reset', e.clientX, e.clientY);
      }
      loadData();
    } catch (err) {
      showToast('Roadmap node update failed.', 'error');
    }
  };

  const handlePublishEvent = async (eventData: Omit<Event, 'id' | 'status'>) => {
    try {
      await eventService.createEvent(eventData);
      showToast('GDGoC Event deployed and calendar triggers active!', 'success');
      loadData();
      setActiveTab('overview');
    } catch (err) {
      showToast('Event deployment failed.', 'error');
    }
  };

  const handleDeleteEvent = async (id: string) => {
    try {
      await eventService.deleteEvent(id);
      showToast('Event removed and attendance records purged.', 'success');
      loadData();
    } catch (err) {
      showToast('Delete action failed.', 'error');
    }
  };

  const handlePublishAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle || !annContent) return;

    try {
      await announcementService.publish({
        title: annTitle,
        content: annContent,
        isPinned: annPinned,
        authorName: currentUser.name,
        authorRole: currentUser.role,
        authorAvatar: currentUser.avatar
      });
      showToast('Broadcast published to all student screens.', 'success');
      setAnnTitle('');
      setAnnContent('');
      setAnnPinned(false);
      loadData();
      setActiveTab('announcements');
    } catch (err) {
      showToast('Failed to deploy broadcast alerts.', 'error');
    }
  };

  const handleUploadKnowledgeDoc = async (title: string, fileName: string, mimeType: string) => {
    try {
      await knowledgeService.uploadDoc({ title, fileName, mimeType, uploadedBy: currentUser.name });
      showToast('Course notes index complete. Semantic search is now active!', 'success');
      loadData();
    } catch (err) {
      showToast('Indexation storage rejected document.', 'error');
    }
  };

  const handleDeleteDoc = async (id: string) => {
    try {
      await knowledgeService.deleteDoc(id);
      showToast('Materials cleared from chunk indexes.', 'success');
      loadData();
    } catch (err) {
      showToast('Deletion error.', 'error');
    }
  };

  const handleUpdateUserProfile = async (userId: string, data: { role: UserRole; contributionPoints: number }) => {
    try {
      await adminService.updateUserProfile(userId, data);
      showToast('Member configuration profile modified successfully.', 'success');
      loadData();
    } catch (err) {
      showToast('Clearance alterations failed.', 'error');
    }
  };

  const handleMarkNotificationsRead = async () => {
    try {
      await notificationService.markRead(currentUser.id);
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    } catch (err) {
      console.error(err);
    }
  };

  // FILTER LOGIC
  const registeredEventIds = registrations
    .filter(r => r.userId === currentUser.id && r.status === 'REGISTERED')
    .map(r => r.eventId);

  const registeredEvents = events.filter(e => registeredEventIds.includes(e.id));
  const recommendedEvents = events.filter(e => e.status === 'UPCOMING' && !registeredEventIds.includes(e.id));

  // STATS FORMULATIONS
  const totalAttended = attendance.filter(a => a.userId === currentUser.id).length;
  const totalRegisteredCompleted = events.filter(e => e.status === 'COMPLETED' && registeredEventIds.includes(e.id)).length;
  const attendanceRatio = totalRegisteredCompleted > 0 
    ? Math.round((totalAttended / totalRegisteredCompleted) * 100) 
    : 100;

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-slate-300 flex flex-col md:flex-row relative">
      
      {/* GLOBAL ALERTS PORTLET */}
      <AnimatePresence>
        {toast && (
          <Toast toast={toast} onClose={() => setToast(null)} />
        )}
      </AnimatePresence>

      {/* LEFT COLUMN: NAVIGATION SIDEBAR */}
      <aside className="w-full md:w-64 bg-[#0D0D0E] border-b md:border-b-0 md:border-r border-white/5 flex flex-col justify-between shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center font-black text-white text-sm">
              N
            </div>
            <div>
              <h2 className="font-display font-bold text-sm leading-tight text-white">GDGoC Nexus</h2>
              <span className="text-[10px] text-blue-400 font-mono font-bold uppercase tracking-wider">Chapter Nodes</span>
            </div>
          </div>

          {/* SIDEBAR PROFILE CARD */}
          <div className="p-4 rounded-xl border border-white/5 bg-white/[0.01] mb-6">
            <div className="flex items-center gap-3">
              <img className="w-10 h-10 rounded-xl object-cover border border-white/10" src={currentUser.avatar} alt="User Avatar" referrerPolicy="no-referrer" />
              <div className="truncate">
                <h3 className="text-xs font-bold text-white leading-none truncate">{currentUser.name}</h3>
                <span className="text-[9px] text-gray-500 mt-1 block font-mono">Role: {currentUser.role}</span>
              </div>
            </div>
            
            {currentUser.role === 'STUDENT' && (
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
            )}
          </div>

          {/* DYNAMIC NAVIGATION LINKS */}
          <div className="space-y-6">
            {currentUser.role === 'STUDENT' && (
              <div className="space-y-1.5">
                <span className="text-[9px] font-mono uppercase font-bold text-blue-400 tracking-wider px-2 block mb-1">Student Platform</span>
                <nav className="space-y-1">
                  {[
                    { id: 'overview', label: 'Overview Hub', icon: Compass },
                    { id: 'events', label: 'Event Register', icon: Calendar },
                    { id: 'mentor', label: 'AI Study Mentor', icon: Sparkles },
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

            {currentUser.role === 'ADMIN' && (
              <div className="space-y-1.5">
                <span className="text-[9px] font-mono uppercase font-bold text-red-400 tracking-wider px-2 block mb-1">Admin Clearances</span>
                <nav className="space-y-1">
                  {[
                    { id: 'users', label: 'User Management', icon: Users },
                    { id: 'logs', label: 'Security Audit logs', icon: ShieldAlert },
                    { id: 'analytics', label: 'Global Analytics', icon: BarChart3 },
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
                            layoutId="admin-sidebar-pill"
                            className="absolute inset-0 bg-red-600 rounded-lg -z-0 shadow-md shadow-red-500/15"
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

        {/* BOTTOM SIGNOUT ACTION BUTTON */}
        <div className="p-6 border-t border-white/5 shrink-0">
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 py-2 text-xs text-red-400 border border-red-500/10 bg-red-500/5 rounded-lg hover:bg-red-500/10 transition-colors cursor-pointer font-bold"
          >
            <LogOut className="w-3.5 h-3.5" /> Terminate Session
          </button>
        </div>
      </aside>

      {/* RIGHT COLUMN: MAIN PANEL AREA */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        
        {/* TOP INTERACTIVE NAVIGATION HEADER */}
        <Navbar 
          currentUser={currentUser} 
          notifications={notifications} 
          isNotificationsOpen={isNotificationsOpen} 
          setIsNotificationsOpen={setIsNotificationsOpen} 
          onLogout={onLogout} 
          onSwitchRole={onSwitchRole} 
          onMarkNotificationsRead={handleMarkNotificationsRead} 
        />

        {/* WORKSPACE SPREADS */}
        <div className="p-6 md:p-10 max-w-7xl w-full mx-auto space-y-8 flex-1">
          <AnimatePresence mode="wait">
            
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                <StatsRow currentUser={currentUser} totalAttended={totalAttended} attendanceRatio={attendanceRatio} />

                {scanningEventId && (
                  <AttendanceScanner 
                    scanningEventId={scanningEventId} 
                    onClose={() => setScanningEventId(null)} 
                    scannedCode={scannedCode} 
                    setScannedCode={setScannedCode} 
                    gpsSim={gpsSim} 
                    setGpsSim={setGpsSim} 
                    onCheckIn={handleQRCheckInSubmit} 
                    onShowToast={showToast} 
                  />
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <UpcomingBookings 
                      registeredEvents={registeredEvents} 
                      onScanClick={(id) => {
                        setScanningEventId(id);
                        setScannedCode('');
                      }} 
                      onCancelSeat={(id) => handleRegisterEvent(id, 'CANCEL')} 
                      onBrowseAll={() => setActiveTab('events')} 
                      recommendedEvents={recommendedEvents} 
                      onRegisterSeat={(id) => handleRegisterEvent(id, 'REGISTER')} 
                    />
                  </div>
                  <div>
                    <RoadmapTracker roadmap={roadmap} onToggleNode={handleToggleRoadmapNode} />
                  </div>
                </div>
              </motion.div>
            )}

            {/* EVENT CATALOGUE REGISTRY */}
            {activeTab === 'events' && (
              <motion.div
                key="events"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
              >
                <EventRegister 
                  events={events} 
                  registrations={registrations} 
                  registeredEventIds={registeredEventIds} 
                  onRegister={handleRegisterEvent} 
                />
              </motion.div>
            )}

            {/* AI STUDY ADVISOR */}
            {activeTab === 'mentor' && (
              <motion.div
                key="mentor"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
              >
                <AiMentor currentUser={currentUser} onShowToast={showToast} />
              </motion.div>
            )}

            {/* MY VERIFIED CERTIFICATES */}
            {activeTab === 'certificates' && (
              <motion.div
                key="certificates"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
              >
                <CertificatesList certificates={certificates} onShowToast={showToast} />
              </motion.div>
            )}

            {/* CHAPTER BROADCAST FEED */}
            {activeTab === 'announcements' && (
              <motion.div
                key="announcements"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
              >
                <AnnouncementsList announcements={announcements} />
              </motion.div>
            )}

            {/* CREATE EVENT (ORGANIZER DASHBOARD) */}
            {activeTab === 'create-event' && (
              <motion.div
                key="create-event"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
              >
                <OrganizerDashboard 
                  events={events} 
                  onPublishEvent={handlePublishEvent} 
                  onDeleteEvent={handleDeleteEvent} 
                  onShowToast={showToast} 
                />
              </motion.div>
            )}

            {/* BROADCAST CENTER (ORGANIZER BROADCAST FORM) */}
            {activeTab === 'broadcast' && (
              <motion.div
                key="broadcast"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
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

            {/* AI KNOWLEDGE BASE */}
            {activeTab === 'knowledge' && (
              <motion.div
                key="knowledge"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
              >
                <KnowledgeHub 
                  knowledgeDocs={knowledgeDocs} 
                  onUploadDoc={handleUploadKnowledgeDoc} 
                  onDeleteDoc={handleDeleteDoc} 
                />
              </motion.div>
            )}

            {/* WORKSHOP ANALYTICS GRAPH */}
            {activeTab === 'analytics' && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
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

                {/* GRAPH */}
                <div className="p-6 rounded-2xl border border-white/5 bg-[#111113] space-y-4">
                  <h3 className="font-display font-bold text-sm text-white">Workshop Registration Metrics</h3>
                  
                  <div className="space-y-3.5 pt-2">
                    {events.map((e, index) => {
                      const count = registrations.filter(r => r.eventId === e.id && r.status === 'REGISTERED').length;
                      const max = e.capacity || 100;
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

            {/* ADMIN USER CLEARANCES */}
            {activeTab === 'users' && (
              <motion.div
                key="users"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
              >
                <UserManagement usersList={usersList} onUpdateUser={handleUpdateUserProfile} />
              </motion.div>
            )}

            {/* ADMIN AUDIT TRAIL LOGS */}
            {activeTab === 'logs' && (
              <motion.div
                key="logs"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
              >
                <AuditLogs activityLogs={activityLogs} auditLogs={auditLogs} />
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </main>

      {/* INTERACTIVE XP XP FLOATING PARTICLES */}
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
