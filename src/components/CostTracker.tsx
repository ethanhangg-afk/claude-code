import React, { useState, useEffect } from 'react';
import { MedSchoolApplication } from '../types';
import { DollarSign, Wallet, Calendar, FilePlus, Receipt, TrendingUp, Sparkles, Check } from 'lucide-react';
import { getOfflineSchoolAdmissions } from '../data/schoolAdmissionsDatabase';

interface CostTrackerProps {
  applications: MedSchoolApplication[];
  onUpdateExpenses: (id: string, expenses: { primaryFee?: number; secondaryFee?: number; travelExpenses?: number; otherExpenses?: number }) => void;
}

export default function CostTracker({ applications, onUpdateExpenses }: CostTrackerProps) {
  const [budgetLimit, setBudgetLimit] = useState<number>(() => {
    const saved = localStorage.getItem('medpath_budget_limit');
    return saved ? Number(saved) : 3500;
  });
  
  const [editingSchoolId, setEditingSchoolId] = useState<string | null>(null);
  const [formSecondaryFee, setFormSecondaryFee] = useState<string>('');
  const [formTravel, setFormTravel] = useState<string>('');
  const [formOther, setFormOther] = useState<string>('');

  // Central Application Service Fee settings
  const [hasAMCASFap, setHasAMCASFap] = useState<boolean>(() => {
    return localStorage.getItem('medpath_has_amcas_fap') === 'true';
  });
  const [hasAACOMASFeeWaiver, setHasAACOMASFeeWaiver] = useState<boolean>(() => {
    return localStorage.getItem('medpath_has_aacomas_waiver') === 'true';
  });
  const [overrideAMCAS, setOverrideAMCAS] = useState<string>(() => {
    return localStorage.getItem('medpath_override_amcas') || '';
  });
  const [overrideAACOMAS, setOverrideAACOMAS] = useState<string>(() => {
    return localStorage.getItem('medpath_override_aacomas') || '';
  });
  const [overrideTMDSAS, setOverrideTMDSAS] = useState<string>(() => {
    return localStorage.getItem('medpath_override_tmdsas') || '';
  });

  useEffect(() => {
    localStorage.setItem('medpath_budget_limit', budgetLimit.toString());
  }, [budgetLimit]);

  useEffect(() => {
    localStorage.setItem('medpath_has_amcas_fap', hasAMCASFap.toString());
    localStorage.setItem('medpath_has_aacomas_waiver', hasAACOMASFeeWaiver.toString());
    localStorage.setItem('medpath_override_amcas', overrideAMCAS);
    localStorage.setItem('medpath_override_aacomas', overrideAACOMAS);
    localStorage.setItem('medpath_override_tmdsas', overrideTMDSAS);
  }, [hasAMCASFap, hasAACOMASFeeWaiver, overrideAMCAS, overrideAACOMAS, overrideTMDSAS]);

  // Count schools per application service
  const amcasCount = applications.filter(app => app.applicationType === 'AMCAS').length;
  const aacomasCount = applications.filter(app => app.applicationType === 'AACOMAS').length;
  const tmdsasCount = applications.filter(app => app.applicationType === 'TMDSAS').length;

  // AMCAS automatic fee calculation
  let autoAMCASFee = 0;
  if (amcasCount > 0) {
    if (hasAMCASFap) {
      autoAMCASFee = Math.max(0, amcasCount - 20) * 46;
    } else {
      autoAMCASFee = 175 + (amcasCount - 1) * 46;
    }
  }
  const finalAMCASFee = overrideAMCAS !== '' ? Number(overrideAMCAS) : autoAMCASFee;

  // AACOMAS automatic fee calculation
  let autoAACOMASFee = 0;
  if (aacomasCount > 0) {
    if (hasAACOMASFeeWaiver) {
      autoAACOMASFee = (aacomasCount - 1) * 46;
    } else {
      autoAACOMASFee = 180 + (aacomasCount - 1) * 46;
    }
  }
  const finalAACOMASFee = overrideAACOMAS !== '' ? Number(overrideAACOMAS) : autoAACOMASFee;

  // TMDSAS automatic fee calculation
  let autoTMDSASFee = 0;
  if (tmdsasCount > 0) {
    autoTMDSASFee = 200;
  }
  const finalTMDSASFee = overrideTMDSAS !== '' ? Number(overrideTMDSAS) : autoTMDSASFee;

  const totalPrimary = finalAMCASFee + finalAACOMASFee + finalTMDSASFee;

  // Calculate totals
  let totalSecondary = 0;
  let totalTravel = 0;
  let totalOther = 0;

  applications.forEach(app => {
    totalSecondary += app.secondaryFee || 0;
    totalTravel += app.travelExpenses || 0;
    totalOther += app.otherExpenses || 0;
  });

  const grandTotal = totalPrimary + totalSecondary + totalTravel + totalOther;
  const budgetPercentage = budgetLimit > 0 ? (grandTotal / budgetLimit) * 100 : 0;

  // Set colors based on percentage
  const getProgressColor = () => {
    if (budgetPercentage >= 100) return 'bg-rose-500';
    if (budgetPercentage >= 80) return 'bg-amber-500';
    return 'bg-teal-500';
  };

  const getProgressBg = () => {
    if (budgetPercentage >= 100) return 'bg-rose-100/55';
    if (budgetPercentage >= 80) return 'bg-amber-100/55';
    return 'bg-teal-100/55';
  };

  const startEditing = (app: MedSchoolApplication) => {
    setEditingSchoolId(app.id);
    setFormSecondaryFee(app.secondaryFee?.toString() || '');
    setFormTravel(app.travelExpenses?.toString() || '');
    setFormOther(app.otherExpenses?.toString() || '');
  };

  const saveInlineExpenses = (id: string) => {
    onUpdateExpenses(id, {
      secondaryFee: formSecondaryFee ? Number(formSecondaryFee) : undefined,
      travelExpenses: formTravel ? Number(formTravel) : undefined,
      otherExpenses: formOther ? Number(formOther) : undefined,
    });
    setEditingSchoolId(null);
  };

  // Prepare list of schools sorted by total spent
  const schoolsByExpense = [...applications].map(app => {
    const total = (app.secondaryFee || 0) + (app.travelExpenses || 0) + (app.otherExpenses || 0);
    return { ...app, totalSpent: total };
  }).sort((a, b) => b.totalSpent - a.totalSpent);

  const maxSpentByAnySchool = Math.max(...schoolsByExpense.map(s => s.totalSpent), 1);

  return (
    <div className="space-y-6">
      {/* KPIs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total KPI */}
        <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-xs flex items-center justify-between col-span-1 md:col-span-2">
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Financial Spend</span>
            <h3 className="text-3xl font-black">${grandTotal.toLocaleString()}</h3>
            <p className="text-xs text-slate-400 font-medium">Cycle Expense Summary</p>
          </div>
          <div className="bg-slate-800 p-3.5 rounded-xl text-emerald-400 shadow-inner">
            <TrendingUp size={24} />
          </div>
        </div>

        {/* Primary Fees KPI */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Primary Fees</span>
            <h4 className="text-xl font-bold text-slate-800">${totalPrimary.toLocaleString()}</h4>
            <p className="text-[10px] text-slate-400 font-medium">AMCAS / AACOMAS / Texas</p>
          </div>
          <div className="bg-blue-50 p-2.5 rounded-lg text-blue-600">
            <Wallet size={16} />
          </div>
        </div>

        {/* Secondary Fees KPI */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Secondary Fees</span>
            <h4 className="text-xl font-bold text-slate-800">${totalSecondary.toLocaleString()}</h4>
            <p className="text-[10px] text-slate-400 font-medium">School specific portals</p>
          </div>
          <div className="bg-amber-50 p-2.5 rounded-lg text-amber-600">
            <Receipt size={16} />
          </div>
        </div>

        {/* Travel Expenses KPI */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Travel & Lodging</span>
            <h4 className="text-xl font-bold text-slate-800">${totalTravel.toLocaleString()}</h4>
            <p className="text-[10px] text-slate-400 font-medium">Interview accommodation</p>
          </div>
          <div className="bg-indigo-50 p-2.5 rounded-lg text-indigo-600">
            <Calendar size={16} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Budget Progress & Chart */}
        <div className="lg:col-span-1 space-y-6">
          {/* Budget Setter Card */}
          <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-800 text-sm flex items-center space-x-1.5">
                <DollarSign size={16} className="text-teal-600" />
                <span>Application Budget Goal</span>
              </h3>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 font-semibold">Budget Limit</span>
                <div className="flex items-center space-x-1.5 max-w-[120px]">
                  <span className="text-slate-400 text-xs font-bold">$</span>
                  <input
                    type="number"
                    value={budgetLimit}
                    onChange={(e) => setBudgetLimit(Number(e.target.value))}
                    className="w-full text-right rounded-lg border border-slate-200 px-2 py-1 text-xs font-bold text-slate-700 focus:border-teal-500 focus:ring-1 focus:ring-teal-100 outline-hidden"
                  />
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between items-end text-xs font-semibold">
                  <span className="text-slate-400 uppercase tracking-wide text-[9px] font-bold">Spent Progress</span>
                  <span className={budgetPercentage >= 100 ? 'text-rose-600 font-bold' : 'text-slate-700'}>
                    {budgetPercentage.toFixed(0)}%
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden shadow-inner">
                  <div
                    className={`h-full transition-all duration-500 rounded-full ${getProgressColor()}`}
                    style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                  <span>$0</span>
                  <span>Cap: ${budgetLimit.toLocaleString()}</span>
                </div>
              </div>

              {budgetPercentage >= 100 && (
                <div className="p-3 bg-rose-50 border border-rose-100 text-rose-800 text-[11px] rounded-xl font-medium">
                  ⚠️ Alert: You have exceeded your initial target budget by ${(grandTotal - budgetLimit).toLocaleString()}.
                </div>
              )}
            </div>
          </div>

          {/* Central Primary Application Service Fees Card */}
          <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-bold text-slate-800 text-sm flex items-center space-x-1.5">
                <Wallet size={16} className="text-blue-600" />
                <span>Application Service Fees</span>
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-600">
                Total: ${totalPrimary.toLocaleString()}
              </span>
            </div>

            <div className="space-y-4.5">
              {/* AMCAS Card */}
              <div className="space-y-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">AMCAS (MD)</span>
                  <span className="text-xs font-extrabold text-slate-900">${finalAMCASFee}</span>
                </div>
                <p className="text-[9px] text-slate-400 leading-normal">
                  Standard: $175 (1st school) + $46/additional. Applied: <strong className="text-slate-600">{amcasCount} schools</strong>.
                </p>
                <div className="flex items-center justify-between pt-1 gap-2 border-t border-slate-200/55">
                  <label className="flex items-center space-x-1.5 text-[9px] font-bold text-slate-500 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasAMCASFap}
                      onChange={(e) => setHasAMCASFap(e.target.checked)}
                      className="rounded border-slate-300 text-teal-600 focus:ring-teal-500 w-3 h-3 cursor-pointer"
                    />
                    <span>AAMC Fee Assistance (FAP)</span>
                  </label>
                  <div className="flex items-center space-x-1 max-w-[70px]">
                    <span className="text-[9px] text-slate-400 font-bold">$</span>
                    <input
                      type="number"
                      placeholder="Override"
                      value={overrideAMCAS}
                      onChange={(e) => setOverrideAMCAS(e.target.value)}
                      className="w-full text-right rounded-md border border-slate-200 px-1 py-0.5 text-[10px] focus:border-teal-500 outline-hidden font-semibold"
                    />
                  </div>
                </div>
              </div>

              {/* AACOMAS Card */}
              <div className="space-y-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">AACOMAS (DO)</span>
                  <span className="text-xs font-extrabold text-slate-900">${finalAACOMASFee}</span>
                </div>
                <p className="text-[9px] text-slate-400 leading-normal">
                  Standard: $180 (1st school) + $46/additional. Applied: <strong className="text-slate-600">{aacomasCount} schools</strong>.
                </p>
                <div className="flex items-center justify-between pt-1 gap-2 border-t border-slate-200/55">
                  <label className="flex items-center space-x-1.5 text-[9px] font-bold text-slate-500 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasAACOMASFeeWaiver}
                      onChange={(e) => setHasAACOMASFeeWaiver(e.target.checked)}
                      className="rounded border-slate-300 text-teal-600 focus:ring-teal-500 w-3 h-3 cursor-pointer"
                    />
                    <span>AACOMAS Fee Waiver</span>
                  </label>
                  <div className="flex items-center space-x-1 max-w-[70px]">
                    <span className="text-[9px] text-slate-400 font-bold">$</span>
                    <input
                      type="number"
                      placeholder="Override"
                      value={overrideAACOMAS}
                      onChange={(e) => setOverrideAACOMAS(e.target.value)}
                      className="w-full text-right rounded-md border border-slate-200 px-1 py-0.5 text-[10px] focus:border-teal-500 outline-hidden font-semibold"
                    />
                  </div>
                </div>
              </div>

              {/* TMDSAS Card */}
              <div className="space-y-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">TMDSAS (Texas)</span>
                  <span className="text-xs font-extrabold text-slate-900">${finalTMDSASFee}</span>
                </div>
                <p className="text-[9px] text-slate-400 leading-normal">
                  Standard: $200 Flat (all Texas schools). Applied: <strong className="text-slate-600">{tmdsasCount} schools</strong>.
                </p>
                <div className="flex items-center justify-end pt-1 gap-2 border-t border-slate-200/55">
                  <div className="flex items-center space-x-1 max-w-[70px]">
                    <span className="text-[9px] text-slate-400 font-bold">$</span>
                    <input
                      type="number"
                      placeholder="Override"
                      value={overrideTMDSAS}
                      onChange={(e) => setOverrideTMDSAS(e.target.value)}
                      className="w-full text-right rounded-md border border-slate-200 px-1 py-0.5 text-[10px] focus:border-teal-500 outline-hidden font-semibold"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SVG Spending Distribution chart */}
          <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-800 text-sm">Top Schools by Cost</h3>
            <div className="space-y-3">
              {schoolsByExpense.slice(0, 5).map((school, index) => {
                const pct = (school.totalSpent / maxSpentByAnySchool) * 100;
                return (
                  <div key={school.id} className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-700 truncate max-w-[150px]">
                        <a
                          id={`cost-bar-school-link-${school.id}`}
                          href={school.portalUrl || getOfflineSchoolAdmissions(school.schoolName).portalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-teal-600 hover:text-teal-500 hover:underline transition-colors"
                        >
                          {school.schoolName}
                        </a>
                      </span>
                      <span className="text-slate-500 font-semibold">${school.totalSpent.toLocaleString()}</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-50 overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
              {applications.length === 0 && (
                <p className="text-xs text-slate-400 text-center py-6">Add medical schools to visualize budget breakdowns.</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Ledger / Itemized Cost Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-55">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Application Expense Breakdown Ledger</h3>
              <p className="text-xs text-slate-400">Edit expenses inline for primary/secondary submissions and interview travel.</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50 text-slate-400 uppercase tracking-wider font-semibold text-[10px]">
                  <th className="px-5 py-3">Medical School</th>
                  <th className="px-4 py-3 text-right">Secondary Fee</th>
                  <th className="px-4 py-3 text-right">Travel / Hotel</th>
                  <th className="px-4 py-3 text-right">Other Costs</th>
                  <th className="px-4 py-3 text-right">Total Cost</th>
                  <th className="px-5 py-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {applications.map((app) => {
                  const isEditing = editingSchoolId === app.id;
                  const totalCost = (app.secondaryFee || 0) + (app.travelExpenses || 0) + (app.otherExpenses || 0);

                  return (
                    <tr key={app.id} className="hover:bg-slate-50/50 transition">
                      <td className="px-5 py-3 font-bold text-slate-800">
                        <a
                          id={`ledger-school-portal-link-${app.id}`}
                          href={app.portalUrl || getOfflineSchoolAdmissions(app.schoolName).portalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-teal-600 hover:text-teal-500 hover:underline transition-colors"
                        >
                          {app.schoolName}
                        </a>
                      </td>
                      
                      {/* Secondary Fee */}
                      <td className="px-4 py-3 text-right">
                        {isEditing ? (
                          <input
                            type="number"
                            value={formSecondaryFee}
                            onChange={(e) => setFormSecondaryFee(e.target.value)}
                            className="w-16 text-right rounded-md border border-slate-200 px-1.5 py-0.5 text-xs focus:border-teal-500 outline-hidden font-semibold"
                          />
                        ) : (
                          <span className="text-slate-600 font-medium">${(app.secondaryFee || 0).toLocaleString()}</span>
                        )}
                      </td>

                      {/* Travel Expenses */}
                      <td className="px-4 py-3 text-right">
                        {isEditing ? (
                          <input
                            type="number"
                            value={formTravel}
                            onChange={(e) => setFormTravel(e.target.value)}
                            className="w-16 text-right rounded-md border border-slate-200 px-1.5 py-0.5 text-xs focus:border-teal-500 outline-hidden font-semibold"
                          />
                        ) : (
                          <span className="text-slate-600 font-medium">${(app.travelExpenses || 0).toLocaleString()}</span>
                        )}
                      </td>

                      {/* Other Expenses */}
                      <td className="px-4 py-3 text-right">
                        {isEditing ? (
                          <input
                            type="number"
                            value={formOther}
                            onChange={(e) => setFormOther(e.target.value)}
                            className="w-16 text-right rounded-md border border-slate-200 px-1.5 py-0.5 text-xs focus:border-teal-500 outline-hidden font-semibold"
                          />
                        ) : (
                          <span className="text-slate-600 font-medium">${(app.otherExpenses || 0).toLocaleString()}</span>
                        )}
                      </td>

                      {/* Total Cost */}
                      <td className="px-4 py-3 text-right font-bold text-indigo-600">
                        ${totalCost.toLocaleString()}
                      </td>

                      {/* Action */}
                      <td className="px-5 py-3 text-center">
                        {isEditing ? (
                          <button
                            onClick={() => saveInlineExpenses(app.id)}
                            className="text-emerald-600 hover:text-emerald-700 p-1 bg-emerald-50 hover:bg-emerald-100 rounded-md transition"
                            title="Save"
                          >
                            <Check size={14} />
                          </button>
                        ) : (
                          <button
                            onClick={() => startEditing(app)}
                            className="text-slate-400 hover:text-indigo-600 transition text-xs font-semibold underline"
                          >
                            Edit
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {applications.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-10 text-center text-slate-400">
                      No schools found. Add medical schools to log fees and expense details.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
