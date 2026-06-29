import React, { useState, useEffect } from 'react';
import {
  googleSignIn,
  logout,
  initAuth,
  getAccessToken
} from './firebase';
import { User } from 'firebase/auth';
import { firestoreService } from './data/firestoreService';
import {
  MedSchoolApplication,
  EmailUpdate,
  SyncHistoryLog,
  ProgramType,
  ApplicationType
} from './types';
import {
  Plus,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  HelpCircle,
  FileSpreadsheet,
  Grid,
  List,
  Mail,
  User as UserIcon,
  LogOut,
  ChevronRight,
  ShieldCheck,
  AlertCircle,
  Heart,
  Download,
  Upload,
  Calendar as CalendarIcon,
  BookOpen,
  DollarSign,
  Layers,
  X,
  Sun,
  Moon,
  Bug
} from 'lucide-react';
import StatsPanel from './components/StatsPanel';
import ApplicationCard from './components/ApplicationCard';
import BugReportModal from './components/BugReportModal';
import { getOfflineSchoolAdmissions } from './data/schoolAdmissionsDatabase';
import AddEditModal from './components/AddEditModal';
import DonateModal from './components/DonateModal';
import KanbanBoard from './components/KanbanBoard';
import CalendarView from './components/CalendarView';
import EssayManager from './components/EssayManager';
import CostTracker from './components/CostTracker';
import LandingPage from './components/LandingPage';

// Sample mock applications for first-time onboarding so the screen is never empty
const DEFAULT_APPLICATIONS: MedSchoolApplication[] = [
  {
    id: '1',
    schoolName: 'Harvard Medical School',
    programType: 'MD',
    applicationType: 'AMCAS',
    status: 'Secondary Received',
    dateSubmittedPrimary: '2026-06-01',
    dateReceivedSecondary: '2026-06-15',
    lastUpdated: '2026-06-15',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-10-22',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Oct 22. Highly competitive. Typically requires 4 essay prompts including standard diversity and adversity essays.'
  },
  {
    id: '2',
    schoolName: 'Johns Hopkins School of Medicine',
    programType: 'MD-PhD',
    applicationType: 'AMCAS',
    status: 'Interview Scheduled',
    dateSubmittedPrimary: '2026-06-03',
    dateReceivedSecondary: '2026-06-18',
    dateSubmittedSecondary: '2026-06-25',
    interviewDate: '2026-10-15',
    lastUpdated: '2026-06-25',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-01',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 1. Requires complete course history pre-requisites. Typically has 4 secondary prompts.'
  },
  {
    id: '3',
    schoolName: 'Mayo Clinic Alix School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    status: 'Primary Submitted',
    dateSubmittedPrimary: '2026-06-05',
    lastUpdated: '2026-06-05',
    primaryDeadline: '2026-10-01',
    secondaryDeadline: '2026-10-15',
    notes: 'Primary Deadline: Oct 1. Secondary Deadline: Oct 15. One of the earliest deadlines. Focus on service and academic excellence. Typically has 2-3 essay prompts.'
  }
];

