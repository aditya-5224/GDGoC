/**
 * GDGoC Nexus Database & Application Types
 */

export type UserRole = 'STUDENT' | 'ORGANIZER' | 'ADMIN';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar: string;
  joinDate: string;
  contributionPoints: number;
  badges: string[]; // Badge IDs
  bio?: string;
  skills: string[];
  interests: string[];
  careerGoals?: string;
}

export type EventStatus = 'DRAFT' | 'UPCOMING' | 'COMPLETED';
export type EventType = 'ONLINE' | 'OFFLINE' | 'HYBRID';
export type DifficultyLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';

export interface EventFAQ {
  question: string;
  answer: string;
}

export interface EventResource {
  title: string;
  url: string;
  type: 'SLIDES' | 'PDF' | 'PPT' | 'ASSIGNMENT' | 'GITHUB' | 'RECORDING' | 'DRIVE' | 'ARTICLE';
}

export interface Event {
  id: string;
  title: string;
  description: string;
  banner: string;
  category: string;
  tags: string[];
  speaker: string;
  venue: string;
  googleMeetLink?: string;
  capacity: number;
  registrationDeadline: string;
  date: string;
  time: string;
  duration: string;
  difficulty: DifficultyLevel;
  status: EventStatus;
  eventType: EventType;
  sponsors: string[];
  faqs: EventFAQ[];
  attendanceCode?: string; // QR / shortcode for checking in
}

export type RegistrationStatus = 'REGISTERED' | 'CANCELLED' | 'WAITLISTED';

export interface EventRegistration {
  id: string;
  eventId: string;
  userId: string;
  status: RegistrationStatus;
  registeredAt: string;
}

export interface Attendance {
  id: string;
  eventId: string;
  userId: string;
  checkedInAt: string;
  verifiedBy?: string;
  geoLatitude?: number;
  geoLongitude?: number;
}

export interface Certificate {
  id: string;
  studentName: string;
  eventName: string;
  date: string;
  organizerName: string;
  certificateId: string;
  qrVerificationUrl: string;
  digitalSignature: string;
  issuedAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  isPinned: boolean;
  createdAt: string;
  authorName: string;
  authorRole: UserRole;
  authorAvatar: string;
}

export interface ChatMessage {
  id: string;
  sessionId: string;
  senderId: string;
  senderName: string;
  senderRole: 'USER' | 'AI';
  content: string;
  createdAt: string;
}

export type NotificationType = 
  | 'REMINDER' 
  | 'CONFIRMATION' 
  | 'CERTIFICATE' 
  | 'ANNOUNCEMENT' 
  | 'WAITLIST' 
  | 'GENERAL';

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
  isRead: boolean;
  createdAt: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  points: number;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  action: string;
  details: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  action: string;
  performedBy: string;
  details: string;
  ipAddress?: string;
  createdAt: string;
}

export interface LearningRoadmapNode {
  id: string;
  title: string;
  description: string;
  status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
  resources: string[];
}

export interface LearningRoadmap {
  id: string;
  userId: string;
  title: string;
  category: string;
  progress: number;
  nodes: LearningRoadmapNode[];
}

export interface KnowledgeDocument {
  id: string;
  title: string;
  fileName: string;
  fileSize: string;
  mimeType: string;
  uploadedBy: string;
  uploadedAt: string;
  chunksCount: number;
}
