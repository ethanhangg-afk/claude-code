export type ProgramType = 'MD' | 'DO' | 'MD-PhD' | 'Other';
export type ApplicationType = 'AMCAS' | 'AACOMAS' | 'TMDSAS' | 'Direct';

export interface SecondaryEssay {
  id: string;
  prompt: string;
  essayText: string;
  maxWords?: number;
  limitType?: 'words' | 'characters';
  status: 'Not Started' | 'In Progress' | 'Under Review' | 'Completed';
}

export interface MedSchoolApplication {
  id: string;
  schoolName: string;
  programType: ProgramType;
  applicationType: ApplicationType;
  status: string;
  dateSubmittedPrimary?: string;
  dateReceivedSecondary?: string;
  dateSubmittedSecondary?: string;
  interviewDate?: string;
  decisionDate?: string;
  notes?: string;
  portalUrl?: string;
  lastUpdated: string;
  primaryDeadline?: string;
  secondaryDeadline?: string;
  primaryFee?: number;
  secondaryFee?: number;
  travelExpenses?: number;
  otherExpenses?: number;
  essays?: SecondaryEssay[];
}

export type UpdateType =
  | 'SECONDARY_REQUEST'
  | 'INTERVIEW_INVITE'
  | 'DECISION_ACCEPTED'
  | 'DECISION_REJECTED'
  | 'DECISION_WAITLIST'
  | 'STATUS_UPDATE'
  | 'OTHER';

export interface EmailUpdate {
  emailId: string;
  schoolName: string;
  updateType: UpdateType;
  extractedStatus: string;
  confidence: number;
  keyDetails: string;
  sender: string;
  date: string;
  snippet: string;
  actionRequired: boolean;
  actionDeadline?: string;
  actionLink?: string;
  status: 'pending' | 'applied' | 'dismissed';
}

export interface SyncHistoryLog {
  id: string;
  timestamp: string;
  emailsCheckedCount: number;
  updatesFoundCount: number;
}

export interface BugReport {
  id: string;
  userId?: string;
  userEmail?: string;
  title: string;
  description: string;
  category: 'UI/Layout' | 'Sync/Backup' | 'Lookup' | 'Other';
  severity: 'Low' | 'Medium' | 'High';
  timestamp: string;
  status: 'Open' | 'Resolved';
}
