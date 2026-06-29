import React from 'react';
import { MedSchoolApplication } from '../types';
import { Award, FileText, CheckCircle2, Calendar, ClipboardCheck } from 'lucide-react';

interface StatsPanelProps {
  applications: MedSchoolApplication[];
}

export default function StatsPanel({ applications }: StatsPanelProps) {
  const total = applications.length;

  const countByStatus = (statuses: string[]) =>
    applications.filter((app) => statuses.includes(app.status)).length;

  // Groupings
  const primariesSubmitted = applications.filter((app) =>
    ['Primary Submitted', 'Secondary Received', 'Secondary Submitted', 'Under Review', 'Interview Invite', 'Interview Scheduled', 'Interview Completed', 'Waitlisted', 'Accepted', 'Rejected'].includes(app.status)
  ).length;

  const secondariesSubmitted = applications.filter((app) =>
    ['Secondary Submitted', 'Under Review', 'Interview Invite', 'Interview Scheduled', 'Interview Completed', 'Waitlisted', 'Accepted', 'Rejected'].includes(app.status)
  ).length;

  const interviewInvites = applications.filter((app) =>
    ['Interview Invite', 'Interview Scheduled', 'Interview Completed', 'Waitlisted', 'Accepted'].includes(app.status)
  ).length;

  const acceptances = applications.filter((app) => app.status === 'Accepted').length;

  // Rates
  const secondaryCompletionRate = primariesSubmitted > 0 ? Math.round((secondariesSubmitted / primariesSubmitted) * 100) : 0;
  const interviewRate = secondariesSubmitted > 0 ? Math.round((interviewInvites / secondariesSubmitted) * 100) : 0;

  return (
    <div id="stats-panel-container" className="grid grid-cols-2 lg:grid-cols-5 gap-4">
      {/* Total Applications */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Schools</span>
          <div className="p-2 rounded-xl bg-slate-50 text-slate-600">
            <ClipboardCheck size={18} />
          </div>
        </div>
        <div className="mt-4">
          <span className="text-3xl font-bold text-slate-900 tracking-tight">{total}</span>
          <p className="text-xs text-slate-400 mt-1">Schools in application list</p>
        </div>
      </div>

      {/* Primaries Submitted */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Primaries</span>
          <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
            <FileText size={18} />
          </div>
        </div>
        <div className="mt-4">
          <span className="text-3xl font-bold text-slate-900 tracking-tight">{primariesSubmitted}</span>
          <p className="text-xs text-slate-400 mt-1">Submitted / {total} total</p>
        </div>
      </div>

      {/* Secondaries Completed */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Secondaries</span>
          <div className="p-2 rounded-xl bg-teal-50 text-teal-600">
            <CheckCircle2 size={18} />
          </div>
        </div>
        <div className="mt-4">
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">{secondariesSubmitted}</span>
            <span className="text-xs font-medium text-teal-600">({secondaryCompletionRate}%)</span>
          </div>
          <p className="text-xs text-slate-400 mt-1">Submitted secondaries</p>
        </div>
      </div>

      {/* Interviews */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between col-span-1">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Interviews</span>
          <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
            <Calendar size={18} />
          </div>
        </div>
        <div className="mt-4">
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">{interviewInvites}</span>
            {secondariesSubmitted > 0 && (
              <span className="text-xs font-medium text-amber-600">({interviewRate}%)</span>
            )}
          </div>
          <p className="text-xs text-slate-400 mt-1">Interview invitations</p>
        </div>
      </div>

      {/* Acceptances */}
      <div className="bg-white p-5 rounded-2xl border border-teal-100 bg-teal-50/20 shadow-xs flex flex-col justify-between col-span-2 lg:col-span-1">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-teal-600 uppercase tracking-wider">Accepted Offers</span>
          <div className="p-2 rounded-xl bg-teal-500 text-white">
            <Award size={18} />
          </div>
        </div>
        <div className="mt-4">
          <span className="text-3xl font-bold text-teal-900 tracking-tight">{acceptances}</span>
          <p className="text-xs text-teal-700/70 mt-1">
            {acceptances > 0 ? "🎉 Congratulations!" : "Future MD/DO status"}
          </p>
        </div>
      </div>
    </div>
  );
}
