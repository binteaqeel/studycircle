export type ScreenId =| 'welcome'| 'signin'| 'discover'| 'profile'| 'build-request'| 'sessions'| 'history';

export type StudyIntent = 'Learn together' | 'Get help' | 'Offer help';

export type LocationMode = 'On campus + online' | 'On campus' | 'Online';

export interface SharedCourseDetail {
  code: string;
  name: string;
  needsHelp: string;
  canHelp: string;
}

export interface AvailabilityDay {
  dayShort: string;
  dateNum: string;
  timeRange: string | null;
  note: string;
}

export interface StudyPartner {
  id: string;
  name: string;
  firstName: string;
  year: string;
  major: string;
  university: string;
  avatarUrl?: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  primaryCourseCode: string;
  primaryCourseName: string;
  courses: string[];
  topics: string[];
  intent: StudyIntent;
  bio: string;
  availabilityLabel: string;
  availabilityOrder: number;
  locationMode: LocationMode;
  sharedAvailability: boolean;
  quote: string;
  studyStyle: string[];
  responseTime: string;
  sharedCourses: SharedCourseDetail[];
  weeklyBlocks: AvailabilityDay[];
  matchScore: number;
}

export interface FilterState {
  search: string;
  courses: string[];
  topic: string;
  intents: StudyIntent[];
  location: 'all' | 'campus' | 'online';
  sharedAvailabilityOnly: boolean;
  sortBy: 'best' | 'earliest' | 'courses';
}

export interface StudySessionItem {
  id: string;
  partnerId: string;
  status: 'incoming' | 'sent' | 'upcoming' | 'completed';
  courseCode: string;
  courseName: string;
  topic: string;
  title: string;
  agenda: string;
  dateShort: string;
  dateFull: string;
  dayBigNum?: string;
  dayHeader?: string;
  timeRange: string;
  durationMinutes: number;
  locationType: 'campus' | 'online';
  locationDetail: string;
  timeAgo?: string;
  monthTag?: string;
}

export interface ProposalPrefill {
  courseCode?: string;
  topic?: string;
  title?: string;
  agenda?: string;
  dateShort?: string;
  startTime?: string;
  endTime?: string;
  locationType?: 'campus' | 'online';
  locationDetail?: string;
}