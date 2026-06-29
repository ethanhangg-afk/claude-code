import React, { useState } from 'react';
import { User } from 'firebase/auth';
import {
  ArrowRight,
  ShieldCheck,
  Layers,
  Calendar,
  BookOpen,
  DollarSign,
  Upload,
  Download,
  Check,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Clock,
  Database,
  Briefcase
} from 'lucide-react';

interface LandingPageProps {
  onLaunchTracker: (tab?: 'applications' | 'kanban' | 'calendar' | 'essays' | 'financials') => void;
  applicationsCount: number;
  onImportClick: () => void;
  user: User | null;
  isLoggingIn: boolean;
  onLogin: () => void;
  onLogout: () => void;
}

export default function LandingPage({ 
  onLaunchTracker, 
  applicationsCount, 
  onImportClick,
  user,
  isLoggingIn,
  onLogin,
  onLogout
}: LandingPageProps) {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const sampleCSVContent = `School Name,Program,Type,Status,Notes
Johns Hopkins University,MD,AMCAS,Interview Scheduled,Dream school! Essay submitted early.
Harvard Medical School,MD,AMCAS,Secondary Submitted,Secondary prompt about resilience was tough.
Mayo Clinic Alix School of Medicine,MD-PhD,AMCAS,Not Started,Great research opportunities.
Stanford University,MD,AMCAS,Primary Submitted,Submitted primary in June.`;

  const downloadSampleCSV = () => {
    const blob = new Blob([sampleCSVContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'medpath_sample_schools.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const faqs = [
    {
      question: "Is my medical school application data secure on MedPath?",
      answer: "Yes, 100%. MedPath operates entirely client-side. Your data is stored securely in your browser's local storage (localStorage). It never leaves your computer or gets sold to third parties. If you configure optional database syncing, your data is written directly to your private Google Firestore database and nowhere else."
    },
    {
      question: "How does the CSV import function work?",
      answer: "You can upload any standard CSV file (exported from Excel, Google Sheets, or MSAR). Our intelligent column mapping engine looks for headers like 'School Name', 'Status', or 'Program' and automatically maps them to your local tracker. Download our Sample CSV template above to see the perfect format!"
    },
    {
      question: "Can I track MD, DO, and MD-PhD applications simultaneously?",
      answer: "Absolutely! When adding or editing a medical school, you can select the program type (MD, DO, MD-PhD, or Other) and application service (AMCAS, AACOMAS, TMDSAS, or Direct). You can filter your dashboard by these criteria at any time."
    },
    {
      question: "How does the Secondary Essays tab help me?",
      answer: "Secondary application essays are the most time-consuming part of the medical school application process. MedPath lets you log essay prompts for each school, keep track of drafts, monitor character/word count limits, and track status ('Drafting', 'Reviewing', 'Ready to Submit', or 'Submitted') in a clean checklist view."
    },
    {
      question: "Can I manage application and travel costs?",
      answer: "Yes, we have a dedicated Financials ledger that calculates total expenditures. You can log primary service fees, school-specific secondary fees, travel and hotel expenses for interviews, and other costs (such as MCAT prep or CASPer exams) to view a clear, structured financial summary."
    }
  ];

  return (
    <div className="space-y-16 py-4 animate-fade-in">
      
      {/* Hero Section */}
      <section className="relative text-center max-w-4xl mx-auto space-y-6 pt-6">
        <div className="inline-flex items-center space-x-2 bg-teal-50 dark:bg-teal-950/40 border border-teal-100 dark:border-teal-900/50 px-3.5 py-1.5 rounded-full">
          <Sparkles size={14} className="text-teal-600 dark:text-teal-400" />
          <span className="text-[11px] font-bold tracking-wide uppercase text-teal-700 dark:text-teal-300">
            Version 2.0: Offline-First & Intelligent CSV Imports
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-none">
          Your Medical School Journey, <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">
            Perfectively Organized.
          </span>
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-medium leading-relaxed">
          The ultimate companion for future physicians. Track your secondary essays, visualize your admissions funnel on a kanban board, schedule critical deadlines, and monitor costs—completely free and client-side secure.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={() => onLaunchTracker('applications')}
            className="w-full sm:w-auto px-8 py-4 bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm rounded-2xl shadow-md hover:shadow-lg transition flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>Launch Interactive Tracker</span>
            <ArrowRight size={16} />
          </button>
          
          <button
            onClick={downloadSampleCSV}
            className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 font-bold text-sm rounded-2xl shadow-xs transition flex items-center justify-center space-x-2 cursor-pointer"
          >
            <Download size={16} />
            <span>Download Sample CSV</span>
          </button>
        </div>

        {/* Live Active Badge Info */}
        <div className="flex items-center justify-center space-x-6 pt-6 text-xs text-slate-500 dark:text-slate-400 font-medium">
          <div className="flex items-center space-x-1.5">
            <ShieldCheck size={16} className="text-teal-600 dark:text-teal-400" />
            <span>Secure Local Encryption</span>
          </div>
          <span className="text-slate-300 dark:text-slate-700">•</span>
          <div className="flex items-center space-x-1.5">
            <Database size={16} className="text-emerald-600 dark:text-emerald-400" />
            <span>{applicationsCount} Active Application{applicationsCount === 1 ? '' : 's'}</span>
          </div>
        </div>
      </section>

      {/* Cloud Sync & Access Anywhere Widget */}
      <section className="max-w-4xl mx-auto animate-fade-in" id="cloud-sync-widget">
        {user ? (
          <div className="p-6 rounded-3xl bg-teal-50/50 dark:bg-teal-950/20 border border-teal-100 dark:border-teal-900/40 flex flex-col md:flex-row items-center justify-between gap-4 text-left shadow-xs">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-teal-100 dark:bg-teal-900/50 text-teal-600 dark:text-teal-400 rounded-2xl flex-shrink-0">
                <Database size={24} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-teal-900 dark:text-teal-300">Cloud Sync Active</h3>
                <p className="text-xs text-teal-700/80 dark:text-teal-400/80 mt-1 leading-relaxed font-medium">
                  You are signed in as <span className="text-teal-900 dark:text-white font-bold">{user.email}</span>. 
                  Your medical school tracker data is backing up to Firestore securely in real-time. You can log into this account from any device to access all your schools and essay progress!
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3 w-full md:w-auto justify-end flex-shrink-0">
              <button
                onClick={onLogout}
                className="w-full md:w-auto px-4 py-2 border border-teal-200 dark:border-teal-905 hover:bg-teal-100/50 dark:hover:bg-teal-950/40 text-teal-700 dark:text-teal-300 font-bold text-xs rounded-xl transition cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-850 flex flex-col md:flex-row items-center justify-between gap-4 text-left shadow-xs">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-2xl flex-shrink-0 border border-slate-200 dark:border-slate-700 shadow-3xs">
                <Database size={24} className="text-slate-400 dark:text-slate-500" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-white">Access Your Schools Anywhere</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed font-medium">
                  Currently running in <span className="text-slate-700 dark:text-slate-300 font-bold">Local Offline Cache Mode</span>. 
                  Connect your Google account to back up your schools, essays, and financials directly to a private, secure cloud database. Log in on any new device or browser to restore your data instantly!
                </p>
              </div>
            </div>
            <div className="w-full md:w-auto flex-shrink-0">
              <button
                onClick={onLogin}
                disabled={isLoggingIn}
                className="w-full md:w-auto px-6 py-3.5 bg-teal-600 hover:bg-teal-500 disabled:bg-teal-700 text-white font-bold text-xs rounded-xl shadow-xs hover:shadow-md transition flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
              >
                <span>{isLoggingIn ? 'Connecting...' : 'Enable Cloud Backup'}</span>
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Visual Teaser Grid / Interactive Dashboard Overview */}
      <section className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 md:p-8 shadow-xs relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-1 space-y-4 text-left">
            <span className="text-[10px] font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest block">Dashboard Hub</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              A Complete Command Center
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
              Say goodbye to messy spreadsheets. MedPath consolidates every facet of your AMCAS, AACOMAS, and TMDSAS applications into a single unified workspace.
            </p>
            
            <ul className="space-y-2.5 pt-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <li className="flex items-center space-x-2">
                <div className="p-0.5 rounded bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400">
                  <Check size={12} />
                </div>
                <span>Flexible filters for MD & DO program services</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="p-0.5 rounded bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400">
                  <Check size={12} />
                </div>
                <span>One-click exports to CSV at any time</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="p-0.5 rounded bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400">
                  <Check size={12} />
                </div>
                <span>Dark Mode support for long night studies</span>
              </li>
            </ul>

            <div className="pt-3">
              <button
                onClick={() => onLaunchTracker('applications')}
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 group cursor-pointer"
              >
                <span>Enter Tracker</span>
                <ArrowRight size={14} className="transform group-hover:translate-x-1 transition" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div 
              onClick={() => onLaunchTracker('kanban')}
              className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-teal-500/30 dark:hover:border-teal-500/30 cursor-pointer transition text-left group"
            >
              <div className="bg-blue-100 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 p-2 rounded-xl inline-block mb-3 group-hover:scale-105 transition">
                <Layers size={18} />
              </div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">Admissions Kanban</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed font-medium">
                Visualize admissions milestones. Drag columns to instantly adjust statuses and schedule interviews.
              </p>
            </div>

            <div 
              onClick={() => onLaunchTracker('calendar')}
              className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-teal-500/30 dark:hover:border-teal-500/30 cursor-pointer transition text-left group"
            >
              <div className="bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 p-2 rounded-xl inline-block mb-3 group-hover:scale-105 transition">
                <Calendar size={18} />
              </div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">Deadlines Calendar</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed font-medium">
                Keep key dates organized. Interactive calendar displays primary, secondary, and interview deadlines.
              </p>
            </div>

            <div 
              onClick={() => onLaunchTracker('essays')}
              className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-teal-500/30 dark:hover:border-teal-500/30 cursor-pointer transition text-left group"
            >
              <div className="bg-amber-100 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 p-2 rounded-xl inline-block mb-3 group-hover:scale-105 transition">
                <BookOpen size={18} />
              </div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">Secondary Essays Hub</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed font-medium">
                Track secondary prompts, character counts, and draft states. Mark completed prompts to update school status.
              </p>
            </div>

            <div 
              onClick={() => onLaunchTracker('financials')}
              className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-teal-500/30 dark:hover:border-teal-500/30 cursor-pointer transition text-left group"
            >
              <div className="bg-purple-100 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 p-2 rounded-xl inline-block mb-3 group-hover:scale-105 transition">
                <DollarSign size={18} />
              </div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">Financial Ledger</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed font-medium">
                Manage your budget carefully. Track service fees, auxiliary costs, and travel expenses in one place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CSV Import Tutorial Section */}
      <section className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/50 rounded-3xl p-6 md:p-8">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block">Instant Onboarding</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Transition in 3 Seconds with CSV Import
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium max-w-xl mx-auto">
            Already have your school application list inside Microsoft Excel, Google Sheets, or MSAR? Export your list as a `.csv` file, click import at the top right, and begin instantly.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 text-left">
            <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-2xs">
              <div className="w-7 h-7 rounded-lg bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold text-xs mb-3">1</div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-white">Prepare Columns</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Provide simple headers in your spreadsheet such as <code>School Name</code>, <code>Status</code>, and <code>Notes</code>.
              </p>
            </div>

            <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-2xs">
              <div className="w-7 h-7 rounded-lg bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold text-xs mb-3">2</div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-white">Click Import</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Click the <strong>Import</strong> button in the top control menu, select your <code>.csv</code> file, and watch the list populate.
              </p>
            </div>

            <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-2xs">
              <div className="w-7 h-7 rounded-lg bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold text-xs mb-3">3</div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-white">Ready to Track!</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Drag cards on your Kanban board, add essays, and schedule key dates with immediate offline feedback.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={onImportClick}
              className="px-6 py-3 bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/40 dark:hover:bg-teal-950/60 text-teal-700 dark:text-teal-300 font-bold text-xs rounded-xl transition flex items-center justify-center space-x-1.5 mx-auto cursor-pointer"
            >
              <Upload size={14} />
              <span>Try Importing Now</span>
            </button>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions Section */}
      <section className="max-w-3xl mx-auto space-y-6">
        <div className="text-center">
          <span className="text-[10px] font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest block">Help & Support</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight mt-1">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3 pt-4">
          {faqs.map((faq, idx) => {
            const isExpanded = expandedFaq === idx;
            return (
              <div 
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-xs sm:text-sm text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/40 transition cursor-pointer"
                >
                  <span>{faq.question}</span>
                  {isExpanded ? (
                    <ChevronUp size={16} className="text-slate-500" />
                  ) : (
                    <ChevronDown size={16} className="text-slate-500" />
                  )}
                </button>
                
                {isExpanded && (
                  <div className="px-5 pb-5 pt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-50 dark:border-slate-800/50 font-medium">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Conversion / CTA */}
      <section className="text-center p-8 bg-gradient-to-br from-teal-600 to-emerald-600 text-white rounded-3xl space-y-4 shadow-sm relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)] pointer-events-none" />
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Ready to Master Your Application Cycle?</h2>
        <p className="text-xs sm:text-sm text-teal-50 max-w-xl mx-auto font-medium">
          Take control of deadlines, draft secondary prompts efficiently, and monitor your medical school trajectory today.
        </p>
        <div className="pt-3">
          <button
            onClick={() => onLaunchTracker('applications')}
            className="px-8 py-3.5 bg-white hover:bg-slate-50 text-teal-700 font-bold text-xs rounded-xl shadow-md hover:shadow-lg transition flex items-center justify-center space-x-1.5 mx-auto cursor-pointer"
          >
            <span>Enter Interactive Dashboard</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </section>
      
    </div>
  );
}
