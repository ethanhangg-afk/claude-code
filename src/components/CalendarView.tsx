import React, { useState } from 'react';
import { MedSchoolApplication } from '../types';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, FileDown, PlusCircle, ExternalLink } from 'lucide-react';
import { getOfflineSchoolAdmissions } from '../data/schoolAdmissionsDatabase';

interface CalendarViewProps {
  applications: MedSchoolApplication[];
  onEdit: (app: MedSchoolApplication) => void;
}

export default function CalendarView({ applications, onEdit }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [selectedDateStr, setSelectedDateStr] = useState<string | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Helper: Format date object as YYYY-MM-DD
  const formatDateStr = (d: Date): string => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  // Helper: Add 14 days to a YYYY-MM-DD string and return YYYY-MM-DD
  const add14Days = (dateStr: string): string => {
    const parts = dateStr.split('-');
    if (parts.length !== 3) return '';
    const y = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10) - 1;
    const d = parseInt(parts[2], 10);
    
    const date = new Date(y, m, d);
    if (isNaN(date.getTime())) return '';
    
    date.setDate(date.getDate() + 14);
    
    const ry = date.getFullYear();
    const rm = String(date.getMonth() + 1).padStart(2, '0');
    const rd = String(date.getDate()).padStart(2, '0');
    return `${ry}-${rm}-${rd}`;
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Get calendar days
  const firstDayIndex = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();

  const calendarCells: { date: Date; isCurrentMonth: boolean }[] = [];

  // Add previous month's padding days
  for (let i = firstDayIndex - 1; i >= 0; i--) {
    const d = new Date(year, month - 1, prevMonthDays - i);
    calendarCells.push({ date: d, isCurrentMonth: false });
  }

  // Add current month's days
  for (let i = 1; i <= daysInMonth; i++) {
    const d = new Date(year, month, i);
    calendarCells.push({ date: d, isCurrentMonth: true });
  }

  // Add next month's padding days to make full grid of 42
  const totalCellsNeeded = 42;
  const nextMonthCellsCount = totalCellsNeeded - calendarCells.length;
  for (let i = 1; i <= nextMonthCellsCount; i++) {
    const d = new Date(year, month + 1, i);
    calendarCells.push({ date: d, isCurrentMonth: false });
  }

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // Extract all relevant calendar events
  interface CalendarEvent {
    id: string;
    application: MedSchoolApplication;
    type: 'primary' | 'secondary' | 'interview' | 'decision' | 'secondary-2weeks';
    dateStr: string;
    label: string;
    color: string;
    bgColor: string;
  }

  const getEventsForDate = (dateStr: string): CalendarEvent[] => {
    const events: CalendarEvent[] = [];

    applications.forEach((app) => {
      if (app.primaryDeadline && app.primaryDeadline === dateStr) {
        events.push({
          id: `${app.id}-primary`,
          application: app,
          type: 'primary',
          dateStr,
          label: 'Primary Deadline',
          color: 'text-rose-700 border-rose-200 bg-rose-50',
          bgColor: 'bg-rose-500'
        });
      }
      if (app.secondaryDeadline && app.secondaryDeadline === dateStr) {
        events.push({
          id: `${app.id}-secondary`,
          application: app,
          type: 'secondary',
          dateStr,
          label: 'Secondary Deadline',
          color: 'text-amber-700 border-amber-200 bg-amber-50',
          bgColor: 'bg-amber-500'
        });
      }
      if (app.interviewDate && app.interviewDate === dateStr) {
        events.push({
          id: `${app.id}-interview`,
          application: app,
          type: 'interview',
          dateStr,
          label: 'Interview Date 🎤',
          color: 'text-teal-700 border-teal-200 bg-teal-50',
          bgColor: 'bg-teal-500'
        });
      }
      if (app.decisionDate && app.decisionDate === dateStr) {
        events.push({
          id: `${app.id}-decision`,
          application: app,
          type: 'decision',
          dateStr,
          label: 'Decision Day!',
          color: 'text-emerald-700 border-emerald-200 bg-emerald-50',
          bgColor: 'bg-emerald-500'
        });
      }
      if (app.dateReceivedSecondary) {
        const twoWeeksDate = add14Days(app.dateReceivedSecondary);
        if (twoWeeksDate === dateStr) {
          events.push({
            id: `${app.id}-secondary-2weeks`,
            application: app,
            type: 'secondary-2weeks',
            dateStr,
            label: '2 Weeks Since Secondary Received ⏰',
            color: 'text-indigo-700 border-indigo-200 bg-indigo-50',
            bgColor: 'bg-indigo-500'
          });
        }
      }
    });

    return events;
  };

  // Selected date events
  const selectedDateEvents = selectedDateStr ? getEventsForDate(selectedDateStr) : [];

  // Export standard .ics file
  const handleExportICS = () => {
    let icsContent = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//MedPath Tracker//NONSGML v1.0//EN\r\n';

    applications.forEach((app) => {
      // Helper function to create ICS event
      const addEvent = (dateStr: string, title: string, desc: string) => {
        const d = new Date(dateStr);
        if (isNaN(d.getTime())) return;
        
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        const dateFormatted = `${y}${m}${day}`;

        icsContent += 'BEGIN:VEVENT\r\n';
        icsContent += `DTSTART;VALUE=DATE:${dateFormatted}\r\n`;
        icsContent += `DTEND;VALUE=DATE:${dateFormatted}\r\n`;
        icsContent += `SUMMARY:${title}\r\n`;
        icsContent += `DESCRIPTION:${desc}\r\n`;
        icsContent += 'END:VEVENT\r\n';
      };

      if (app.primaryDeadline) {
        addEvent(app.primaryDeadline, `${app.schoolName} - Primary Application Deadline`, `Primary submission deadline for ${app.schoolName}.`);
      }
      if (app.secondaryDeadline) {
        addEvent(app.secondaryDeadline, `${app.schoolName} - Secondary Essay Deadline`, `Secondary application submission deadline for ${app.schoolName}.`);
      }
      if (app.interviewDate) {
        addEvent(app.interviewDate, `${app.schoolName} - Admissions Interview`, `Interview scheduled for medical school admissions at ${app.schoolName}.`);
      }
      if (app.decisionDate) {
        addEvent(app.decisionDate, `${app.schoolName} - Admissions Decision release`, `Decision announcement release date for ${app.schoolName}.`);
      }
      if (app.dateReceivedSecondary) {
        const twoWeeksDate = add14Days(app.dateReceivedSecondary);
        if (twoWeeksDate) {
          addEvent(twoWeeksDate, `${app.schoolName} - 2 Weeks Since Secondary Received`, `Reminder that today marks exactly 2 weeks since the secondary application was received for ${app.schoolName}.`);
        }
      }
    });

    icsContent += 'END:VCALENDAR\r\n';

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `medpath_calendar_${new Date().toISOString().split('T')[0]}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Calendar Grid Section */}
      <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-5 shadow-xs flex flex-col">
        {/* Navigation Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-base font-bold text-slate-800 flex items-center space-x-2">
              <CalendarIcon size={18} className="text-teal-600" />
              <span>Deadlines & Milestones Calendar</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">Visualize key application turnarounds & interview dates.</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={handleExportICS}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition"
              title="Download standard calendar format (.ics)"
            >
              <FileDown size={14} />
              <span>Export iCal / GCal</span>
            </button>
            <div className="flex items-center border border-slate-200 rounded-lg p-0.5">
              <button onClick={prevMonth} className="p-1 text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-md transition">
                <ChevronLeft size={16} />
              </button>
              <span className="text-xs font-bold px-3 text-slate-700 min-w-[100px] text-center">
                {monthNames[month]} {year}
              </span>
              <button onClick={nextMonth} className="p-1 text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-md transition">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Days of Week Header */}
        <div className="grid grid-cols-7 gap-1 text-center font-bold text-slate-400 text-[10px] uppercase tracking-wider mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="py-1">{day}</div>
          ))}
        </div>

        {/* Monthly Calendar Grid */}
        <div className="grid grid-cols-7 gap-1 bg-slate-50 rounded-xl p-1">
          {calendarCells.map((cell, index) => {
            const dateStr = formatDateStr(cell.date);
            const events = getEventsForDate(dateStr);
            const isToday = formatDateStr(new Date()) === dateStr;
            const isSelected = selectedDateStr === dateStr;

            return (
              <div
                key={index}
                onClick={() => setSelectedDateStr(dateStr)}
                className={`min-h-[85px] bg-white rounded-lg p-2 flex flex-col justify-between border cursor-pointer transition ${
                  cell.isCurrentMonth ? 'text-slate-800' : 'text-slate-300'
                } ${
                  isSelected ? 'border-teal-500 ring-2 ring-teal-100' : 'border-slate-100 hover:border-teal-200'
                } ${isToday ? 'bg-teal-50/20' : ''}`}
              >
                {/* Date display */}
                <div className="flex justify-between items-start">
                  <span className={`text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center ${
                    isToday ? 'bg-teal-600 text-white' : ''
                  }`}>
                    {cell.date.getDate()}
                  </span>
                  
                  {/* Event indicators */}
                  {events.length > 0 && (
                    <div className="flex space-x-1">
                      {events.slice(0, 3).map((ev) => (
                        <div
                          key={ev.id}
                          className={`w-1.5 h-1.5 rounded-full ${ev.bgColor}`}
                          title={`${ev.application.schoolName}: ${ev.label}`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Event labels mini-list */}
                <div className="mt-1 space-y-1 overflow-hidden">
                  {events.slice(0, 2).map((ev) => (
                    <div
                      key={ev.id}
                      className="text-[9px] font-semibold tracking-tight truncate px-1 py-0.5 rounded-sm leading-tight bg-slate-100 border border-slate-200 max-w-full"
                    >
                      {ev.application.schoolName.split(' ')[0]}
                    </div>
                  ))}
                  {events.length > 2 && (
                    <div className="text-[8px] font-bold text-slate-400 pl-1 text-right">
                      +{events.length - 2} more
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Day Details Section */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs flex flex-col">
        <h3 className="text-sm font-bold text-slate-800 mb-3 border-b border-slate-100 pb-2 flex items-center space-x-1.5">
          <CalendarIcon size={14} className="text-slate-500" />
          <span>Deadlines on Date</span>
        </h3>

        {selectedDateStr ? (
          <div className="flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <p className="text-xs font-bold text-slate-500 bg-slate-100 rounded-lg px-3 py-1.5 inline-block">
                {new Date(selectedDateStr + 'T12:00:00').toLocaleDateString(undefined, {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>

              {selectedDateEvents.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center border border-dashed border-slate-100 rounded-xl p-4">
                  <CalendarIcon size={24} className="text-slate-300 mb-2" />
                  <p className="text-xs text-slate-400">No submission deadlines or interviews scheduled on this date.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedDateEvents.map((ev) => (
                    <div
                      key={ev.id}
                      className={`rounded-xl border p-3.5 space-y-2.5 transition hover:shadow-xs ${ev.color}`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-slate-800 text-xs">
                            <a
                              id={`calendar-school-portal-link-${ev.id}`}
                              href={ev.application.portalUrl || getOfflineSchoolAdmissions(ev.application.schoolName).portalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-teal-600 hover:text-teal-500 hover:underline transition-colors"
                            >
                              {ev.application.schoolName}
                            </a>
                          </h4>
                          <p className="text-[10px] font-semibold text-slate-500 mt-0.5">{ev.label}</p>
                        </div>
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-white border border-slate-100 text-slate-600">
                          {ev.application.programType}
                        </span>
                      </div>

                      <div className="flex items-center justify-between border-t border-slate-100/60 pt-2.5">
                        {ev.application.portalUrl && (
                          <a
                            href={ev.application.portalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center space-x-1 text-[10px] font-bold text-teal-600 hover:text-teal-700"
                          >
                            <ExternalLink size={11} />
                            <span>Portal Link</span>
                          </a>
                        )}
                        <button
                          onClick={() => onEdit(ev.application)}
                          className="text-[10px] font-bold text-slate-600 hover:text-slate-800 underline ml-auto"
                        >
                          Edit Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center py-20 text-center text-slate-400">
            <CalendarIcon size={32} className="text-slate-200 mb-2 animate-pulse" />
            <p className="text-xs">Click any day on the calendar to view full deadline summaries, requirements, and scheduled interviews.</p>
          </div>
        )}
      </div>
    </div>
  );
}
