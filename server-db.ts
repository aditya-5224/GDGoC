import fs from 'fs';
import path from 'path';
import { 
  User, 
  Event, 
  EventRegistration, 
  Attendance, 
  Certificate, 
  Announcement, 
  ChatMessage, 
  Notification, 
  Badge, 
  ActivityLog, 
  AuditLog, 
  LearningRoadmap,
  KnowledgeDocument,
  UserRole
} from './src/types';

interface Schema {
  users: User[];
  events: Event[];
  registrations: EventRegistration[];
  attendance: Attendance[];
  certificates: Certificate[];
  announcements: Announcement[];
  notifications: Notification[];
  activityLogs: ActivityLog[];
  auditLogs: AuditLog[];
  roadmaps: LearningRoadmap[];
  knowledgeDocs: KnowledgeDocument[];
}

const DB_FILE = path.join(process.cwd(), 'nexus_db.json');

// High-fidelity seed data
const DEFAULT_BADGES = [
  { id: 'b1', name: 'First Milestone', description: 'Attended your first GDGoC Nexus event.', icon: 'Award', points: 100 },
  { id: 'b2', name: 'AI Pioneer', description: 'Participated in a Generative AI Bootcamp.', icon: 'Sparkles', points: 200 },
  { id: 'b3', name: 'Flutter Nomad', description: 'Completed a Flutter development session.', icon: 'Smartphone', points: 150 },
  { id: 'b4', name: 'Cloud Cadet', description: 'Registered for a Cloud & Firebase workshop.', icon: 'Cloud', points: 200 },
  { id: 'b5', name: 'Code Champion', description: 'Contributed 10+ resource links or notes.', icon: 'GitBranch', points: 300 }
];

