import { db } from '../firebase';
import { collection, doc, getDocs, setDoc, deleteDoc } from 'firebase/firestore';
import { MedSchoolApplication, EmailUpdate, SyncHistoryLog, BugReport } from '../types';

// Helper to reference subcollections under a specific user
const getAppsCol = (userId: string) => collection(db, 'users', userId, 'applications');
const getUpdatesCol = (userId: string) => collection(db, 'users', userId, 'detectedUpdates');
const getHistoryCol = (userId: string) => collection(db, 'users', userId, 'syncHistory');

export const firestoreService = {
  /**
   * Fetch all user states from Firestore
   */
  async fetchUserData(userId: string): Promise<{
    applications: MedSchoolApplication[];
    detectedUpdates: EmailUpdate[];
    syncHistory: SyncHistoryLog[];
  }> {
    try {
      const appsSnapshot = await getDocs(getAppsCol(userId));
      const updatesSnapshot = await getDocs(getUpdatesCol(userId));
      const historySnapshot = await getDocs(getHistoryCol(userId));

      const applications = appsSnapshot.docs.map(d => d.data() as MedSchoolApplication);
      const detectedUpdates = updatesSnapshot.docs.map(d => d.data() as EmailUpdate);
      const syncHistory = historySnapshot.docs
        .map(d => d.data() as SyncHistoryLog)
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

      return {
        applications,
        detectedUpdates,
        syncHistory,
      };
    } catch (error) {
      console.error('Error fetching user data from Firestore:', error);
      throw error;
    }
  },

  /**
   * Save or update a medical school application record
   */
  async saveApplication(userId: string, app: MedSchoolApplication): Promise<void> {
    try {
      const docRef = doc(getAppsCol(userId), app.id);
      await setDoc(docRef, app);
    } catch (error) {
      console.error(`Error saving application ${app.id} to Firestore:`, error);
      throw error;
    }
  },

  /**
   * Delete a medical school application record
   */
  async deleteApplication(userId: string, appId: string): Promise<void> {
    try {
      const docRef = doc(getAppsCol(userId), appId);
      await deleteDoc(docRef);
    } catch (error) {
      console.error(`Error deleting application ${appId} from Firestore:`, error);
      throw error;
    }
  },

  /**
   * Save or update a single detected email update
   */
  async saveDetectedUpdate(userId: string, update: EmailUpdate): Promise<void> {
    try {
      // Use emailId as document key to prevent duplicate email detections in Firestore
      const docRef = doc(getUpdatesCol(userId), update.emailId);
      await setDoc(docRef, update);
    } catch (error) {
      console.error(`Error saving detected update ${update.emailId} to Firestore:`, error);
      throw error;
    }
  },

  /**
   * Save or update a sync history log record
   */
  async saveSyncHistoryLog(userId: string, log: SyncHistoryLog): Promise<void> {
    try {
      const docRef = doc(getHistoryCol(userId), log.id);
      await setDoc(docRef, log);
    } catch (error) {
      console.error(`Error saving sync log ${log.id} to Firestore:`, error);
      throw error;
    }
  },

  /**
   * Write all local data to Firestore in bulk
   */
  async saveAllData(
    userId: string,
    data: {
      applications: MedSchoolApplication[];
      detectedUpdates: EmailUpdate[];
      syncHistory: SyncHistoryLog[];
    }
  ): Promise<void> {
    try {
      // Save applications
      for (const app of data.applications) {
        await this.saveApplication(userId, app);
      }
      // Save updates
      for (const update of data.detectedUpdates) {
        await this.saveDetectedUpdate(userId, update);
      }
      // Save history logs
      for (const log of data.syncHistory) {
        await this.saveSyncHistoryLog(userId, log);
      }
    } catch (error) {
      console.error('Error batch saving local data to Firestore:', error);
      throw error;
    }
  },

  /**
   * Save a bug report to Firestore
   */
  async saveBugReport(report: BugReport): Promise<void> {
    try {
      const docRef = doc(collection(db, 'bug_reports'), report.id);
      await setDoc(docRef, report);
    } catch (error) {
      console.error(`Error saving bug report ${report.id} to Firestore:`, error);
      throw error;
    }
  }
};
