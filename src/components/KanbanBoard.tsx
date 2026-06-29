import React, { useState } from 'react';
import { MedSchoolApplication } from '../types';
import { ArrowLeftRight, Check, ChevronRight, Edit2, Calendar } from 'lucide-react';
import { getOfflineSchoolAdmissions } from '../data/schoolAdmissionsDatabase';

interface KanbanBoardProps {
  applications: MedSchoolApplication[];
  onUpdateStatus: (id: string, newStatus: string) => void;
  onEdit: (app: MedSchoolApplication) => void;
}

interface Column {
  id: string;
  title: string;
  statuses: string[];
  color: string;
  bgColor: string;
  borderColor: string;
}

const KANBAN_COLUMNS: Column[] = [
  {
    id: 'prospects',
    title: 'Prospects & Prep',
    statuses: ['Prospect', 'Primary In Progress'],
    color: 'text-slate-600 bg-slate-100',
    bgColor: 'bg-slate-50/50',
    borderColor: 'border-slate-200/60'
  },
  {
    id: 'primary',
    title: 'Primary Submitted',
    statuses: ['Primary Submitted', 'Secondary Received'],
    color: 'text-blue-600 bg-blue-50',
    bgColor: 'bg-blue-50/20',
    borderColor: 'border-blue-100'
  },
  {
    id: 'secondary',
    title: 'Secondary Done',
    statuses: ['Secondary Submitted', 'Under Review'],
    color: 'text-amber-600 bg-amber-50',
    bgColor: 'bg-amber-50/10',
    borderColor: 'border-amber-100'
  },
  {
    id: 'interviews',
    title: 'Interviews',
    statuses: ['Interview Invite', 'Interview Scheduled', 'Interview Completed'],
    color: 'text-indigo-600 bg-indigo-50',
    bgColor: 'bg-indigo-50/10',
    borderColor: 'border-indigo-100'
  },
  {
    id: 'accepted',
    title: 'Accepted 🎉',
    statuses: ['Accepted'],
    color: 'text-emerald-600 bg-emerald-50',
    bgColor: 'bg-emerald-50/20',
    borderColor: 'border-emerald-100'
  },
  {
    id: 'other-decisions',
    title: 'Waitlist / Rejected',
    statuses: ['Waitlisted', 'Rejected'],
    color: 'text-rose-600 bg-rose-50',
    bgColor: 'bg-rose-50/10',
    borderColor: 'border-rose-100'
  }
];

export default function KanbanBoard({ applications, onUpdateStatus, onEdit }: KanbanBoardProps) {
  const [draggedAppId, setDraggedAppId] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedAppId(id);
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain') || draggedAppId;
    if (!id) return;

    const column = KANBAN_COLUMNS.find(c => c.id === targetColumnId);
    if (column) {
      // Default to first status in that column
      const newStatus = column.statuses[0];
      onUpdateStatus(id, newStatus);
    }
    setDraggedAppId(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-800">Application Pipeline</h2>
          <p className="text-xs text-slate-500">Drag & drop cards to progress schools, or use quick dropdown status updates.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 overflow-x-auto pb-4">
        {KANBAN_COLUMNS.map((column) => {
          // Filter applications matching statuses in this column
          const columnApps = applications.filter((app) => column.statuses.includes(app.status));

          return (
            <div
              key={column.id}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, column.id)}
              className={`rounded-2xl border ${column.borderColor} ${column.bgColor} p-4 flex flex-col min-h-[500px] transition`}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${column.color}`}>
                  {column.title}
                </span>
                <span className="text-xs font-semibold text-slate-400 bg-white px-2 py-0.5 rounded-md border border-slate-100 shadow-3xs">
                  {columnApps.length}
                </span>
              </div>

              {/* Column Cards */}
              <div className="space-y-3 flex-1 overflow-y-auto">
                {columnApps.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-28 border border-dashed border-slate-200 rounded-xl p-3 text-center">
                    <p className="text-[10px] text-slate-400 font-medium">Drop applications here</p>
                  </div>
                ) : (
                  columnApps.map((app) => (
                    <div
                      key={app.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, app.id)}
                      className="bg-white rounded-xl border border-slate-100 p-3.5 shadow-sm hover:shadow-md transition cursor-grab active:cursor-grabbing group relative"
                    >
                      {/* School Name & Program */}
                      <div className="mb-2">
                        <div className="flex items-start justify-between">
                          <h4 className="font-bold text-slate-800 text-xs tracking-tight transition truncate pr-6" title={app.schoolName}>
                            <a
                              id={`kanban-school-portal-link-${app.id}`}
                              href={app.portalUrl || getOfflineSchoolAdmissions(app.schoolName).portalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-teal-600 hover:text-teal-500 hover:underline transition-colors"
                            >
                              {app.schoolName}
                            </a>
                          </h4>
                          <button
                            onClick={() => onEdit(app)}
                            className="absolute top-3.5 right-3.5 text-slate-400 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition p-1 rounded-md hover:bg-slate-50"
                          >
                            <Edit2 size={11} />
                          </button>
                        </div>
                        <div className="flex items-center space-x-1.5 mt-1">
                          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider bg-slate-100 px-1.5 py-0.5 rounded">
                            {app.programType}
                          </span>
                          <span className="text-[9px] font-semibold text-slate-400">
                            {app.applicationType}
                          </span>
                        </div>
                      </div>

                      {/* Timeline Info */}
                      {app.secondaryDeadline && (
                        <div className="flex items-center space-x-1 text-[10px] text-amber-600 bg-amber-50/50 px-2 py-0.5 rounded-md mb-2.5">
                          <Calendar size={10} />
                          <span className="font-medium truncate">Sec. Due: {app.secondaryDeadline}</span>
                        </div>
                      )}

                      {/* Dropdown status update for quick clicking */}
                      <div className="mt-3 pt-2.5 border-t border-slate-50 flex items-center justify-between">
                        <select
                          value={app.status}
                          onChange={(e) => onUpdateStatus(app.id, e.target.value)}
                          className="text-[10px] font-semibold text-slate-600 bg-slate-50 hover:bg-slate-100 border-0 rounded-lg px-2 py-1 outline-hidden cursor-pointer"
                        >
                          {column.statuses.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                          <option disabled>─── Move To ───</option>
                          {KANBAN_COLUMNS.filter(c => c.id !== column.id).map(c => (
                            <option key={c.statuses[0]} value={c.statuses[0]}>
                              {c.title.replace('🎉', '')}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