const INITIAL_DB: Schema = {
  users: [
    {
      id: 'u-student',
      email: 'yadi.tya5224@gmail.com', // Injected from metadata
      name: 'aditya',
      role: 'STUDENT',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
      joinDate: '2026-03-15',
      contributionPoints: 350,
      badges: ['b1', 'b2'],
      bio: 'Enthusiastic CS student majoring in AI & Mobile Computing. Passionate about Google Technologies.',
      skills: ['TypeScript', 'Flutter', 'Firebase'],
      interests: ['AI & ML', 'Mobile Dev', 'Cloud Architecture'],
      careerGoals: 'To become a Google Developer Expert (GDE) in Flutter & Firebase.'
    },
    {
      id: 'u-organizer',
      email: 'organizer@gdgoc.edu',
      name: 'Elena Rostova',
      role: 'ORGANIZER',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
      joinDate: '2025-09-10',
      contributionPoints: 1200,
      badges: ['b1', 'b2', 'b5'],
      bio: 'GDGoC Chapter Lead & Lead Event Organizer. Connecting students with tech industries.',
      skills: ['Project Management', 'Public Speaking', 'Google Cloud', 'Node.js'],
      interests: ['Community Growth', 'Web Dev', 'GenAI'],
      careerGoals: 'Building developer communities and running tech outreach.'
    },
    {
      id: 'u-admin',
      email: 'admin@gdgoc.edu',
      name: 'Professor Harrison',
      role: 'ADMIN',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
      joinDate: '2025-01-01',
      contributionPoints: 5000,
      badges: ['b1', 'b2', 'b3', 'b4', 'b5'],
      bio: 'Faculty Advisor for GDGoC Chapter. Professor of Computing & Software Engineering.',
      skills: ['Academic Advising', 'System Architecture', 'Database Management'],
      interests: ['Security', 'DevOps', 'Distributed Systems'],
      careerGoals: 'Enabling student excellence through official Google curriculum integrations.'
    }
  ],
  events: [
    {
      id: 'e-1',
      title: 'GenAI Bootcamp: From Prompts to Production',
      description: 'An immersive hands-on bootcamp exploring the Google GenAI SDK, function calling, structured json generation, and retrieval-augmented generation. Ideal for developers wanting to start building production apps.',
      banner: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800',
      category: 'Artificial Intelligence',
      tags: ['Gemini', 'RAG', 'TypeScript', 'Vertex AI'],
      speaker: 'Dr. Alicia Vance (Google Developer Expert)',
      venue: 'Main Science Auditorium & Google Meet',
      googleMeetLink: 'https://meet.google.com/abc-defg-hij',
      capacity: 250,
      registrationDeadline: '2026-07-09',
      date: '2026-07-10',
      time: '14:00',
      duration: '3 Hours',
      difficulty: 'BEGINNER',
      status: 'COMPLETED',
      eventType: 'HYBRID',
      sponsors: ['Google Developer Groups', 'Firebase', 'Vercel'],
      faqs: [
        { question: 'Do I need programming experience?', answer: 'Basic knowledge of JavaScript/TypeScript will help, but is not mandatory.' },
        { question: 'Will certificates be provided?', answer: 'Yes! Official GDGoC attendance certificates will be issued after scanning the QR.' }
      ],
      attendanceCode: 'GENAI_BOOT_2026'
    },
    {
      id: 'e-2',
      title: 'Flutter & Dart: Dynamic Custom Paint Mastery',
      description: 'Unlock the power of Flutter canvas! Learn CustomPaint, custom layouts, particle systems, and hardware-accelerated animations to take your UI craftsmanship to the peak.',
      banner: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
      category: 'Mobile Development',
      tags: ['Flutter', 'Dart', 'UI Design', 'Canvas'],
      speaker: 'Leo Carter (GDE Flutter)',
      venue: 'CS Laboratory Room 102',
      capacity: 60,
      registrationDeadline: '2026-07-14',
      date: '2026-07-15',
      time: '09:30',
      duration: '4 Hours',
      difficulty: 'INTERMEDIATE',
      status: 'COMPLETED',
      eventType: 'OFFLINE',
      sponsors: ['Flutter Global', 'JetBrains'],
      faqs: [
        { question: 'Should I install Flutter beforehand?', answer: 'Yes, please have Flutter SDK stable version set up on your machine.' }
      ],
      attendanceCode: 'FLUTTER_PAINT_45'
    },
    {
      id: 'e-3',
      title: 'Google Cloud & Firebase Hackathon 2026',
      description: 'A 24-hour physical prototyping challenge where teams build community-driven apps using Google Cloud Platform, Gemini APIs, Firestore, and Cloud Run. Compete for major swag and internship vouchers!',
      banner: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800',
      category: 'Hackathon',
      tags: ['Google Cloud', 'Firebase', 'Firestore', 'Docker'],
      speaker: 'Sarah Jenkins (GCP Advocate) & Mentors',
      venue: 'Innovation Hub, Floor 3',
      capacity: 150,
      registrationDeadline: '2026-07-27',
      date: '2026-07-28',
      time: '10:00',
      duration: '24 Hours',
      difficulty: 'ADVANCED',
      status: 'UPCOMING',
      eventType: 'OFFLINE',
      sponsors: ['Google Cloud', 'Firebase', 'Intel'],
      faqs: [
        { question: 'Can I participate individually?', answer: 'We support teams of 2 to 4. We will run team-matching before kickoff.' }
      ],
      attendanceCode: 'HACK_GCP_99'
    },
    {
      id: 'e-4',
      title: 'Web Performance: Lighthouse 100 Mastery',
      description: 'Deep dive into modern web core vitals: INP, LCP, CLS. Learn dynamic chunking, service workers, pre-rendering, and CSS optimization techniques to make your web apps instantly interactive.',
      banner: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
      category: 'Web Development',
      tags: ['React', 'Vite', 'Core Vitals', 'Performance'],
      speaker: 'Markus Aurel (Chrome Developer Relations)',
      venue: 'Google Meet Livestream',
      googleMeetLink: 'https://meet.google.com/xyz-qwe-rty',
      capacity: 500,
      registrationDeadline: '2026-08-04',
      date: '2026-08-05',
      time: '17:00',
      duration: '2 Hours',
      difficulty: 'INTERMEDIATE',
      status: 'UPCOMING',
      eventType: 'ONLINE',
      sponsors: ['Chrome Developers', 'Cloudflare'],
      faqs: [
        { question: 'Will this be recorded?', answer: 'Yes, the livestream link will be added to the Resources tab post-session.' }
      ],
      attendanceCode: 'LIGHTHOUSE_PERF'
    }
  ],
  registrations: [
    { id: 'reg-1', eventId: 'e-1', userId: 'u-student', status: 'REGISTERED', registeredAt: '2026-07-01 10:15' },
    { id: 'reg-2', eventId: 'e-2', userId: 'u-student', status: 'REGISTERED', registeredAt: '2026-07-12 14:30' },
    { id: 'reg-3', eventId: 'e-3', userId: 'u-student', status: 'REGISTERED', registeredAt: '2026-07-18 11:00' }
  ],
  attendance: [
    { id: 'att-1', eventId: 'e-1', userId: 'u-student', checkedInAt: '2026-07-10 14:05', geoLatitude: 37.7749, geoLongitude: -122.4194 },
    { id: 'att-2', eventId: 'e-2', userId: 'u-student', checkedInAt: '2026-07-15 09:35', geoLatitude: 37.7748, geoLongitude: -122.4192 }
  ],
  certificates: [
    {
      id: 'cert-1',
      studentName: 'aditys',
      eventName: 'GenAI Bootcamp: From Prompts to Production',
      date: 'July 10, 2026',
      organizerName: 'Elena Rostova',
      certificateId: 'NEXUS-CERT-GENAI-10395',
      qrVerificationUrl: 'https://ais-dev-hprqaxfuu2p4fomju63k3w-491329633209.asia-southeast1.run.app/verify/NEXUS-CERT-GENAI-10395',
      digitalSignature: 'SHA256:8f4c2e4d9b1a5e8c3f7d6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5',
      issuedAt: '2026-07-10 17:30'
    }
  ],
  announcements: [
    {
      id: 'ann-1',
      title: '✨ Welcome to GDGoC Nexus Community OS!',
      content: 'Hello GDGoC chapter members! We are super thrilled to launch our customized Nexus Operating System today. From now on, you do not need to fill 5 different Google Forms or wait on messy WhatsApp group files. All registrations, real-time QR attendance, downloadable verified certificates, custom AI career guidance, and Google resources are managed right here under your unified dashboard. Log in and try out your personal AI Mentor now!',
      isPinned: true,
      createdAt: '2026-07-19 09:00',
      authorName: 'Elena Rostova',
      authorRole: 'ORGANIZER',
      authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
    },
    {
      id: 'ann-2',
      title: '🏆 GCP & Firebase Hackathon: Mentors Released',
      content: 'We have finalized our industry mentors list for the upcoming 24h Hackathon on July 28th. Check out the resource tab to view the pre-hackathon setup checklists. Teams who want physical booth assignments should finalize their project abstracts before July 25th in the project showcase drawer.',
      isPinned: false,
      createdAt: '2026-07-19 14:15',
      authorName: 'Professor Harrison',
      authorRole: 'ADMIN',
      authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150'
    }
  ],
  notifications: [
    {
      id: 'n-1',
      userId: 'u-student',
      title: 'Certificate Issued!',
      message: 'Your official certificate for GenAI Bootcamp is generated. Download it from your dashboard now.',
      type: 'CERTIFICATE',
      isRead: false,
      createdAt: '2026-07-10 17:31'
    },
    {
      id: 'n-2',
      userId: 'u-student',
      title: 'Registration Confirmed',
      message: 'Your registration for Flutter Custom Paint Mastery is confirmed. See you at CS Lab 102.',
      type: 'CONFIRMATION',
      isRead: true,
      createdAt: '2026-07-12 14:30'
    }
  ],
  activityLogs: [
    { id: 'al-1', userId: 'u-student', userName: 'aditys', userRole: 'STUDENT', action: 'Scan QR Attendance', details: 'Successfully checked in to Flutter Painting workshop', createdAt: '2026-07-15 09:35' },
    { id: 'al-2', userId: 'u-organizer', userName: 'Elena Rostova', userRole: 'ORGANIZER', action: 'Create Announcement', details: 'Broadcasted Welcome message to all members', createdAt: '2026-07-19 09:00' }
  ],
  auditLogs: [
    { id: 'aud-1', action: 'DATABASE_SEED', performedBy: 'System Engine', details: 'Bootstrapped community relational mock database', createdAt: '2026-07-19 21:00' }
  ],
  roadmaps: [
    {
      id: 'r-1',
      userId: 'u-student',
      title: 'Full-Stack Developer (Google Cloud Specialization)',
      category: 'Cloud Development',
      progress: 60,
      nodes: [
        { id: 'rn-1', title: 'TypeScript Foundations', description: 'Advanced types, generics, and structural type systems.', status: 'COMPLETED', resources: ['TS Official handbook', 'GDGoC Advanced TS Workshop'] },
        { id: 'rn-2', title: 'Express & Node Server Architecture', description: 'Handling secure routing, middlewares, and API rate-limiting.', status: 'COMPLETED', resources: ['Express official docs', 'Nexus Backend Template'] },
        { id: 'rn-3', title: 'Firebase Authentication & Firestore', description: 'Realtime database listeners, security rules, and Google Sign-in flow.', status: 'IN_PROGRESS', resources: ['Firebase Codelabs', 'GDGoC GenAI Bootcamp'] },
        { id: 'rn-4', title: 'Cloud Run Deployment with Docker', description: 'Containerizing Node/Express, managing variables, setting up CI/CD workflows.', status: 'NOT_STARTED', resources: ['GCP Cloud Run Codelab', 'Docker Mastery Guide'] }
      ]
    }
  ],
  knowledgeDocs: [
    {
      id: 'kd-1',
      title: 'GenAI Bootcamp Workshop Notes',
      fileName: 'genai-bootcamp-notes.md',
      fileSize: '4.8 KB',
      mimeType: 'text/markdown',
      uploadedBy: 'Elena Rostova',
      uploadedAt: '2026-07-11 10:00',
      chunksCount: 6
    },
    {
      id: 'kd-2',
      title: 'Firebase security rules & firestore schema blueprint',
      fileName: 'firestore-blueprint-guidelines.pdf',
      fileSize: '1.2 MB',
      mimeType: 'application/pdf',
      uploadedBy: 'Elena Rostova',
      uploadedAt: '2026-07-12 11:30',
      chunksCount: 15
    }
  ]
};

