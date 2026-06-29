import React, { useState, useEffect } from 'react';
import { X, Save, Sparkles, Loader2, CheckCircle, AlertCircle, Trash2 } from 'lucide-react';
import { MedSchoolApplication, ProgramType, ApplicationType, SecondaryEssay } from '../types';
import { MEDICAL_SCHOOLS_PRESETS, MedicalSchoolPreset } from '../data/medicalSchools';
import { getOfflineSchoolAdmissions } from '../data/schoolAdmissionsDatabase';

interface AddEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (app: Partial<MedSchoolApplication>) => void;
  application?: MedSchoolApplication | null;
}

const STATUS_OPTIONS = [
  'Prospect',
  'Primary In Progress',
  'Primary Submitted',
  'Secondary Received',
  'Secondary Submitted',
  'Under Review',
  'Interview Invite',
  'Interview Scheduled',
  'Interview Completed',
  'Waitlisted',
  'Accepted',
  'Rejected',
  'Withdrawn'
];

export default function AddEditModal({ isOpen, onClose, onSave, application }: AddEditModalProps) {
  const [schoolName, setSchoolName] = useState('');
  const [programType, setProgramType] = useState<ProgramType>('MD');
  const [applicationType, setApplicationType] = useState<ApplicationType>('AMCAS');
  const [status, setStatus] = useState('Prospect');
  const [dateSubmittedPrimary, setDateSubmittedPrimary] = useState('');
  const [dateReceivedSecondary, setDateReceivedSecondary] = useState('');
  const [dateSubmittedSecondary, setDateSubmittedSecondary] = useState('');
  const [interviewDate, setInterviewDate] = useState('');
  const [decisionDate, setDecisionDate] = useState('');
  const [notes, setNotes] = useState('');
  const [primaryDeadline, setPrimaryDeadline] = useState('');
  const [secondaryDeadline, setSecondaryDeadline] = useState('');
  const [portalUrl, setPortalUrl] = useState('');
  
  // Cost tracking states
  const [secondaryFee, setSecondaryFee] = useState<string>('');
  const [travelExpenses, setTravelExpenses] = useState<string>('');
  const [otherExpenses, setOtherExpenses] = useState<string>('');

  // Autocomplete state
  const [suggestions, setSuggestions] = useState<MedicalSchoolPreset[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Gemini AI Lookup states
  const [essays, setEssays] = useState<SecondaryEssay[]>([]);
  const [isFetching, setIsFetching] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [fetchSuccess, setFetchSuccess] = useState<boolean>(false);
  const [lastLookupName, setLastLookupName] = useState('');

  useEffect(() => {
    if (application) {
      setSchoolName(application.schoolName);
      setProgramType(application.programType);
      setApplicationType(application.applicationType);
      setStatus(application.status);
      setDateSubmittedPrimary(application.dateSubmittedPrimary || '');
      setDateReceivedSecondary(application.dateReceivedSecondary || '');
      setDateSubmittedSecondary(application.dateSubmittedSecondary || '');
      setInterviewDate(application.interviewDate || '');
      setDecisionDate(application.decisionDate || '');
      setNotes(application.notes || '');
      setPortalUrl(application.portalUrl || '');
      setPrimaryDeadline(application.primaryDeadline || '');
      setSecondaryDeadline(application.secondaryDeadline || '');
      setSecondaryFee(application.secondaryFee?.toString() || '');
      setTravelExpenses(application.travelExpenses?.toString() || '');
      setOtherExpenses(application.otherExpenses?.toString() || '');
      setEssays(application.essays || []);
      setLastLookupName(application.schoolName || '');
    } else {
      setSchoolName('');
      setProgramType('MD');
      setApplicationType('AMCAS');
      setStatus('Prospect');
      setDateSubmittedPrimary('');
      setDateReceivedSecondary('');
      setDateSubmittedSecondary('');
      setInterviewDate('');
      setDecisionDate('');
      setNotes('');
      setPortalUrl('');
      setPrimaryDeadline('');
      setSecondaryDeadline('');
      setSecondaryFee('');
      setTravelExpenses('');
      setOtherExpenses('');
      setEssays([]);
      setLastLookupName('');
    }
    setSuggestions([]);
    setShowSuggestions(false);
    setIsFetching(false);
    setFetchError(null);
    setFetchSuccess(false);
  }, [application, isOpen]);

  const handleAutoFill = async (nameToUse?: string, isAutoTrigger = false) => {
    const targetName = nameToUse || schoolName;
    if (!targetName.trim()) return;

    // Skip auto-trigger if we are editing an existing application, to avoid over-writing existing data
    if (isAutoTrigger && application) return;

    // Check if we already looked up this name to prevent duplicate calls
    if (targetName.trim().toLowerCase() === lastLookupName.toLowerCase()) return;
    setLastLookupName(targetName.trim());

    setIsFetching(true);
    setFetchError(null);
    setFetchSuccess(false);

    try {
      let data;
      try {
        const res = await fetch('/api/lookup-school', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ schoolName: targetName.trim() }),
        });

        if (res.ok) {
          data = await res.json();
        } else {
          console.warn('Live lookup failed, falling back to offline database...');
          data = getOfflineSchoolAdmissions(targetName);
        }
      } catch (fetchErr) {
        console.warn('Network error during live lookup, falling back to offline database:', fetchErr);
        data = getOfflineSchoolAdmissions(targetName);
      }
      
      if (data.secondaryFee !== undefined && data.secondaryFee !== null) {
        setSecondaryFee(data.secondaryFee.toString());
      }
      if (data.portalUrl) {
        setPortalUrl(data.portalUrl);
      }
      
      if (data.notes) {
        if (notes.trim()) {
          setNotes(prev => prev + '\n\n' + data.notes);
        } else {
          setNotes(data.notes);
        }
      }

      if (data.essays && Array.isArray(data.essays)) {
        const mappedEssays = data.essays.map((essay: any) => ({
          id: Math.random().toString(36).substr(2, 9),
          prompt: essay.prompt,
          essayText: '',
          maxWords: essay.maxWords || undefined,
          limitType: 'words' as const,
          status: 'Not Started' as const,
        }));
        
        if (essays.length > 0) {
          const existingPrompts = new Set(essays.map(e => e.prompt.toLowerCase()));
          const uniqueNew = mappedEssays.filter((e: any) => !existingPrompts.has(e.prompt.toLowerCase()));
          setEssays([...essays, ...uniqueNew]);
        } else {
          setEssays(mappedEssays);
        }
      }

      // Add a tiny realistic delay for excellent UX feedback
      await new Promise(resolve => setTimeout(resolve, 350));
      setFetchSuccess(true);
    } catch (err: any) {
      console.error(err);
      setFetchError(err.message || 'An error occurred while fetching school information.');
    } finally {
      setIsFetching(false);
    }
  };

  if (!isOpen) return null;

  const handleNameChange = (val: string) => {
    setSchoolName(val);
    if (!val.trim()) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    const filtered = MEDICAL_SCHOOLS_PRESETS.filter(school =>
      school.name.toLowerCase().includes(val.toLowerCase())
    );
    setSuggestions(filtered.slice(0, 6));
    setShowSuggestions(true);
  };

  const handleSelectSuggestion = (school: MedicalSchoolPreset) => {
    setSchoolName(school.name);
    setProgramType(school.programType);
    setApplicationType(school.applicationType);
    setPrimaryDeadline(school.primaryDeadline);
    setSecondaryDeadline(school.secondaryDeadline);
    setNotes(school.notes);
    setShowSuggestions(false);
    setSuggestions([]);
    
    // Automatically trigger lookup!
    handleAutoFill(school.name, true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schoolName.trim()) return;

    onSave({
      id: application?.id,
      schoolName: schoolName.trim(),
      programType,
      applicationType,
      status,
      dateSubmittedPrimary: dateSubmittedPrimary || undefined,
      dateReceivedSecondary: dateReceivedSecondary || undefined,
      dateSubmittedSecondary: dateSubmittedSecondary || undefined,
      interviewDate: interviewDate || undefined,
      decisionDate: decisionDate || undefined,
      notes: notes.trim() || undefined,
      portalUrl: portalUrl.trim() || undefined,
      primaryDeadline: primaryDeadline || undefined,
      secondaryDeadline: secondaryDeadline || undefined,
      secondaryFee: secondaryFee ? Number(secondaryFee) : undefined,
      travelExpenses: travelExpenses ? Number(travelExpenses) : undefined,
      otherExpenses: otherExpenses ? Number(otherExpenses) : undefined,
      essays: essays.length > 0 ? essays : undefined,
    });
    onClose();
  };

  return (
    <div id="add-edit-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
      <div id="add-edit-modal-container" className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-100 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50">
          <h3 className="text-lg font-semibold text-slate-900">
            {application ? 'Edit Application' : 'Add New Medical School'}
          </h3>
          <button
            id="close-modal-btn"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* School Name */}
          <div className="relative">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
              Medical School Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Johns Hopkins School of Medicine"
              value={schoolName}
              onChange={(e) => handleNameChange(e.target.value)}
              onFocus={() => {
                if (schoolName.trim()) {
                  const filtered = MEDICAL_SCHOOLS_PRESETS.filter(school =>
                    school.name.toLowerCase().includes(schoolName.toLowerCase())
                  );
                  setSuggestions(filtered.slice(0, 6));
                  setShowSuggestions(true);
                }
              }}
              onBlur={() => {
                // Delay to allow item clicks to fire before hiding the dropdown
                setTimeout(() => {
                  setShowSuggestions(false);
                  const trimmed = schoolName.trim();
                  if (trimmed.length > 4 && trimmed.toLowerCase() !== lastLookupName.toLowerCase()) {
                    handleAutoFill(trimmed, true);
                  }
                }, 200);
              }}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-hidden"
            />

            {showSuggestions && suggestions.length > 0 && (
              <div id="autocomplete-dropdown" className="absolute z-50 left-0 right-0 mt-1 rounded-xl border border-slate-200 bg-white shadow-xl max-h-60 overflow-y-auto py-1.5">
                <p className="text-[10px] font-bold text-slate-400 px-3.5 py-1 uppercase tracking-wider">Suggested Medical Schools</p>
                {suggestions.map((school) => (
                  <button
                    key={school.name}
                    type="button"
                    onClick={() => handleSelectSuggestion(school)}
                    className="w-full text-left px-3.5 py-2 hover:bg-slate-50 flex items-center justify-between text-sm transition"
                  >
                    <span className="font-medium text-slate-800 truncate mr-2">{school.name}</span>
                    <div className="flex items-center space-x-1.5 flex-shrink-0">
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-teal-50 text-teal-700 border border-teal-100 uppercase">
                        {school.programType}
                      </span>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 uppercase">
                        {school.applicationType}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Gemini AI Auto-Fill Service */}
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4.5 space-y-3 shadow-2xs">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center space-x-2">
                <div className="bg-teal-500/10 text-teal-600 p-1.5 rounded-lg">
                  <Sparkles size={16} className="animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Gemini Smart Import</h4>
                  <p className="text-[11px] text-slate-500">Auto-lookup application fees, secondary deadlines, and essays</p>
                </div>
              </div>
              
              <button
                type="button"
                onClick={handleAutoFill}
                disabled={isFetching || !schoolName.trim()}
                className="flex items-center space-x-1.5 rounded-xl bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-2xs"
              >
                {isFetching ? (
                  <>
                    <Loader2 size={13} className="animate-spin" />
                    <span>Searching Web...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={13} className="text-teal-400" />
                    <span>Auto-Fill Info</span>
                  </>
                )}
              </button>
            </div>

            {/* Fetch Status Messages */}
            {fetchError && (
              <div className="flex items-start space-x-2 bg-rose-50 text-rose-800 border border-rose-100 rounded-xl p-3 text-xs leading-relaxed animate-in fade-in duration-200">
                <AlertCircle size={15} className="text-rose-500 mt-0.5 flex-shrink-0" />
                <span>{fetchError}</span>
              </div>
            )}

            {fetchSuccess && (
              <div className="flex items-center space-x-2 bg-teal-50 text-teal-800 border border-teal-100 rounded-xl p-3 text-xs animate-in fade-in duration-200">
                <CheckCircle size={15} className="text-teal-500 flex-shrink-0" />
                <span>Successfully imported application costs and secondary requirements for {schoolName}!</span>
              </div>
            )}

            {/* Fetched Essays List */}
            {essays.length > 0 && (
              <div className="bg-white border border-slate-100 rounded-xl p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-600 uppercase tracking-wider text-[10px]">Loaded Secondary Essays ({essays.length})</span>
                  <button
                    type="button"
                    onClick={() => setEssays([])}
                    className="flex items-center space-x-1 text-[10px] font-bold text-rose-600 hover:text-rose-800 transition"
                  >
                    <Trash2 size={10} />
                    <span>Clear Essays</span>
                  </button>
                </div>
                <div className="max-h-48 overflow-y-auto space-y-2 pr-1.5 scrollbar-thin">
                  {essays.map((essay, i) => (
                    <div key={essay.id || i} className="bg-slate-50/50 border border-slate-100 rounded-lg p-2.5">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-slate-600 text-[10px]">Prompt #{i + 1}</span>
                        {essay.maxWords && (
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-sm bg-slate-100 text-slate-500">
                            Limit: {essay.maxWords} words
                          </span>
                        )}
                      </div>
                      <p className="text-slate-700 leading-relaxed text-[11px] font-medium break-words">
                        {essay.prompt}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Program Type */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Program Type
              </label>
              <select
                value={programType}
                onChange={(e) => setProgramType(e.target.value as ProgramType)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-hidden bg-white"
              >
                <option value="MD">MD</option>
                <option value="DO">DO</option>
                <option value="MD-PhD">MD-PhD</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Application Service */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Application Service
              </label>
              <select
                value={applicationType}
                onChange={(e) => setApplicationType(e.target.value as ApplicationType)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-hidden bg-white"
              >
                <option value="AMCAS">AMCAS (MD)</option>
                <option value="AACOMAS">AACOMAS (DO)</option>
                <option value="TMDSAS">TMDSAS (Texas)</option>
                <option value="Direct">Direct / Other</option>
              </select>
            </div>

            {/* Status */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Current Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-hidden bg-white font-medium text-teal-700"
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="border-t border-slate-100 my-4"></div>

          {/* Key Milestones & Dates */}
          <h4 className="text-sm font-semibold text-slate-800 mb-3">Key Milestones & Dates</h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2 grid grid-cols-2 gap-4 bg-slate-50 p-3 rounded-xl border border-slate-100 mb-1">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Official Primary Deadline
                </label>
                <input
                  type="date"
                  value={primaryDeadline}
                  onChange={(e) => setPrimaryDeadline(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-800 bg-white focus:border-teal-500 outline-hidden font-semibold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Official Secondary Deadline
                </label>
                <input
                  type="date"
                  value={secondaryDeadline}
                  onChange={(e) => setSecondaryDeadline(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-800 bg-white focus:border-teal-500 outline-hidden font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Primary Submitted Date
              </label>
              <input
                type="date"
                value={dateSubmittedPrimary}
                onChange={(e) => setDateSubmittedPrimary(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Secondary Received Date
              </label>
              <input
                type="date"
                value={dateReceivedSecondary}
                onChange={(e) => setDateReceivedSecondary(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Secondary Submitted Date
              </label>
              <input
                type="date"
                value={dateSubmittedSecondary}
                onChange={(e) => setDateSubmittedSecondary(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Interview Invitation / Date
              </label>
              <input
                type="date"
                value={interviewDate}
                onChange={(e) => setInterviewDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Decision Date
              </label>
              <input
                type="date"
                value={decisionDate}
                onChange={(e) => setDecisionDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-hidden"
              />
            </div>
          </div>

          <div className="border-t border-slate-100 my-4"></div>

          {/* Expenses & Fees */}
          <h4 className="text-sm font-semibold text-slate-800 mb-3">Application Expenses & Fees (Optional)</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Secondary Fee ($)
              </label>
              <input
                type="number"
                placeholder="e.g. 100"
                value={secondaryFee}
                onChange={(e) => setSecondaryFee(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 bg-white focus:border-teal-500 focus:ring-1 focus:ring-teal-100 outline-hidden font-semibold"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Travel / Lodging ($)
              </label>
              <input
                type="number"
                placeholder="e.g. 250"
                value={travelExpenses}
                onChange={(e) => setTravelExpenses(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 bg-white focus:border-teal-500 focus:ring-1 focus:ring-teal-100 outline-hidden font-semibold"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Other Expenses ($)
              </label>
              <input
                type="number"
                placeholder="e.g. 70"
                value={otherExpenses}
                onChange={(e) => setOtherExpenses(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 bg-white focus:border-teal-500 focus:ring-1 focus:ring-teal-100 outline-hidden font-semibold"
              />
            </div>
          </div>

          <div className="border-t border-slate-100 my-4"></div>

          {/* Links and Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
              Applicant Portal URL
            </label>
            <input
              type="url"
              placeholder="https://apply.medschool.edu"
              value={portalUrl}
              onChange={(e) => setPortalUrl(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-hidden mb-4"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
              Notes & Reminders
            </label>
            <textarea
              placeholder="Add secondary prompt details, specific deadlines, letter of recommendation requirements, or portal login credentials here..."
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-hidden"
            />
          </div>
        </form>

        {/* Footer Actions */}
        <div className="border-t border-slate-100 px-6 py-4 bg-slate-50 flex items-center justify-end space-x-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl px-4 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!schoolName.trim()}
            className="flex items-center space-x-1.5 rounded-xl bg-teal-600 px-5 py-2 text-sm font-medium text-white hover:bg-teal-700 active:bg-teal-800 disabled:opacity-50 disabled:cursor-not-allowed shadow-xs transition"
          >
            <Save size={16} />
            <span>Save School</span>
          </button>
        </div>

      </div>
    </div>
  );
}
