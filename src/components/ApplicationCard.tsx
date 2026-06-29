import React from 'react';
import { MedSchoolApplication } from '../types';
import { Edit2, Trash2, Calendar, FileText, CheckCircle, ExternalLink } from 'lucide-react';
import { getOfflineSchoolAdmissions } from '../data/schoolAdmissionsDatabase';

interface ApplicationCardProps {
  key?: React.Key;
  application: MedSchoolApplication;
  onEdit: (app: MedSchoolApplication) => void;
  onDelete: (id: string) => void;
}

export default function ApplicationCard({ application, onEdit, onDelete }: ApplicationCardProps) {
  // Determine color matching status
  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Accepted':
        return 'bg-teal-50 text-teal-700 border-teal-200';
      case 'Rejected':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'Waitlisted':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Interview Invite':
      case 'Interview Scheduled':
      case 'Interview Completed':
        return 'bg-violet-50 text-violet-700 border-violet-200';
      case 'Secondary Submitted':
      case 'Under Review':
        return 'bg-sky-50 text-sky-700 border-sky-200';
      case 'Secondary Received':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Primary Submitted':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Primary In Progress':
      case 'Prospect':
      default:
        return 'bg-slate-50 text-slate-600 border-slate-200';
    }
  };

  const getServiceBadgeClass = (type: string) => {
    switch (type) {
      case 'AMCAS':
        return 'bg-slate-100 text-slate-800 border-slate-200';
      case 'AACOMAS':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'TMDSAS':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-purple-100 text-purple-800 border-purple-200';
    }
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    try {
      const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' };
      return new Date(dateStr).toLocaleDateString('en-US', options);
    } catch {
      return dateStr;
    }
  };

  return (
    <div id={`app-card-${application.id}`} className="bg-white rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col justify-between group">
      {/* Upper Content */}
      <div className="p-5 flex-1 space-y-3">
        {/* Header Badges */}
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center space-x-1.5">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border uppercase tracking-wider ${getServiceBadgeClass(application.applicationType)}`}>
              {application.applicationType}
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-teal-50 text-teal-700 border border-teal-100 uppercase tracking-wider">
              {application.programType}
            </span>
          </div>

          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${getStatusBadgeClass(application.status)}`}>
            {application.status}
          </span>
        </div>

        {/* School Name */}
        <div>
          <h4 className="text-base font-semibold text-slate-900 group-hover:text-teal-700 transition-colors line-clamp-1">
            <a
              id={`card-school-portal-link-${application.id}`}
              href={application.portalUrl || getOfflineSchoolAdmissions(application.schoolName).portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline text-teal-600 dark:text-teal-400 font-bold hover:text-teal-500 transition-all"
            >
              {application.schoolName}
            </a>
          </h4>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Last updated: {formatDate(application.lastUpdated)}
          </p>
        </div>

        {/* Milestones / Dates Summary */}
        <div className="pt-2 text-xs text-slate-500 space-y-1.5">
          {application.dateSubmittedPrimary && (
            <div className="flex items-center space-x-2">
              <FileText size={13} className="text-slate-400" />
              <span>Primary: <span className="font-medium text-slate-700">{formatDate(application.dateSubmittedPrimary)}</span></span>
            </div>
          )}
          {application.dateSubmittedSecondary && (
            <div className="flex items-center space-x-2">
              <CheckCircle size={13} className="text-teal-500" />
              <span>Secondary: <span className="font-medium text-slate-700">{formatDate(application.dateSubmittedSecondary)}</span></span>
            </div>
          )}
          {application.interviewDate && (
            <div className="flex items-center space-x-2 p-1 rounded-lg bg-violet-50 text-violet-700">
              <Calendar size={13} className="text-violet-500" />
              <span>Interview: <span className="font-semibold">{formatDate(application.interviewDate)}</span></span>
            </div>
          )}
          {application.decisionDate && (
            <div className="flex items-center space-x-2 p-1 rounded-lg bg-teal-50 text-teal-700">
              <Calendar size={13} className="text-teal-500" />
              <span>Decision: <span className="font-semibold">{formatDate(application.decisionDate)}</span></span>
            </div>
          )}
        </div>

        {/* Official Deadlines */}
        {(application.primaryDeadline || application.secondaryDeadline) && (
          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-50">
            {application.primaryDeadline && (
              <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-100 px-1.5 py-0.5 rounded-md font-semibold uppercase tracking-wide">
                Primary Due: {formatDate(application.primaryDeadline)}
              </span>
            )}
            {application.secondaryDeadline && (
              <span className="text-[10px] bg-rose-50 text-rose-700 border border-rose-100 px-1.5 py-0.5 rounded-md font-semibold uppercase tracking-wide">
                Secondary Due: {formatDate(application.secondaryDeadline)}
              </span>
            )}
          </div>
        )}

        {/* Notes Preview */}
        {application.notes && (
          <p className="text-xs text-slate-400 italic line-clamp-2 pt-2 border-t border-slate-50">
            "{application.notes}"
          </p>
        )}
      </div>

      {/* Action Footer */}
      <div className="bg-slate-50 px-5 py-3 border-t border-slate-100/60 flex items-center justify-end space-x-3 opacity-90 group-hover:opacity-100 transition">
        {application.portalUrl && (
          <a
            href={application.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition mr-auto"
          >
            <ExternalLink size={13} />
            <span>Portal</span>
          </a>
        )}
        <button
          id={`edit-app-${application.id}`}
          onClick={() => onEdit(application)}
          className="flex items-center space-x-1 text-xs font-semibold text-slate-500 hover:text-teal-600 transition"
        >
          <Edit2 size={13} />
          <span>Edit</span>
        </button>
        <button
          id={`delete-app-${application.id}`}
          onClick={() => onDelete(application.id)}
          className="flex items-center space-x-1 text-xs font-semibold text-slate-400 hover:text-rose-600 transition"
        >
          <Trash2 size={13} />
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
}
