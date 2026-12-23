export type ViewId =
  | 'overview'
  | 'meets'
  | 'programmes'
  | 'reflective'
  | 'webinars'
  | 'desk';

export type CrsTrack =
  | 'Pearson BTEC Business'
  | 'Pearson BTEC Engineering'
  | 'SCAD Art & Design'
  | 'Health & Social Care'
  | 'Sustainability & SUMAS';

export type ClientRegion = 'India' | 'Gulf & Dubai' | 'International';

export type AdvisoryFocus =
  | 'Initial Family Consultation'
  | 'Reflective Project Supervision'
  | 'CRS & DP Coursework Pacing'
  | 'University Recognition & Framing';

export type DayWindow =
  | 'Weekday Afternoon'
  | 'Weekday Evening'
  | 'Weekend Morning'
  | 'Weekend Afternoon';

export type PpsTheme =
  | 'Personal Development'
  | 'Intercultural Understanding'
  | 'Effective Communication'
  | 'Thinking Processes'
  | 'Applied Ethics';

export type RpFormat = 'written_3000' | 'alternative_format';

export interface OnlineMeetRecord {
  id: string;
  focus: AdvisoryFocus;
  region: ClientRegion;
  dayWindow: DayWindow;
  crsTrack: string;
  studentYear: string;
  goalNote: string;
  status: 'requested' | 'cancelled';
  createdAt: string;
}

export interface WebinarRecord {
  id: string;
  index: string;
  title: string;
  audience: string;
  topicTag: string;
  scheduleLabel: string;
  formatLabel: string;
  summary: string;
  agenda: string[];
}

export interface PracticePillar {
  index: string;
  title: string;
  focus: AdvisoryFocus;
  summary: string;
  scopeNote: string;
}

export interface WhoWeAdviseItem {
  index: string;
  title: string;
  regionLabel: string;
  description: string;
  focus: string;
}

export interface RpStage {
  id: string;
  index: string;
  title: string;
  hoursTarget: string;
  summary: string;
  milestones: {
    id: string;
    label: string;
    detail: string;
  }[];
}

export interface RpCriterion {
  id: string;
  code: string;
  title: string;
  maxMarks: number;
  checks: {
    id: string;
    label: string;
  }[];
}

export interface RppfCheckpoint {
  id: 'initial' | 'interim' | 'final';
  code: string;
  title: string;
  timing: string;
  prompt: string;
}

export interface RpProgressState {
  selectedTrack: CrsTrack;
  format: RpFormat;
  wordCount: number;
  completedMilestones: string[];
  checkedCriteria: string[];
  rppfNotes: {
    initial: string;
    interim: string;
    final: string;
  };
  lastSavedAt: string | null;
}

export interface ProgrammeTier {
  id: string;
  index: string;
  title: string;
  cadence: string;
  feeNote: string;
  summary: string;
  bestFor: string;
  includes: string[];
  ctaLabel: string;
}

export interface EnquiryRecord {
  id: string;
  fullName: string;
  email: string;
  studentYear: string;
  crsProvider: string;
  region: ClientRegion;
  programmeInterest: string;
  message: string;
  submittedAt: string;
}

export interface PacingItem {
  term: string;
  crsDeadline: string;
  dpPressure: string;
  rpMilestone: string;
  mentorFocus: string;
}

export interface DilemmaExample {
  track: CrsTrack;
  weakTopic: string;
  whyWeak: string;
  strongQuestion: string;
  ethicalTension: string;
  primaryLens: string;
}