class DatabaseManager {
  private data: Schema;

  constructor() {
    this.data = { ...INITIAL_DB };
    this.load();
  }

  private load() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const fileContent = fs.readFileSync(DB_FILE, 'utf-8');
        this.data = JSON.parse(fileContent);
        console.log('Successfully loaded persistent Nexus DB from disk.');
      } else {
        this.save();
      }
    } catch (e) {
      console.error('Error loading database, resetting to seeds:', e);
      this.data = { ...INITIAL_DB };
    }
  }

  private save() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (e) {
      console.error('Failed to persist database file:', e);
    }
  }

  // Table getters
  public getUsers() { return this.data.users; }
  public getEvents() { return this.data.events; }
  public getRegistrations() { return this.data.registrations; }
  public getAttendance() { return this.data.attendance; }
  public getCertificates() { return this.data.certificates; }
  public getAnnouncements() { return this.data.announcements; }
  public getNotifications() { return this.data.notifications; }
  public getActivityLogs() { return this.data.activityLogs; }
  public getAuditLogs() { return this.data.auditLogs; }
  public getRoadmaps() { return this.data.roadmaps; }
  public getKnowledgeDocs() { return this.data.knowledgeDocs; }

  // Query / Insertion utilities
  public getUserById(id: string) { return this.data.users.find(u => u.id === id); }
  
  public updateUser(user: Partial<User> & { id: string }) {
    const idx = this.data.users.findIndex(u => u.id === user.id);
    if (idx !== -1) {
      this.data.users[idx] = { ...this.data.users[idx], ...user };
      this.save();
      return this.data.users[idx];
    }
    return null;
  }

  public addEvent(event: Omit<Event, 'id'>) {
    const newEvent: Event = {
      ...event,
      id: `e-${Date.now()}`
    };
    this.data.events.push(newEvent);
    this.save();
    this.logAudit('CREATE_EVENT', `Created event "${event.title}"`, 'Elena Rostova');
    return newEvent;
  }

  public updateEvent(event: Partial<Event> & { id: string }) {
    const idx = this.data.events.findIndex(e => e.id === event.id);
    if (idx !== -1) {
      this.data.events[idx] = { ...this.data.events[idx], ...event };
      this.save();
      this.logAudit('UPDATE_EVENT', `Updated details for event "${this.data.events[idx].title}"`, 'Elena Rostova');
      return this.data.events[idx];
    }
    return null;
  }

  public deleteEvent(id: string) {
    const event = this.data.events.find(e => e.id === id);
    if (!event) return false;

    // Relational cascading deletions
    this.data.events = this.data.events.filter(e => e.id !== id);
    this.data.registrations = this.data.registrations.filter(r => r.eventId !== id);
    this.data.attendance = this.data.attendance.filter(a => a.eventId !== id);

    this.save();
    this.logAudit('DELETE_EVENT', `Deleted event "${event.title}" and cascade-removed all associated registrations & attendance records`, 'Elena Rostova');
    return true;
  }

  public registerForEvent(eventId: string, userId: string) {
    const event = this.data.events.find(e => e.id === eventId);
    if (!event) throw new Error('Event not found');

    const existingReg = this.data.registrations.find(r => r.eventId === eventId && r.userId === userId);
    if (existingReg && existingReg.status === 'REGISTERED') {
      return existingReg;
    }

    const currentRegCount = this.data.registrations.filter(r => r.eventId === eventId && r.status === 'REGISTERED').length;
    const isWaitlisted = currentRegCount >= event.capacity;

    const newReg: EventRegistration = {
      id: `reg-${Date.now()}`,
      eventId,
      userId,
      status: isWaitlisted ? 'WAITLISTED' : 'REGISTERED',
      registeredAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    if (existingReg) {
      existingReg.status = newReg.status;
      existingReg.registeredAt = newReg.registeredAt;
    } else {
      this.data.registrations.push(newReg);
    }

    this.addNotification(
      userId,
      isWaitlisted ? 'Joined Event Waitlist' : 'Registration Confirmed!',
      isWaitlisted 
        ? `You have been added to the waitlist for "${event.title}". We will notify you if a seat opens up.`
        : `Your seat is successfully reserved for "${event.title}". See you there!`,
      isWaitlisted ? 'WAITLIST' : 'CONFIRMATION'
    );

    this.save();
    return newReg;
  }

  public cancelRegistration(eventId: string, userId: string) {
    const reg = this.data.registrations.find(r => r.eventId === eventId && r.userId === userId);
    if (reg) {
      reg.status = 'CANCELLED';

      // Check if there are waitlisted members to promote
      const event = this.data.events.find(e => e.id === eventId);
      if (event) {
        const firstWaitlist = this.data.registrations.find(r => r.eventId === eventId && r.status === 'WAITLISTED');
        if (firstWaitlist) {
          firstWaitlist.status = 'REGISTERED';
          this.addNotification(
            firstWaitlist.userId,
            'Waitlist Promoted!',
            `Good news! A seat became available. You are registered for "${event.title}".`,
            'CONFIRMATION'
          );
        }
      }

      this.save();
      return true;
    }
    return false;
  }

  public checkInAttendance(eventId: string, userId: string, code: string, lat?: number, lon?: number) {
    const event = this.data.events.find(e => e.id === eventId);
    if (!event) throw new Error('Event not found');
    if (event.attendanceCode !== code) {
      throw new Error('Incorrect event attendance code / QR checksum');
    }

    // Verify duplication
    const exist = this.data.attendance.find(a => a.eventId === eventId && a.userId === userId);
    if (exist) {
      return exist;
    }

    const newAttendance: Attendance = {
      id: `att-${Date.now()}`,
      eventId,
      userId,
      checkedInAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      geoLatitude: lat,
      geoLongitude: lon
    };

    this.data.attendance.push(newAttendance);

    // Auto-generate Certificate for this completed event
    const user = this.getUserById(userId);
    if (user) {
      // Award Contribution Points (50 points for attendance)
      user.contributionPoints += 50;

      // Auto-issue Certificate
      const certId = `NEXUS-CERT-${event.category.substring(0, 3).toUpperCase()}-${Math.floor(10000 + Math.random() * 90000)}`;
      const newCertificate: Certificate = {
        id: `cert-${Date.now()}`,
        studentName: user.name,
        eventName: event.title,
        date: new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        organizerName: event.speaker,
        certificateId: certId,
        qrVerificationUrl: `https://ais-dev-hprqaxfuu2p4fomju63k3w-491329633209.asia-southeast1.run.app/verify/${certId}`,
        digitalSignature: `SHA256:${Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('')}`,
        issuedAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
      };
      
      this.data.certificates.push(newCertificate);
      
      this.addNotification(
        userId,
        '✨ Verified Certificate Ready!',
        `Congratulations on attending "${event.title}". Your official signed certificate is ready for download.`,
        'CERTIFICATE'
      );

      // Check badge unlocking milestones
      const attendanceCount = this.data.attendance.filter(a => a.userId === userId).length;
      if (attendanceCount === 1 && !user.badges.includes('b1')) {
        user.badges.push('b1');
        user.contributionPoints += 100;
        this.addNotification(userId, '🏆 Badge Unlocked: First Milestone!', 'You earned the First Milestone badge!', 'GENERAL');
      }
      if (event.tags.includes('Gemini') && !user.badges.includes('b2')) {
        user.badges.push('b2');
        user.contributionPoints += 200;
        this.addNotification(userId, '🏆 Badge Unlocked: AI Pioneer!', 'You earned the AI Pioneer badge!', 'GENERAL');
      }
    }

    this.save();
    return newAttendance;
  }

  public addAnnouncement(announcement: Omit<Announcement, 'id' | 'createdAt'>) {
    const newAnn: Announcement = {
      ...announcement,
      id: `ann-${Date.now()}`,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    this.data.announcements.unshift(newAnn);

    // Notify all users of the new announcement
    this.data.users.forEach(user => {
      this.addNotification(
        user.id,
        '📢 Chapter Announcement!',
        `${newAnn.title} - posted by ${newAnn.authorName}`,
        'ANNOUNCEMENT'
      );
    });

    this.save();
    return newAnn;
  }

  public addKnowledgeDoc(doc: Omit<KnowledgeDocument, 'id' | 'uploadedAt' | 'chunksCount'>) {
    const newDoc: KnowledgeDocument = {
      ...doc,
      id: `kd-${Date.now()}`,
      uploadedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      chunksCount: Math.floor(4 + Math.random() * 12)
    };
    this.data.knowledgeDocs.push(newDoc);
    this.save();
    return newDoc;
  }

  public deleteKnowledgeDoc(id: string) {
    this.data.knowledgeDocs = this.data.knowledgeDocs.filter(d => d.id !== id);
    this.save();
    return true;
  }

  public addNotification(userId: string, title: string, message: string, type: 'REMINDER' | 'CONFIRMATION' | 'CERTIFICATE' | 'ANNOUNCEMENT' | 'WAITLIST' | 'GENERAL') {
    const newNotification: Notification = {
      id: `n-${Date.now()}-${Math.floor(Math.random()*1000)}`,
      userId,
      title,
      message,
      type,
      isRead: false,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    this.data.notifications.unshift(newNotification);
    this.save();
    return newNotification;
  }

  public markNotificationsRead(userId: string) {
    this.data.notifications.forEach(n => {
      if (n.userId === userId) {
        n.isRead = true;
      }
    });
    this.save();
  }

  public updateRoadmapNodeStatus(userId: string, nodeId: string, status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED') {
    const roadmap = this.data.roadmaps.find(r => r.userId === userId);
    if (roadmap) {
      const node = roadmap.nodes.find(n => n.id === nodeId);
      if (node) {
        const oldStatus = node.status;
        node.status = status;

        // Recalculate progress %
        const completed = roadmap.nodes.filter(n => n.status === 'COMPLETED').length;
        roadmap.progress = Math.round((completed / roadmap.nodes.length) * 100);

        if (status === 'COMPLETED' && oldStatus !== 'COMPLETED') {
          const user = this.getUserById(userId);
          if (user) {
            user.contributionPoints += 25; // Award 25 points per milestone
          }
        }
        this.save();
        return roadmap;
      }
    }
    return null;
  }

  public logAudit(action: string, details: string, performedBy: string) {
    const log: AuditLog = {
      id: `aud-${Date.now()}`,
      action,
      details,
      performedBy,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    this.data.auditLogs.unshift(log);
    this.save();
  }

  public logActivity(userId: string, userName: string, role: UserRole, action: string, details: string) {
    const log: ActivityLog = {
      id: `al-${Date.now()}`,
      userId,
      userName,
      userRole: role,
      action,
      details,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    this.data.activityLogs.unshift(log);
    this.save();
  }
}

export const db = new DatabaseManager();
export const BADGES = DEFAULT_BADGES;