export default function App() {
  // Auth state
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Application tracker states
  const [applications, setApplications] = useState<MedSchoolApplication[]>([]);
  const [detectedUpdates, setDetectedUpdates] = useState<EmailUpdate[]>([]);
  const [syncHistory, setSyncHistory] = useState<SyncHistoryLog[]>([]);

  // Backup synchronization state
  const [lastBackupTime, setLastBackupTime] = useState<string | null>(() => {
    return localStorage.getItem('medpath_last_backup_time');
  });

  const updateBackupTime = () => {
    const now = new Date().toISOString();
    setLastBackupTime(now);
    localStorage.setItem('medpath_last_backup_time', now);
  };

  const formatLastBackup = (isoString: string | null) => {
    if (!isoString) return 'Never';
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    } catch (e) {
      return 'Never';
    }
  };

  // Filtering / UI states
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [programFilter, setProgramFilter] = useState('All');
  const [serviceFilter, setServiceFilter] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'name' | 'lastUpdated' | 'status'>('lastUpdated');
  const [activeTab, setActiveTab] = useState<'home' | 'applications' | 'kanban' | 'calendar' | 'essays' | 'financials'>('home');

  // Theme support
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const storedTheme = localStorage.getItem('medpath_theme');
    if (storedTheme === 'dark' || storedTheme === 'light') {
      return storedTheme;
    }
    return 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('medpath_theme', theme);
  }, [theme]);

  // Modal control states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingApp, setEditingApp] = useState<MedSchoolApplication | null>(null);

  // Synchronizing loader
  const [isSyncing, setIsSyncing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [isBugModalOpen, setIsBugModalOpen] = useState(false);

  // On mount: load stored applications and configure auth listener
  useEffect(() => {
    // Load local state
    const storedApps = localStorage.getItem('medpath_applications');
    if (storedApps) {
      setApplications(JSON.parse(storedApps));
    } else {
      setApplications(DEFAULT_APPLICATIONS);
      localStorage.setItem('medpath_applications', JSON.stringify(DEFAULT_APPLICATIONS));
    }

    const storedUpdates = localStorage.getItem('medpath_detected_updates');
    if (storedUpdates) {
      setDetectedUpdates(JSON.parse(storedUpdates));
    }

    const storedLogs = localStorage.getItem('medpath_sync_history');
    if (storedLogs) {
      setSyncHistory(JSON.parse(storedLogs));
    }

    // Init Firebase auth
    initAuth(
      (currentUser, accessToken) => {
        setUser(currentUser);
        setToken(accessToken);
      },
      () => {
        setUser(null);
        setToken(null);
      }
    );
  }, []);

  // Fetch from Firestore on login or migrate local state
  useEffect(() => {
    if (!user) return;

    const syncWithFirestore = async () => {
      setIsSyncing(true);
      try {
        const firestoreData = await firestoreService.fetchUserData(user.uid);
        
        // If the user already has data in Firestore, use it
        if (firestoreData.applications && firestoreData.applications.length > 0) {
          setApplications(firestoreData.applications);
          localStorage.setItem('medpath_applications', JSON.stringify(firestoreData.applications));
          
          setDetectedUpdates(firestoreData.detectedUpdates);
          localStorage.setItem('medpath_detected_updates', JSON.stringify(firestoreData.detectedUpdates));
          
          setSyncHistory(firestoreData.syncHistory);
          localStorage.setItem('medpath_sync_history', JSON.stringify(firestoreData.syncHistory));
          
          setSuccessMessage('Successfully restored your applications from the cloud!');
          updateBackupTime();
        } else {
          // Otherwise, back up their current local data to Firestore so they don't lose progress
          const localApps = localStorage.getItem('medpath_applications');
          const localUpdates = localStorage.getItem('medpath_detected_updates');
          const localHistory = localStorage.getItem('medpath_sync_history');

          const appsList = localApps ? JSON.parse(localApps) : DEFAULT_APPLICATIONS;
          const updatesList = localUpdates ? JSON.parse(localUpdates) : [];
          const historyList = localHistory ? JSON.parse(localHistory) : [];

          await firestoreService.saveAllData(user.uid, {
            applications: appsList,
            detectedUpdates: updatesList,
            syncHistory: historyList
          });
          
          // Refresh state
          setApplications(appsList);
          setDetectedUpdates(updatesList);
          setSyncHistory(historyList);
          updateBackupTime();
        }
      } catch (err) {
        console.error('Error syncing with Firestore:', err);
        setErrorMessage('Could not load or back up data to Firebase. Using local offline mode.');
        setTimeout(() => setErrorMessage(null), 5000);
      } finally {
        setIsSyncing(false);
      }
    };

    syncWithFirestore();
  }, [user]);

  // Sync state helpers with localStorage
  const saveAppsToStorage = (newApps: MedSchoolApplication[]) => {
    setApplications(newApps);
    localStorage.setItem('medpath_applications', JSON.stringify(newApps));
  };

  const saveUpdatesToStorage = (newUpdates: EmailUpdate[]) => {
    setDetectedUpdates(newUpdates);
    localStorage.setItem('medpath_detected_updates', JSON.stringify(newUpdates));
  };

  const saveHistoryToStorage = (newLogs: SyncHistoryLog[]) => {
    setSyncHistory(newLogs);
    localStorage.setItem('medpath_sync_history', JSON.stringify(newLogs));
  };

  // Google OAuth Login
  const handleLogin = async () => {
    setIsLoggingIn(true);
    setErrorMessage(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setToken(result.accessToken);
        setSuccessMessage('Successfully connected to Gmail!');
      }
    } catch (err: any) {
      console.error('Sign-in failed:', err);
      setErrorMessage(err.message || 'Gmail OAuth login failed. Please try again.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      setToken(null);
      setSuccessMessage('Signed out successfully.');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  // Sync Emails from server (Express API -> Gmail API -> Gemini Parser)
  const handleGmailSync = async () => {
    const currentToken = token || (await getAccessToken());
    if (!currentToken) {
      setErrorMessage('Access token expired or missing. Please sign in again.');
      return;
    }

    setIsSyncing(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/sync-emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          accessToken: currentToken,
          limit: 15,
        }),
      });

      if (!response.ok) {
        let errorData;
        try {
          errorData = await response.json();
        } catch (e) {
          const text = await response.text();
          errorData = { error: `Server returned status ${response.status}` };
        }
        throw new Error(errorData.error || 'Server failed to sync emails');
      }

      const data = await response.json() as { updates: EmailUpdate[] };
      const fetchedUpdates = data.updates || [];

      // Merge new updates with existing, avoiding duplicates based on emailId
      const existingIds = new Set(detectedUpdates.map((u) => u.emailId));
      const filteredNewUpdates = fetchedUpdates
        .filter((u) => !existingIds.has(u.emailId))
        .map((u) => ({ ...u, status: 'pending' as const }));

      const updatedDetections = [...filteredNewUpdates, ...detectedUpdates];
      saveUpdatesToStorage(updatedDetections);

      // Save a run log
      const newLog: SyncHistoryLog = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toISOString(),
        emailsCheckedCount: 15,
        updatesFoundCount: filteredNewUpdates.length,
      };
      saveHistoryToStorage([newLog, ...syncHistory]);

      // Save new updates and the run log to Firestore if user is logged in
      if (user) {
        try {
          for (const update of filteredNewUpdates) {
            await firestoreService.saveDetectedUpdate(user.uid, update);
          }
          await firestoreService.saveSyncHistoryLog(user.uid, newLog);
          updateBackupTime();
        } catch (err) {
          console.error('Failed to sync new detections to Firestore:', err);
        }
      }

      setSuccessMessage(`Sync complete! Scanned messages, found ${filteredNewUpdates.length} new update(s).`);
    } catch (err: any) {
      console.error('Gmail sync failed:', err);
      setErrorMessage(err.message || 'Failed to sync with Gmail or parse messages via Gemini.');
    } finally {
      setIsSyncing(false);
    }
  };

  // Add or Edit Application manually
  const handleSaveApplication = async (formData: Partial<MedSchoolApplication>) => {
    const todayStr = new Date().toISOString().split('T')[0];

    if (formData.id) {
      // Edit existing
      let updatedApp: MedSchoolApplication | null = null;
      const updated = applications.map((app) => {
        if (app.id === formData.id) {
          const appItem = {
            ...app,
            ...formData,
            lastUpdated: todayStr,
          } as MedSchoolApplication;
          updatedApp = appItem;
          return appItem;
        }
        return app;
      });
      saveAppsToStorage(updated);
      if (user && updatedApp) {
        try {
          await firestoreService.saveApplication(user.uid, updatedApp);
          updateBackupTime();
        } catch (err) {
          console.error('Error saving application to Firestore:', err);
        }
      }
      setSuccessMessage(`Updated application for ${formData.schoolName}`);
    } else {
      // Create new
      const newApp: MedSchoolApplication = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
        schoolName: formData.schoolName!,
        programType: formData.programType || 'MD',
        applicationType: formData.applicationType || 'AMCAS',
        status: formData.status || 'Prospect',
        lastUpdated: todayStr,
      } as MedSchoolApplication;
      saveAppsToStorage([newApp, ...applications]);
      if (user) {
        try {
          await firestoreService.saveApplication(user.uid, newApp);
          updateBackupTime();
        } catch (err) {
          console.error('Error saving application to Firestore:', err);
        }
      }
      setSuccessMessage(`Added ${formData.schoolName} to tracker`);
    }
  };

  // Delete an Application
  const [appToDelete, setAppToDelete] = useState<string | null>(null);

  const confirmDelete = (id: string) => {
    setAppToDelete(id);
  };

  const handleDeleteApplication = async () => {
    if (!appToDelete) return;
    const id = appToDelete;
    const targetApp = applications.find((app) => app.id === id);
    if (!targetApp) {
      setAppToDelete(null);
      return;
    }

    const filtered = applications.filter((app) => app.id !== id);
    saveAppsToStorage(filtered);
    if (user) {
      try {
        await firestoreService.deleteApplication(user.uid, id);
        updateBackupTime();
      } catch (err) {
        console.error('Error deleting application from Firestore:', err);
      }
    }
    setSuccessMessage(`Deleted application for ${targetApp.schoolName}`);
    setAppToDelete(null);
  };

  // Update status from Kanban board
  const handleUpdateStatus = async (id: string, newStatus: string) => {
    const todayStr = new Date().toISOString().split('T')[0];
    let updatedApp: MedSchoolApplication | null = null;
    const updated = applications.map((app) => {
      if (app.id === id) {
        const item = { ...app, status: newStatus, lastUpdated: todayStr };
        updatedApp = item;
        return item;
      }
      return app;
    });
    saveAppsToStorage(updated);
    if (user && updatedApp) {
      try {
        await firestoreService.saveApplication(user.uid, updatedApp);
        updateBackupTime();
      } catch (err) {
        console.error('Error saving updated status to Firestore:', err);
      }
    }
    setSuccessMessage(`Status updated successfully`);
  };

  // Update expenses from Cost Tracker
  const handleUpdateExpenses = async (
    id: string,
    expenses: { primaryFee?: number; secondaryFee?: number; travelExpenses?: number; otherExpenses?: number }
  ) => {
    const todayStr = new Date().toISOString().split('T')[0];
    let updatedApp: MedSchoolApplication | null = null;
    const updated = applications.map((app) => {
      if (app.id === id) {
        const item = { ...app, ...expenses, lastUpdated: todayStr };
        updatedApp = item;
        return item;
      }
      return app;
    });
    saveAppsToStorage(updated);
    if (user && updatedApp) {
      try {
        await firestoreService.saveApplication(user.uid, updatedApp);
        updateBackupTime();
      } catch (err) {
        console.error('Error saving expenses to Firestore:', err);
      }
    }
    setSuccessMessage(`Expenses updated successfully`);
  };

  // Update secondary essays
  const handleUpdateEssays = async (id: string, essays: any[]) => {
    const todayStr = new Date().toISOString().split('T')[0];
    let updatedApp: MedSchoolApplication | null = null;
    const updated = applications.map((app) => {
      if (app.id === id) {
        const item = { ...app, essays, lastUpdated: todayStr };
        updatedApp = item;
        return item;
      }
      return app;
    });
    saveAppsToStorage(updated);
    if (user && updatedApp) {
      try {
        await firestoreService.saveApplication(user.uid, updatedApp);
        updateBackupTime();
      } catch (err) {
        console.error('Error saving essays to Firestore:', err);
      }
    }
  };

  // Apply parsed email update
  const handleApplyUpdate = async (update: EmailUpdate) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const emailDateStr = new Date(update.date).toISOString().split('T')[0];

    // Find if the school already exists in the tracker (case-insensitive)
    const existingIndex = applications.findIndex(
      (app) => app.schoolName.toLowerCase() === update.schoolName.toLowerCase()
    );

    let updatedApps = [...applications];
    let appToSave: MedSchoolApplication | null = null;

    if (existingIndex !== -1) {
      // Update existing school status and milestones based on detected category
      const targetApp = { ...applications[existingIndex] };
      targetApp.status = update.extractedStatus;
      targetApp.lastUpdated = todayStr;

      // Extract milestones intelligently
      if (update.updateType === 'SECONDARY_REQUEST') {
        targetApp.dateReceivedSecondary = emailDateStr;
      } else if (update.updateType === 'INTERVIEW_INVITE') {
        targetApp.interviewDate = update.actionDeadline || emailDateStr;
      } else if (
        update.updateType === 'DECISION_ACCEPTED' ||
        update.updateType === 'DECISION_REJECTED' ||
        update.updateType === 'DECISION_WAITLIST'
      ) {
        targetApp.decisionDate = emailDateStr;
      }

      if (update.keyDetails) {
        targetApp.notes = targetApp.notes
          ? `${targetApp.notes}\n[Sync Update ${todayStr}]: ${update.keyDetails}`
          : `[Sync Update ${todayStr}]: ${update.keyDetails}`;
      }

      updatedApps[existingIndex] = targetApp;
      appToSave = targetApp;
      setSuccessMessage(`Synchronized status for ${targetApp.schoolName} to: ${update.extractedStatus}`);
    } else {
      // Create a brand new application entry for the school automatically
      const newApp: MedSchoolApplication = {
        id: Math.random().toString(36).substr(2, 9),
        schoolName: update.schoolName,
        programType: 'MD', // Default, user can edit
        applicationType: 'AMCAS', // Default
        status: update.extractedStatus,
        dateReceivedSecondary: update.updateType === 'SECONDARY_REQUEST' ? emailDateStr : undefined,
        interviewDate: update.updateType === 'INTERVIEW_INVITE' ? update.actionDeadline || emailDateStr : undefined,
        decisionDate:
          ['DECISION_ACCEPTED', 'DECISION_REJECTED', 'DECISION_WAITLIST'].includes(update.updateType)
            ? emailDateStr
            : undefined,
        notes: `[Auto-created via Gmail Sync]: ${update.keyDetails || update.snippet}`,
        lastUpdated: todayStr,
      };

      updatedApps = [newApp, ...updatedApps];
      appToSave = newApp;
      setSuccessMessage(`Added new application and updated status for ${newApp.schoolName}`);
    }

    saveAppsToStorage(updatedApps);

    // Mark the update as applied
    let updatedUpdateRecord: EmailUpdate | null = null;
    const updatedDetections = detectedUpdates.map((u) => {
      if (u.emailId === update.emailId) {
        const up = { ...u, status: 'applied' as const };
        updatedUpdateRecord = up;
        return up;
      }
      return u;
    });
    saveUpdatesToStorage(updatedDetections);

    // Save changes to Firestore
    if (user) {
      try {
        if (appToSave) {
          await firestoreService.saveApplication(user.uid, appToSave);
        }
        if (updatedUpdateRecord) {
          await firestoreService.saveDetectedUpdate(user.uid, updatedUpdateRecord);
        }
        updateBackupTime();
      } catch (err) {
        console.error('Failed to sync applied update to Firestore:', err);
      }
    }
  };

  // Dismiss a proposed email update
  const handleDismissUpdate = async (emailId: string) => {
    let updatedUpdateRecord: EmailUpdate | null = null;
    const updatedDetections = detectedUpdates.map((u) => {
      if (u.emailId === emailId) {
        const up = { ...u, status: 'dismissed' as const };
        updatedUpdateRecord = up;
        return up;
      }
      return u;
    });
    saveUpdatesToStorage(updatedDetections);

    if (user && updatedUpdateRecord) {
      try {
        await firestoreService.saveDetectedUpdate(user.uid, updatedUpdateRecord);
        updateBackupTime();
      } catch (err) {
        console.error('Failed to sync dismissed update to Firestore:', err);
      }
    }

    setSuccessMessage('Email update dismissed.');
  };

  // Filter application list based on search term, status, program, and service type
  const filteredApps = applications.filter((app) => {
    const matchesSearch =
      app.schoolName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (app.notes && app.notes.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus =
      statusFilter === 'All' ||
      app.status === statusFilter ||
      (statusFilter === 'Secondary Pending' && app.status === 'Secondary Received') ||
      (statusFilter === 'Interviewing' &&
        ['Interview Invite', 'Interview Scheduled', 'Interview Completed'].includes(app.status)) ||
      (statusFilter === 'Decisions' &&
        ['Accepted', 'Rejected', 'Waitlisted'].includes(app.status));

    const matchesProgram = programFilter === 'All' || app.programType === programFilter;
    const matchesService = serviceFilter === 'All' || app.applicationType === serviceFilter;

    return matchesSearch && matchesStatus && matchesProgram && matchesService;
  }).sort((a, b) => {
    if (sortBy === 'name') return a.schoolName.localeCompare(b.schoolName);
    if (sortBy === 'status') return a.status.localeCompare(b.status);
    return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
  });

  const exportToCSV = () => {
    const headers = [
      'School Name',
      'Program Type',
      'Application Type',
      'Status',
      'Primary Submitted',
      'Secondary Received',
      'Secondary Submitted',
      'Interview Date',
      'Decision Date',
      'Last Updated',
      'Portal URL',
      'Notes'
    ];
    
    const rows = applications.map(app => [
      `"${app.schoolName.replace(/"/g, '""')}"`,
      app.programType,
      app.applicationType,
      app.status,
      app.dateSubmittedPrimary || '',
      app.dateReceivedSecondary || '',
      app.dateSubmittedSecondary || '',
      app.interviewDate || '',
      app.decisionDate || '',
      app.lastUpdated,
      app.portalUrl ? `"${app.portalUrl.replace(/"/g, '""')}"` : '',
      app.notes ? `"${app.notes.replace(/"/g, '""')}"` : ''
    ]);

    const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `medpath_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setSuccessMessage('Successfully exported applications to CSV');
  };

  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const text = event.target?.result as string;
      if (!text) return;

      try {
        const lines = text.split(/\r?\n/).filter(line => line.trim() !== '');
        if (lines.length < 2) {
          setErrorMessage('Invalid CSV file. Must include a header line and at least one data line.');
          return;
        }

        // Helper to parse a single CSV line into cells, respecting quotes
        const parseCSVLine = (line: string): string[] => {
          const result: string[] = [];
          let current = '';
          let inQuotes = false;
          for (let i = 0; i < line.length; i++) {
            const char = line[i];
            if (char === '"') {
              if (inQuotes && line[i + 1] === '"') {
                current += '"';
                i++; // skip escaped quote
              } else {
                inQuotes = !inQuotes;
              }
            } else if (char === ',' && !inQuotes) {
              result.push(current.trim());
              current = '';
            } else {
              current += char;
            }
          }
          result.push(current.trim());
          return result;
        };

        const headers = parseCSVLine(lines[0]);
        const normalizeHeader = (h: string) => h.toLowerCase().replace(/[^a-z0-9]/g, '');
        const normalizedHeaders = headers.map(normalizeHeader);

        // Map column indices. `exclude` lets us skip columns already claimed by
        // a more specific match, so a generic keyword like "type" doesn't latch
        // onto the "Program Type" column before reaching "Application Type".
        const getIndex = (keywords: string[], exclude: number[] = []) => {
          return normalizedHeaders.findIndex((h, idx) => !exclude.includes(idx) && keywords.some(kw => h.includes(kw)));
        };

        const schoolIdx = getIndex(['school', 'name']);
        const programIdx = getIndex(['program']);
        const typeIdx = getIndex(['applicationtype', 'apptype', 'service', 'type'], programIdx !== -1 ? [programIdx] : []);
        const statusIdx = getIndex(['status']);
        const primarySubIdx = getIndex(['primarysubmitted', 'primary']);
        const secRecIdx = getIndex(['secondaryreceived', 'recsec', 'secrec']);
        const secSubIdx = getIndex(['secondarysubmitted', 'subsec', 'secsub']);
        const interviewIdx = getIndex(['interview']);
        const decisionIdx = getIndex(['decision']);
        const portalIdx = getIndex(['portal']);
        const notesIdx = getIndex(['notes']);

        if (schoolIdx === -1) {
          setErrorMessage('Could not find a "School Name" or "School" column in the CSV.');
          return;
        }

        const importedApps: MedSchoolApplication[] = [];
        const todayStr = new Date().toISOString().split('T')[0];

        for (let i = 1; i < lines.length; i++) {
          const cells = parseCSVLine(lines[i]);
          if (cells.length === 0 || !cells[schoolIdx]) continue;

          const schoolName = cells[schoolIdx].replace(/^"|"$/g, '').trim();
          if (!schoolName) continue;

          const rawProgram = programIdx !== -1 && cells[programIdx] ? cells[programIdx].replace(/^"|"$/g, '').trim() : 'MD';
          const programType = (['MD', 'DO', 'MD-PhD', 'Other'].includes(rawProgram) ? rawProgram : 'MD') as any;

          const rawType = typeIdx !== -1 && cells[typeIdx] ? cells[typeIdx].replace(/^"|"$/g, '').trim() : 'AMCAS';
          const applicationType = (['AMCAS', 'AACOMAS', 'TMDSAS', 'Direct'].includes(rawType) ? rawType : 'AMCAS') as any;

          const status = statusIdx !== -1 && cells[statusIdx] ? cells[statusIdx].replace(/^"|"$/g, '').trim() : 'Not Started';

          const dateSubmittedPrimary = primarySubIdx !== -1 && cells[primarySubIdx] ? cells[primarySubIdx].replace(/^"|"$/g, '').trim() : undefined;
          const dateReceivedSecondary = secRecIdx !== -1 && cells[secRecIdx] ? cells[secRecIdx].replace(/^"|"$/g, '').trim() : undefined;
          const dateSubmittedSecondary = secSubIdx !== -1 && cells[secSubIdx] ? cells[secSubIdx].replace(/^"|"$/g, '').trim() : undefined;
          const interviewDate = interviewIdx !== -1 && cells[interviewIdx] ? cells[interviewIdx].replace(/^"|"$/g, '').trim() : undefined;
          const decisionDate = decisionIdx !== -1 && cells[decisionIdx] ? cells[decisionIdx].replace(/^"|"$/g, '').trim() : undefined;
          const portalUrl = portalIdx !== -1 && cells[portalIdx] ? cells[portalIdx].replace(/^"|"$/g, '').trim() : undefined;
          const notes = notesIdx !== -1 && cells[notesIdx] ? cells[notesIdx].replace(/^"|"$/g, '').trim() : undefined;

          importedApps.push({
            id: Math.random().toString(36).substr(2, 9),
            schoolName,
            programType,
            applicationType,
            status,
            dateSubmittedPrimary,
            dateReceivedSecondary,
            dateSubmittedSecondary,
            interviewDate,
            decisionDate,
            portalUrl,
            notes,
            lastUpdated: todayStr,
            essays: [],
            primaryFee: 0,
            secondaryFee: 0,
            travelExpenses: 0,
            otherExpenses: 0
          });
        }

        if (importedApps.length === 0) {
          setErrorMessage('No valid applications found in the CSV.');
          return;
        }

        const mergedApps = [...applications];
        let updatedCount = 0;
        let addedCount = 0;

        importedApps.forEach(imported => {
          const existingIndex = mergedApps.findIndex(
            app => app.schoolName.toLowerCase().trim() === imported.schoolName.toLowerCase().trim()
          );

          if (existingIndex !== -1) {
            mergedApps[existingIndex] = {
              ...mergedApps[existingIndex],
              ...imported,
              id: mergedApps[existingIndex].id,
              essays: mergedApps[existingIndex].essays || [],
              primaryFee: mergedApps[existingIndex].primaryFee || imported.primaryFee,
              secondaryFee: mergedApps[existingIndex].secondaryFee || imported.secondaryFee,
              travelExpenses: mergedApps[existingIndex].travelExpenses || imported.travelExpenses,
              otherExpenses: mergedApps[existingIndex].otherExpenses || imported.otherExpenses,
            };
            updatedCount++;
          } else {
            mergedApps.push(imported);
            addedCount++;
          }
        });

        saveAppsToStorage(mergedApps);

        if (user) {
          try {
            for (const app of mergedApps) {
              await firestoreService.saveApplication(user.uid, app);
            }
            updateBackupTime();
          } catch (firestoreErr) {
            console.error('Failed to sync imported applications to Firestore:', firestoreErr);
          }
        }

        setSuccessMessage(`Successfully imported CSV! Added ${addedCount} new school(s) and updated ${updatedCount} existing school(s).`);
        e.target.value = '';
      } catch (err: any) {
        console.error('CSV Import error:', err);
        setErrorMessage('Failed to parse CSV file. Please make sure it is a valid CSV.');
      }
    };

    reader.readAsText(file);
  };

  return (
    <div id="app-root-container" className="min-h-screen bg-slate-50/50 flex flex-col font-sans antialiased text-slate-800">
      
      {/* Upper Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800/80 px-6 py-4 dark:bg-slate-900/80">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-4 md:flex-nowrap">
          <div className="flex items-center space-x-8">
            <div 
              className="flex items-center space-x-3 cursor-pointer group"
              onClick={() => setActiveTab('home')}
            >
              <div className="bg-teal-600 text-white p-2.5 rounded-xl shadow-xs group-hover:bg-teal-500 transition">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-none">MedPath</h1>
                <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mt-1">Medical School App Tracker</p>
              </div>
            </div>

            {/* Main Website Header Tabs */}
            <nav className="flex items-center space-x-1">
              <button
                onClick={() => setActiveTab('home')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  activeTab === 'home'
                    ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => setActiveTab('applications')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  activeTab !== 'home'
                    ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                Interactive Tracker
              </button>
            </nav>
          </div>

          {/* Right side controls & small CSV actions */}
          <div className="flex items-center space-x-3 ml-auto">
            
            {/* Header Mini CSV Utilities */}
            <div className="flex items-center space-x-1.5 border-r border-slate-200 dark:border-slate-800 pr-3 mr-1.5">
              {/* Import CSV */}
              <label
                htmlFor="header-csv-import"
                className="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition flex items-center justify-center cursor-pointer shadow-xs dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
                title="Import Schools from CSV"
              >
                <Upload size={14} />
                <span className="hidden sm:inline text-xs font-bold ml-1.5">Import CSV</span>
                <input
                  id="header-csv-import"
                  type="file"
                  accept=".csv"
                  onChange={handleImportCSV}
                  className="hidden"
                />
              </label>

              {/* Export CSV */}
              <button
                onClick={exportToCSV}
                className="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition flex items-center justify-center cursor-pointer shadow-xs dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
                title="Export Schools to CSV"
                aria-label="Export application data as CSV"
              >
                <Download size={14} />
                <span className="hidden sm:inline text-xs font-bold ml-1.5">Export CSV</span>
              </button>
            </div>

            <button
              onClick={() => setIsDonationOpen(true)}
              className="hidden sm:flex items-center space-x-1.5 text-xs font-semibold text-rose-500 hover:text-rose-600 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-lg transition dark:bg-rose-950/30 dark:text-rose-400 dark:hover:bg-rose-950/50"
            >
              <Heart size={14} className="fill-current" />
              <span>Donate</span>
            </button>

            <button
              id="report-bug-header-btn"
              onClick={() => setIsBugModalOpen(true)}
              className="flex items-center space-x-1.5 text-xs font-semibold text-teal-600 hover:text-teal-700 bg-teal-50 hover:bg-teal-100 px-3 py-1.5 rounded-lg transition dark:bg-teal-950/30 dark:text-teal-400 dark:hover:bg-teal-950/50"
            >
              <Bug size={14} />
              <span>Report Bug</span>
            </button>

            {/* Theme Toggle Button */}
            <button
              id="theme-toggle-btn"
              onClick={() => setTheme(prev => prev === 'light' ? 'dark' : 'light')}
              className="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition flex items-center justify-center cursor-pointer shadow-xs dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            {/* Firestore Cloud Sync Status & User Menu */}
            <div className="flex items-center space-x-2 pl-1.5 border-l border-slate-200 dark:border-slate-850">
              {user ? (
                <div className="flex items-center space-x-2">
                  {/* Status Indicator for wider screens */}
                  <div className="hidden md:flex flex-col text-right pr-2">
                    <div className="flex items-center justify-end space-x-1.5">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">Cloud Synced</span>
                    </div>
                    <span className="text-[9px] text-slate-400 dark:text-slate-500">
                      Backup: {formatLastBackup(lastBackupTime)}
                    </span>
                  </div>
                  
                  {/* Status Indicator for smaller screens */}
                  <div className="flex md:hidden items-center px-1.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400" title={`Cloud Synced. Last saved: ${formatLastBackup(lastBackupTime)}`}>
                    <span className="relative flex h-1.5 w-1.5 mr-1">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                    </span>
                    <span className="text-[9px] font-bold">{formatLastBackup(lastBackupTime)}</span>
                  </div>

                  {/* Profile & Sign Out Button */}
                  <div className="flex items-center space-x-1.5">
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt={user.displayName || 'User'}
                        referrerPolicy="no-referrer"
                        className="w-7 h-7 rounded-full border border-teal-500"
                      />
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-bold border border-teal-500">
                        {user.displayName ? user.displayName[0].toUpperCase() : 'U'}
                      </div>
                    )}
                    <button
                      onClick={handleLogout}
                      className="p-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white transition text-[10px] font-bold"
                      title="Sign Out"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  {/* Offline Status */}
                  <div className="hidden sm:flex flex-col text-right pr-1">
                    <div className="flex items-center justify-end space-x-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-400 dark:bg-slate-600"></span>
                      <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">Local Cache</span>
                    </div>
                  </div>

                  <button
                    onClick={handleLogin}
                    disabled={isLoggingIn}
                    className="flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-[10px] shadow-xs transition cursor-pointer disabled:opacity-50"
                  >
                    <span>{isLoggingIn ? 'Connecting...' : 'Cloud Sync'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 space-y-6">
        
        {/* Alerts Center */}
        {errorMessage && (
          <div className="flex items-center space-x-2.5 p-4 rounded-xl border border-rose-100 bg-rose-50 text-rose-800 text-xs shadow-xs animate-fade-in">
            <AlertCircle size={16} className="text-rose-600 flex-shrink-0" />
            <p className="font-medium">{errorMessage}</p>
          </div>
        )}

        {successMessage && (
          <div className="flex items-center justify-between p-4 rounded-xl border border-teal-100 bg-teal-50 text-teal-800 text-xs shadow-xs animate-fade-in flex-wrap gap-2">
            <div className="flex items-center space-x-2.5">
              <CheckCircle size={16} className="text-teal-600 flex-shrink-0" />
              <p className="font-medium">{successMessage}</p>
            </div>
            <div className="flex items-center space-x-3 ml-auto flex-shrink-0">
              <button
                type="button"
                onClick={() => setIsDonationOpen(true)}
                className="flex items-center space-x-1 text-rose-600 hover:text-rose-700 font-bold transition text-xs"
              >
                <Heart size={12} className="fill-current animate-pulse text-rose-500" />
                <span>Support MedPath</span>
              </button>
              <span className="text-teal-200">|</span>
              <button
                type="button"
                onClick={() => setSuccessMessage(null)}
                className="text-teal-500 hover:text-teal-800 p-0.5 rounded-md hover:bg-teal-100/50 transition cursor-pointer"
                aria-label="Dismiss message"
              >
                <X size={15} />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'home' ? (
          <LandingPage
            onLaunchTracker={(tab) => setActiveTab(tab || 'applications')}
            applicationsCount={applications.length}
            onImportClick={() => {
              setActiveTab('applications');
              setTimeout(() => {
                document.getElementById('header-csv-import')?.click();
              }, 100);
            }}
            user={user}
            isLoggingIn={isLoggingIn}
            onLogin={handleLogin}
            onLogout={handleLogout}
          />
        ) : (
          <div className="space-y-6 animate-fade-in">
            {/* 1. Statistics Funnel Overview */}
            <StatsPanel applications={applications} />

            {/* Navigation Tabs */}
            <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto pb-px space-x-2">
              <button
                onClick={() => setActiveTab('applications')}
                className={`flex items-center space-x-1.5 px-4 py-3 font-semibold text-xs border-b-2 transition whitespace-nowrap ${
                  activeTab === 'applications'
                    ? 'border-teal-600 text-teal-600 font-bold dark:border-teal-400 dark:text-teal-400'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <List size={14} />
                <span>Applications List</span>
              </button>
              <button
                onClick={() => setActiveTab('kanban')}
                className={`flex items-center space-x-1.5 px-4 py-3 font-semibold text-xs border-b-2 transition whitespace-nowrap ${
                  activeTab === 'kanban'
                    ? 'border-teal-600 text-teal-600 font-bold dark:border-teal-400 dark:text-teal-400'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Layers size={14} />
                <span>Kanban Board</span>
              </button>
              <button
                onClick={() => setActiveTab('calendar')}
                className={`flex items-center space-x-1.5 px-4 py-3 font-semibold text-xs border-b-2 transition whitespace-nowrap ${
                  activeTab === 'calendar'
                    ? 'border-teal-600 text-teal-600 font-bold dark:border-teal-400 dark:text-teal-400'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <CalendarIcon size={14} />
                <span>Deadlines Calendar</span>
              </button>
              <button
                onClick={() => setActiveTab('essays')}
                className={`flex items-center space-x-1.5 px-4 py-3 font-semibold text-xs border-b-2 transition whitespace-nowrap ${
                  activeTab === 'essays'
                    ? 'border-teal-600 text-teal-600 font-bold dark:border-teal-400 dark:text-teal-400'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <BookOpen size={14} />
                <span>Secondary Essays</span>
              </button>
              <button
                onClick={() => setActiveTab('financials')}
                className={`flex items-center space-x-1.5 px-4 py-3 font-semibold text-xs border-b-2 transition whitespace-nowrap ${
                  activeTab === 'financials'
                    ? 'border-teal-600 text-teal-600 font-bold dark:border-teal-400 dark:text-teal-400'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <DollarSign size={14} />
                <span>Expense Budget</span>
              </button>
            </div>

        {/* 2. Primary Layout Splits */}
        {activeTab === 'applications' && (
          <div className="space-y-5">
            
            {/* Search, Filter, Views, and Trigger Add school */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="relative flex-1 min-w-[240px]">
                  <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search schools or notes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-hidden"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  {/* View mode toggle */}
                  <div className="flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-1.5 rounded-md ${viewMode === 'grid' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      <Grid size={15} />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-1.5 rounded-md ${viewMode === 'list' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      <List size={15} />
                    </button>
                  </div>

                  {/* Export CSV button */}
                  <button
                    onClick={exportToCSV}
                    className="flex items-center space-x-1.5 rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200 transition dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                  >
                    <Download size={16} />
                    <span>Export</span>
                  </button>

                  {/* Import CSV button */}
                  <label
                    htmlFor="csv-import-input"
                    className="flex items-center space-x-1.5 rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200 cursor-pointer transition dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                  >
                    <Upload size={16} />
                    <span>Import</span>
                    <input
                      id="csv-import-input"
                      type="file"
                      accept=".csv"
                      onChange={handleImportCSV}
                      className="hidden"
                    />
                  </label>

                  {/* Add school button */}
                  <button
                    id="add-school-trigger"
                    onClick={() => {
                      setEditingApp(null);
                      setIsModalOpen(true);
                    }}
                    className="flex items-center space-x-1.5 rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 active:bg-teal-800 shadow-xs transition"
                  >
                    <Plus size={16} />
                    <span>Add School</span>
                  </button>
                </div>
              </div>

              {/* Advanced Filtering Tabs */}
              <div className="flex items-center space-x-3 overflow-x-auto pb-1 text-xs">
                <div className="flex items-center space-x-1.5 flex-shrink-0 text-slate-400">
                  <Filter size={13} />
                  <span className="font-medium">Filters:</span>
                </div>
                
                {/* Status shortcuts */}
                <div className="flex space-x-1">
                  {[
                    { label: 'All', value: 'All' },
                    { label: 'Secondary Received', value: 'Secondary Received' },
                    { label: 'Secondary Submitted', value: 'Secondary Submitted' },
                    { label: 'Interviewing', value: 'Interviewing' },
                    { label: 'Decisions', value: 'Decisions' }
                  ].map((tab) => (
                    <button
                      key={tab.value}
                      onClick={() => setStatusFilter(tab.value)}
                      className={`px-3 py-1 rounded-full font-medium border transition ${
                        statusFilter === tab.value
                          ? 'bg-teal-600 border-teal-600 text-white shadow-xs'
                          : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-700'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="h-4 w-[1px] bg-slate-200"></div>

                {/* Sort Order */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="rounded-lg border border-slate-200 px-2.5 py-1 bg-white text-slate-600 hover:border-slate-300 outline-hidden cursor-pointer"
                >
                  <option value="lastUpdated">Sort: Last Updated</option>
                  <option value="name">Sort: School Name</option>
                  <option value="status">Sort: Application Status</option>
                </select>

                {/* Program Category */}
                <select
                  value={programFilter}
                  onChange={(e) => setProgramFilter(e.target.value)}
                  className="rounded-lg border border-slate-200 px-2.5 py-1 bg-white text-slate-600 hover:border-slate-300 outline-hidden cursor-pointer"
                >
                  <option value="All">All Programs</option>
                  <option value="MD">MD</option>
                  <option value="DO">DO</option>
                  <option value="MD-PhD">MD-PhD</option>
                </select>

                {/* App Service Category */}
                <select
                  value={serviceFilter}
                  onChange={(e) => setServiceFilter(e.target.value)}
                  className="rounded-lg border border-slate-200 px-2.5 py-1 bg-white text-slate-600 hover:border-slate-300 outline-hidden cursor-pointer"
                >
                  <option value="All">All Services</option>
                  <option value="AMCAS">AMCAS</option>
                  <option value="AACOMAS">AACOMAS</option>
                  <option value="TMDSAS">TMDSAS</option>
                  <option value="Direct">Direct</option>
                </select>
              </div>
            </div>

            {/* Applications Render */}
            {filteredApps.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-12 text-center flex flex-col items-center justify-center space-y-4">
                <div className="p-4 rounded-full bg-slate-50 text-slate-400">
                  <HelpCircle size={32} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 text-sm">No applications found</h4>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto leading-relaxed">
                    No medical school application matches your current search terms or filter constraints. Try resetting filters or add a new school!
                  </p>
                </div>
                <button
                  onClick={() => {
                    setStatusFilter('All');
                    setProgramFilter('All');
                    setServiceFilter('All');
                    setSearchTerm('');
                  }}
                  className="text-xs font-semibold text-teal-600 hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              // GRID VIEW
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredApps.map((app) => (
                  <ApplicationCard
                    key={app.id}
                    application={app}
                    onEdit={(target) => {
                      setEditingApp(target);
                      setIsModalOpen(true);
                    }}
                    onDelete={confirmDelete}
                  />
                ))}
              </div>
            ) : (
              // LIST VIEW (High-density table format)
              <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 bg-slate-50 text-slate-400 uppercase tracking-wider font-semibold text-[10px]">
                        <th className="p-4">Medical School</th>
                        <th className="p-4">Program</th>
                        <th className="p-4">Service</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Last Updated</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredApps.map((app) => (
                        <tr key={app.id} className="hover:bg-slate-50 transition-colors group">
                          <td className="p-4 font-semibold text-slate-900">
                            <a
                              id={`list-school-portal-link-${app.id}`}
                              href={app.portalUrl || getOfflineSchoolAdmissions(app.schoolName).portalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-teal-600 hover:text-teal-500 hover:underline transition-colors font-bold"
                            >
                              {app.schoolName}
                            </a>
                          </td>
                          <td className="p-4">
                            <span className="bg-teal-50 text-teal-700 px-1.5 py-0.5 rounded-md border border-teal-100 font-bold text-[9px] uppercase">
                              {app.programType}
                            </span>
                          </td>
                          <td className="p-4">
                            <span className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded-md border border-slate-200 font-bold text-[9px] uppercase">
                              {app.applicationType}
                            </span>
                          </td>
                          <td className="p-4">
                            <span className="font-semibold text-slate-700">{app.status}</span>
                          </td>
                          <td className="p-4 text-slate-500">
                            {new Date(app.lastUpdated).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </td>
                          <td className="p-4 text-right space-x-2">
                            <button
                              onClick={() => {
                                setEditingApp(app);
                                setIsModalOpen(true);
                              }}
                              className="text-teal-600 font-medium hover:underline"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => confirmDelete(app.id)}
                              className="text-slate-400 hover:text-rose-600 font-medium"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
        </div>
      )}

      {activeTab === 'kanban' && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs animate-in fade-in duration-200">
          <KanbanBoard
            applications={applications}
            onUpdateStatus={handleUpdateStatus}
            onEdit={(target) => {
              setEditingApp(target);
              setIsModalOpen(true);
            }}
          />
        </div>
      )}

      {activeTab === 'calendar' && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs animate-in fade-in duration-200">
          <CalendarView
            applications={applications}
            onEdit={(target) => {
              setEditingApp(target);
              setIsModalOpen(true);
            }}
          />
        </div>
      )}

      {activeTab === 'essays' && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs animate-in fade-in duration-200">
          <EssayManager
            applications={applications}
            onUpdateEssays={handleUpdateEssays}
          />
        </div>
      )}

      {activeTab === 'financials' && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs animate-in fade-in duration-200">
          <CostTracker
            applications={applications}
            onUpdateExpenses={handleUpdateExpenses}
          />
        </div>
      )}

          </div>
        )}

      </main>

      {/* Website footer */}
      <footer className="w-full bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800/80 py-8 px-6 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2.5">
            <div className="bg-teal-600 text-white p-1.5 rounded-lg">
              <ShieldCheck size={16} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-white">MedPath</p>
              <p className="text-[10px] text-slate-400 font-medium">Empowering future physicians, one milestone at a time.</p>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            <button onClick={() => setActiveTab('home')} className="hover:text-teal-600 dark:hover:text-teal-400 transition cursor-pointer">Home</button>
            <button onClick={() => setActiveTab('applications')} className="hover:text-teal-600 dark:hover:text-teal-400 transition cursor-pointer">Live Tracker</button>
            <button onClick={() => setIsDonationOpen(true)} className="hover:text-rose-500 transition cursor-pointer">Donate</button>
            <span className="text-slate-300 dark:text-slate-700">|</span>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium select-none">
              Not affiliated with AAMC, AACOM, or TMDSAS.
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto text-center mt-6 pt-6 border-t border-slate-50 dark:border-slate-800/30">
          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
            &copy; {new Date().getFullYear()} MedPath. Built with clean, offline-first client security. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Manual Application Creator/Editor Modal */}
      <AddEditModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingApp(null);
        }}
        onSave={handleSaveApplication}
        application={editingApp}
      />

      {/* Donation Modal */}
      <DonateModal isOpen={isDonationOpen} onClose={() => setIsDonationOpen(false)} />

      {/* Bug Report Modal */}
      <BugReportModal isOpen={isBugModalOpen} onClose={() => setIsBugModalOpen(false)} user={user} />

      {/* Delete Confirmation Modal */}
      {appToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6">
              <h3 className="font-semibold text-slate-800 text-lg mb-2">Delete Application?</h3>
              <p className="text-sm text-slate-600 mb-6">
                Are you sure you want to delete the application for{' '}
                <span className="font-bold">{applications.find(a => a.id === appToDelete)?.schoolName}</span>?
                This action cannot be undone.
              </p>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setAppToDelete(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg font-semibold hover:bg-slate-200 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteApplication}
                  className="px-4 py-2 bg-rose-500 text-white rounded-lg font-semibold hover:bg-rose-600 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
