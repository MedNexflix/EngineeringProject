// Core Types
export interface User {
  id: string;
  studentId?: string;
  email: string;
  name: string;
  program?: string;
  enrollmentStatus?: EnrollmentStatus;
}

export interface AuthResult {
  user: User | null;
  error?: string;
}

export interface LatLng {
  lat: number;
  lng: number;
}

export interface LocationPoint {
  id: string;
  name: string;
  description: string;
  coordinates: LatLng;
  imageUrls: string[];
  services: Record<string, string>;
  accessibility: AccessibilityInfo;
  hours: OperatingHours;
}

export interface TourRoute {
  id: string;
  name: string;
  description: string;
  waypoints: LocationPoint[];
  estimatedDuration: number; // in minutes
  distance: number; // in meters
  difficulty: DifficultyLevel;
}

export interface StudentProfile {
  studentId: string;
  name: string;
  email: string;
  program: string;
  gpa: number;
  currentCourses: Course[];
  status: EnrollmentStatus;
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: Date;
  type: MessageType;
  attachments: string[];
}

export interface Chat {
  id: string;
  name: string;
  type: ChatType;
  participants: string[];
  createdBy: string;
  createdAt: Date;
}

export interface Request {
  id: string;
  userId: string;
  type: RequestType;
  title: string;
  description: string;
  status: RequestStatus;
  attachments: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ApplicationOpportunity {
  id: string;
  title: string;
  description: string;
  deadline: Date;
  requirements: string[];
  category: ApplicationCategory;
}

export interface UserApplication {
  id: string;
  userId: string;
  opportunityId: string;
  formData: Record<string, any>;
  status: ApplicationStatus;
  submittedAt: Date;
}

// Enums
export enum EnrollmentStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  GRADUATED = 'graduated',
  SUSPENDED = 'suspended'
}

export enum DifficultyLevel {
  EASY = 'easy',
  MODERATE = 'moderate',
  CHALLENGING = 'challenging'
}

export enum MessageType {
  TEXT = 'text',
  IMAGE = 'image',
  FILE = 'file',
  SYSTEM = 'system'
}

export enum ChatType {
  DIRECT = 'direct',
  GROUP = 'group'
}

export enum RequestType {
  TRANSCRIPT = 'transcript',
  ENROLLMENT_VERIFICATION = 'enrollment_verification',
  GRADE_CHANGE = 'grade_change',
  COURSE_WITHDRAWAL = 'course_withdrawal',
  OTHER = 'other'
}

export enum RequestStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  REJECTED = 'rejected'
}

export enum ApplicationCategory {
  SCHOLARSHIP = 'scholarship',
  HOUSING = 'housing',
  PROGRAM = 'program',
  INTERNSHIP = 'internship'
}

export enum ApplicationStatus {
  DRAFT = 'draft',
  SUBMITTED = 'submitted',
  UNDER_REVIEW = 'under_review',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected'
}

// Supporting Interfaces
export interface AccessibilityInfo {
  wheelchairAccessible: boolean;
  elevatorAccess: boolean;
  brailleSignage: boolean;
  audioAssistance: boolean;
  notes?: string;
}

export interface OperatingHours {
  monday?: TimeRange;
  tuesday?: TimeRange;
  wednesday?: TimeRange;
  thursday?: TimeRange;
  friday?: TimeRange;
  saturday?: TimeRange;
  sunday?: TimeRange;
  holidays?: string;
}

export interface TimeRange {
  open: string; // HH:MM format
  close: string; // HH:MM format
}

export interface Course {
  id: string;
  code: string;
  name: string;
  credits: number;
  instructor: string;
  schedule: CourseSchedule[];
}

export interface CourseSchedule {
  day: string;
  startTime: string;
  endTime: string;
  location: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  createdAt: Date;
  read: boolean;
}

export enum NotificationType {
  ACADEMIC = 'academic',
  DEADLINE = 'deadline',
  SYSTEM = 'system',
  CHAT = 'chat',
  REQUEST = 'request'
}