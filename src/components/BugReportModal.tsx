import React, { useState } from 'react';
import { X, Bug, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { User } from 'firebase/auth';
import { firestoreService } from '../data/firestoreService';
import { BugReport } from '../types';

interface BugReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
}

export default function BugReportModal({ isOpen, onClose, user }: BugReportModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'UI/Layout' | 'Sync/Backup' | 'Lookup' | 'Other'>('UI/Layout');
  const [severity, setSeverity] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setSubmitError('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const reportId = `bug_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const newReport: BugReport = {
      id: reportId,
      userId: user?.uid || undefined,
      userEmail: user?.email || undefined,
      title: title.trim(),
      category,
      severity,
      description: description.trim(),
      timestamp: new Date().toISOString(),
      status: 'Open',
    };

    try {
      if (user) {
        // Logged in: save to secure Cloud Database
        await firestoreService.saveBugReport(newReport);
      } else {
        // Guest/Local: Save to local storage
        const localBugsStr = localStorage.getItem('medpath_bug_reports');
        const localBugs: BugReport[] = localBugsStr ? JSON.parse(localBugsStr) : [];
        localBugs.push(newReport);
        localStorage.setItem('medpath_bug_reports', JSON.stringify(localBugs));
      }
      setSubmitSuccess(true);
    } catch (err: any) {
      console.error('Failed to submit bug report:', err);
      setSubmitError(err.message || 'Failed to submit bug report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setTitle('');
    setCategory('UI/Layout');
    setSeverity('Medium');
    setDescription('');
    setSubmitSuccess(false);
    setSubmitError(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-lg shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
          <h3 className="font-bold text-slate-900 dark:text-white flex items-center space-x-2 text-sm uppercase tracking-wider">
            <Bug size={18} className="text-teal-600 dark:text-teal-400" />
            <span>Report a Bug or Issue</span>
          </h3>
          <button 
            onClick={handleResetAndClose} 
            className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition cursor-pointer p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X size={18} />
          </button>
        </div>

        {submitSuccess ? (
          <div className="p-8 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mb-4">
              <CheckCircle size={36} />
            </div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Thank you for your report!</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed mb-6">
              Your ticket has been recorded {user ? 'directly to the cloud database' : 'in your offline storage'}. Our team will review this issue and deploy a fix shortly.
            </p>
            <button
              onClick={handleResetAndClose}
              className="px-6 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs rounded-xl shadow-xs transition cursor-pointer"
            >
              Back to Tracker
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {!user && (
              <div className="p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40 rounded-xl flex items-start space-x-2 text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed font-medium">
                <Info size={14} className="mt-0.5 flex-shrink-0 text-amber-600 dark:text-amber-400" />
                <span>
                  You are currently in guest mode. Your bug report will be saved to your browser's local cache. Sign in to link bug reports to your cloud profile!
                </span>
              </div>
            )}

            {submitError && (
              <div className="p-3 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 rounded-xl text-xs text-rose-600 dark:text-rose-400 font-semibold flex items-center space-x-2">
                <AlertTriangle size={14} className="flex-shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                Issue Title <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Briefly describe what's wrong (e.g., 'CSV import failed with specific file')"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-955 px-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:focus:ring-teal-950 transition outline-hidden"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-955 px-3 py-2.5 text-xs text-slate-900 dark:text-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:focus:ring-teal-950 transition outline-hidden"
                >
                  <option value="UI/Layout">UI & Layout</option>
                  <option value="Sync/Backup">Backup & Sync</option>
                  <option value="Lookup">Autofill / Lookup</option>
                  <option value="Other">Other Question</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  Severity Level
                </label>
                <select
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value as any)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-955 px-3 py-2.5 text-xs text-slate-900 dark:text-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:focus:ring-teal-950 transition outline-hidden"
                >
                  <option value="Low">Low (Minor Glitch)</option>
                  <option value="Medium">Medium (Affects Use)</option>
                  <option value="High">High (System Crash)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                Detailed Description <span className="text-rose-500">*</span>
              </label>
              <textarea
                required
                rows={4}
                placeholder="What were you trying to do? What happened, and what did you expect to see? Please list steps to reproduce if possible."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-955 px-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:focus:ring-teal-950 transition outline-hidden resize-none"
              />
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-xs hover:shadow-md transition flex items-center space-x-2 cursor-pointer"
              >
                <span>{isSubmitting ? 'Submitting...' : 'Submit Bug Report'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
