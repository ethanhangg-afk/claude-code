import React, { useState } from 'react';
import { MedSchoolApplication, SecondaryEssay } from '../types';
import { BookOpen, CheckCircle, FileText, Plus, Trash2, Edit3, Save, Sparkles, Loader2, AlertCircle } from 'lucide-react';
import { getOfflineSchoolAdmissions } from '../data/schoolAdmissionsDatabase';

interface EssayManagerProps {
  applications: MedSchoolApplication[];
  onUpdateEssays: (id: string, essays: SecondaryEssay[]) => void;
}

export default function EssayManager({ applications, onUpdateEssays }: EssayManagerProps) {
  const [selectedSchoolId, setSelectedSchoolId] = useState<string | null>(() => {
    return applications.length > 0 ? applications[0].id : null;
  });

  const [newPromptText, setNewPromptText] = useState('');
  const [newMaxWords, setNewMaxWords] = useState<string>('');
  const [newLimitType, setNewLimitType] = useState<'words' | 'characters'>('characters');
  const [essayToDelete, setEssayToDelete] = useState<string | null>(null);

  const selectedApp = applications.find(app => app.id === selectedSchoolId);
  const essays = selectedApp?.essays || [];

  const [isAutoLoading, setIsAutoLoading] = useState(false);
  const [autoLoadError, setAutoLoadError] = useState<string | null>(null);

  const handleAutoLoadPrompts = async () => {
    if (!selectedSchoolId || !selectedApp) return;
    setIsAutoLoading(true);
    setAutoLoadError(null);

    try {
      let data;
      try {
        const res = await fetch('/api/lookup-school', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ schoolName: selectedApp.schoolName }),
        });
        if (res.ok) {
          data = await res.json();
        } else {
          console.warn('Live lookup failed, falling back to offline database...');
          data = getOfflineSchoolAdmissions(selectedApp.schoolName);
        }
      } catch (err) {
        console.warn('Network error during live lookup, falling back to offline database:', err);
        data = getOfflineSchoolAdmissions(selectedApp.schoolName);
      }

      if (data && data.essays && Array.isArray(data.essays) && data.essays.length > 0) {
        const mapped = data.essays.map((essay: any) => ({
          id: `essay-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          prompt: essay.prompt,
          essayText: '',
          maxWords: essay.maxWords || undefined,
          limitType: 'words' as const,
          status: 'Not Started' as const,
        }));
        onUpdateEssays(selectedSchoolId, mapped);
      } else {
        setAutoLoadError(`Could not automatically retrieve preset prompts for "${selectedApp.schoolName}". You can manually add prompts above.`);
      }
    } catch (err: any) {
      setAutoLoadError(err.message || "An unexpected error occurred while loading prompts.");
    } finally {
      setIsAutoLoading(false);
    }
  };

  // Count helpers
  const countWords = (text: string): number => {
    if (!text || text.trim() === '') return 0;
    return text.trim().split(/\s+/).length;
  };

  const countCharacters = (text: string): number => {
    if (!text) return 0;
    return text.length;
  };

  const handleUpdateEssayField = (essayId: string, field: keyof SecondaryEssay, value: any) => {
    if (!selectedSchoolId || !selectedApp) return;

    const updatedEssays = essays.map((essay) => {
      if (essay.id === essayId) {
        return { ...essay, [field]: value };
      }
      return essay;
    });

    onUpdateEssays(selectedSchoolId, updatedEssays);
  };

  const handleAddPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSchoolId || !selectedApp || !newPromptText.trim()) return;

    const newEssay: SecondaryEssay = {
      id: `essay-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      prompt: newPromptText.trim(),
      essayText: '',
      maxWords: newMaxWords ? Number(newMaxWords) : undefined,
      limitType: newLimitType,
      status: 'Not Started'
    };

    onUpdateEssays(selectedSchoolId, [...essays, newEssay]);
    setNewPromptText('');
    setNewMaxWords('');
  };

  const handleDeletePrompt = (essayId: string) => {
    setEssayToDelete(essayId);
  };

  const confirmDeletePrompt = () => {
    if (!selectedSchoolId || !selectedApp || !essayToDelete) return;
    const updatedEssays = essays.filter(e => e.id !== essayToDelete);
    onUpdateEssays(selectedSchoolId, updatedEssays);
    setEssayToDelete(null);
  };

  // Global Essay Stats
  let globalTotalEssays = 0;
  let globalCompletedEssays = 0;

  applications.forEach((app) => {
    const appEssays = app.essays || [];
    globalTotalEssays += appEssays.length;
    globalCompletedEssays += appEssays.filter(e => e.status === 'Completed').length;
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      
      {/* Sidebar: School Selector */}
      <div className="lg:col-span-1 bg-white rounded-2xl border border-slate-100 p-4 shadow-xs flex flex-col space-y-4">
        <div>
          <h3 className="font-bold text-slate-800 text-sm flex items-center space-x-1.5">
            <BookOpen size={16} className="text-teal-600" />
            <span>Secondary Essays</span>
          </h3>
          <p className="text-[10px] text-slate-400 mt-0.5">Select a medical school to draft secondary responses.</p>
        </div>

        {/* Global Stats */}
        <div className="bg-teal-50/50 rounded-xl p-3 border border-teal-100/40">
          <div className="flex justify-between items-center text-xs font-bold text-teal-800">
            <span>Overall Progress</span>
            <span>{globalCompletedEssays} / {globalTotalEssays} Completed</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-slate-100 mt-2 overflow-hidden">
            <div
              className="h-full bg-teal-600 rounded-full transition-all duration-300"
              style={{ width: `${globalTotalEssays > 0 ? (globalCompletedEssays / globalTotalEssays) * 100 : 0}%` }}
            />
          </div>
        </div>

        {/* School List */}
        <div className="space-y-1 overflow-y-auto max-h-[450px] pr-1">
          {applications.map((app) => {
            const appEssays = app.essays || [];
            const done = appEssays.filter(e => e.status === 'Completed').length;
            const total = appEssays.length;
            const isSelected = selectedSchoolId === app.id;

            return (
              <button
                key={app.id}
                onClick={() => setSelectedSchoolId(app.id)}
                className={`w-full text-left p-3 rounded-xl transition flex justify-between items-center ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                }`}
              >
                <div className="truncate pr-2">
                  <h4 className="font-bold text-xs truncate leading-snug">{app.schoolName}</h4>
                  <p className={`text-[10px] mt-0.5 font-medium ${isSelected ? 'text-slate-400' : 'text-slate-400'}`}>
                    {app.programType} • {app.applicationType}
                  </p>
                </div>
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                  isSelected ? 'bg-slate-800 text-teal-300' : 'bg-white border border-slate-200 text-slate-600'
                }`}>
                  {done}/{total}
                </span>
              </button>
            );
          })}
          {applications.length === 0 && (
            <p className="text-xs text-slate-400 text-center py-6">Add medical schools to begin managing essays.</p>
          )}
        </div>
      </div>

      {/* Main Drafting Section */}
      <div className="lg:col-span-3 space-y-6">
        {selectedApp ? (
          <>
            {/* School Header */}
            <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs flex flex-wrap justify-between items-center gap-4">
              <div>
                <h2 className="text-base font-black text-slate-800">
                  <a
                    id={`essay-header-school-link-${selectedApp.id}`}
                    href={selectedApp.portalUrl || getOfflineSchoolAdmissions(selectedApp.schoolName).portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:text-teal-500 hover:underline transition-colors"
                  >
                    {selectedApp.schoolName}
                  </a> Secondaries
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">Track prompt specifications, word counts, and edit secondary drafts.</p>
              </div>
              <div className="flex items-center space-x-2">
                {selectedApp.secondaryDeadline && (
                  <span className="text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1.5 rounded-lg">
                    Secondary Deadline: {selectedApp.secondaryDeadline}
                  </span>
                )}
              </div>
            </div>

            {/* Quick Add Prompt Form */}
            <form onSubmit={handleAddPrompt} className="bg-slate-100/50 rounded-2xl border border-slate-200/50 p-4 space-y-3">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center space-x-1.5">
                <Plus size={14} className="text-teal-600" />
                <span>Add Secondary Essay Prompt</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                <div className="md:col-span-6">
                  <input
                    type="text"
                    value={newPromptText}
                    onChange={(e) => setNewPromptText(e.target.value)}
                    placeholder="Enter secondary prompt (e.g., 'Describe a time you showed leadership...')"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 bg-white placeholder-slate-400 focus:border-teal-500 focus:ring-1 focus:ring-teal-100 outline-hidden"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <input
                    type="number"
                    value={newMaxWords}
                    onChange={(e) => setNewMaxWords(e.target.value)}
                    placeholder="Limit (optional)"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 bg-white placeholder-slate-400 focus:border-teal-500 focus:ring-1 focus:ring-teal-100 outline-hidden"
                  />
                </div>
                <div className="md:col-span-2">
                  <select
                    value={newLimitType}
                    onChange={(e) => setNewLimitType(e.target.value as 'words' | 'characters')}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 bg-white focus:border-teal-500 focus:ring-1 focus:ring-teal-100 outline-hidden cursor-pointer font-semibold"
                  >
                    <option value="characters">Characters</option>
                    <option value="words">Words</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="w-full px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition shadow-xs"
                  >
                    Add
                  </button>
                </div>
              </div>
            </form>

            {/* Essay List */}
            <div className="space-y-4">
              {essays.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center text-slate-400">
                  <FileText size={32} className="mx-auto text-slate-200 mb-2 animate-bounce" />
                  <p className="text-xs">No essay prompts listed for this school yet.</p>
                  <p className="text-[10px] text-slate-400/80 mt-1">Use the quick-add form above to paste secondary prompts from SDN or the admissions email!</p>
                  
                  <div className="mt-5 flex flex-col justify-center items-center">
                    <button
                      type="button"
                      onClick={handleAutoLoadPrompts}
                      disabled={isAutoLoading}
                      className="flex items-center space-x-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-2xs"
                    >
                      {isAutoLoading ? (
                        <>
                          <Loader2 size={13} className="animate-spin" />
                          <span>Searching prompts...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles size={13} className="text-teal-400" />
                          <span>Auto-Load Secondary Prompts</span>
                        </>
                      )}
                    </button>
                    {autoLoadError && (
                      <div className="mt-3 flex items-start space-x-1.5 text-rose-600 text-[10px] text-center max-w-sm">
                        <AlertCircle size={12} className="mt-0.5 flex-shrink-0" />
                        <span>{autoLoadError}</span>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                essays.map((essay, index) => {
                  const limitType = essay.limitType || 'characters';
                  const limitValue = essay.maxWords;
                  const currentCount = limitType === 'words' ? countWords(essay.essayText) : countCharacters(essay.essayText);
                  const isExceeded = limitValue ? currentCount > limitValue : false;

                  return (
                    <div key={essay.id} className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs space-y-4 relative group">
                      
                      {/* Prompt header & Metadata */}
                      <div className="flex justify-between items-start flex-wrap gap-2 pb-3 border-b border-slate-100">
                        <div className="flex-1 pr-6">
                          <span className="text-[9px] font-extrabold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-md uppercase tracking-wider mb-1.5 inline-block">
                            Prompt #{index + 1}
                          </span>
                          <h4 className="text-xs font-bold text-slate-800 leading-relaxed">
                            {essay.prompt}
                          </h4>
                        </div>
                        <div className="flex items-center space-x-3">
                          {/* Essay Status */}
                          <select
                            value={essay.status}
                            onChange={(e) => handleUpdateEssayField(essay.id, 'status', e.target.value)}
                            className="text-xs font-bold rounded-lg border border-slate-200 px-2 py-1 cursor-pointer bg-white"
                          >
                            <option value="Not Started">Not Started</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Under Review">Under Review</option>
                            <option value="Completed">Completed</option>
                          </select>

                          {/* Delete */}
                          <button
                            onClick={() => handleDeletePrompt(essay.id)}
                            className="text-slate-400 hover:text-rose-600 transition p-1 rounded-md"
                            title="Delete prompt"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>

                      {/* Essay Drafting Textarea */}
                      <div className="space-y-1.5">
                        <textarea
                          rows={6}
                          value={essay.essayText}
                          onChange={(e) => handleUpdateEssayField(essay.id, 'essayText', e.target.value)}
                          placeholder="Draft your secondary essay response here..."
                          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-xs text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-hidden transition font-sans leading-relaxed"
                        />
                      </div>

                      {/* Footer: Count and Limit option */}
                      <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
                        <div className="flex flex-wrap items-center gap-4">
                          <span className={`font-semibold ${isExceeded ? 'text-rose-600 font-bold' : 'text-slate-500'}`}>
                            {currentCount} {limitValue ? `/ ${limitValue}` : ''} {limitType}
                            {limitValue && (
                              <span className="text-[10px] text-slate-400 font-normal ml-1.5">
                                ({Math.max(0, limitValue - currentCount)} left)
                              </span>
                            )}
                          </span>
                          
                          {/* Dynamic limit adjustments */}
                          <div className="flex items-center space-x-2 bg-slate-50 border border-slate-100 rounded-lg px-2 py-1">
                            <span className="text-[10px] text-slate-400 font-bold uppercase">Limit:</span>
                            <input
                              type="number"
                              value={essay.maxWords || ''}
                              onChange={(e) => handleUpdateEssayField(essay.id, 'maxWords', e.target.value ? Number(e.target.value) : undefined)}
                              placeholder="No limit"
                              className="w-16 text-[10px] font-bold text-slate-700 bg-white border border-slate-200 rounded-md px-1 py-0.5 text-center focus:ring-1 focus:ring-teal-100 outline-hidden"
                            />
                            <select
                              value={essay.limitType || 'characters'}
                              onChange={(e) => handleUpdateEssayField(essay.id, 'limitType', e.target.value)}
                              className="text-[10px] font-bold text-slate-600 bg-white border border-slate-200 rounded-md px-1.5 py-0.5 cursor-pointer outline-hidden"
                            >
                              <option value="characters">Characters</option>
                              <option value="words">Words</option>
                            </select>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          {essay.status === 'Completed' ? (
                            <span className="flex items-center space-x-1 text-emerald-600 font-bold text-[10px] uppercase tracking-wide">
                              <CheckCircle size={12} className="fill-current text-white" />
                              <span>Completed</span>
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-400 font-medium">Auto-saved to local state</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center text-slate-400">
            <BookOpen size={40} className="mx-auto text-slate-200 mb-3 animate-pulse" />
            <p className="text-xs">No applications registered. Add a medical school from the main tab to write custom essays.</p>
          </div>
        )}
      </div>

      {/* Delete Prompt Confirmation Modal */}
      {essayToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6">
              <h3 className="font-bold text-slate-800 text-base mb-2 flex items-center gap-2">
                <Trash2 className="text-rose-500" size={18} />
                <span>Delete Essay Prompt?</span>
              </h3>
              <p className="text-xs text-slate-600 mb-6 leading-relaxed">
                Are you sure you want to delete this secondary essay prompt? Any text you've written for this prompt will be permanently removed. This action cannot be undone.
              </p>
              
              {(() => {
                const targetEssay = essays.find(e => e.id === essayToDelete);
                if (!targetEssay) return null;
                return (
                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 mb-6">
                    <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1">Prompt Text</span>
                    <p className="text-[11px] text-slate-700 font-medium line-clamp-3 leading-relaxed border-l-2 border-slate-200 pl-2">
                      {targetEssay.prompt}
                    </p>
                  </div>
                );
              })()}

              <div className="flex justify-end space-x-3 text-xs">
                <button
                  type="button"
                  onClick={() => setEssayToDelete(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={confirmDeletePrompt}
                  className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-xl font-bold transition shadow-sm"
                >
                  Delete Prompt
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
