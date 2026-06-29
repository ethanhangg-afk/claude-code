import React, { useState } from 'react';
import { X, Heart, Coffee } from 'lucide-react';

interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DonateModal({ isOpen, onClose }: DonateModalProps) {
  const [amount, setAmount] = useState<number>(1);
  const [isCustom, setIsCustom] = useState(false);

  if (!isOpen) return null;

  const handleDonate = () => {
    // Standard popular donation link using buymeacoffee or paypal
    // Since it's a client-side only redirect for a fixed/custom amount, we'll open a link
    // Note: window.open is mostly allowed if triggered by user click, but we can also use an anchor tag.
    const url = `https://www.buymeacoffee.com/medpath?amount=${amount}`;
    // Fallback if blocked: 
    window.open(url, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="bg-white rounded-2xl w-full max-w-sm shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center p-4 border-b border-slate-100 bg-slate-50">
          <h3 className="font-semibold text-slate-800 flex items-center space-x-2">
            <Heart size={16} className="text-rose-500" />
            <span>Support MedPath Tracker</span>
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition">
            <X size={18} />
          </button>
        </div>
        
        <div className="p-6">
          <p className="text-sm text-slate-600 mb-6 text-center">
            If this app is helping you track your medical school applications, consider chipping in to keep the servers running!
          </p>

          <div className="flex justify-center space-x-3 mb-6">
            {[1, 5, 10].map((val) => (
              <button
                key={val}
                onClick={() => {
                  setAmount(val);
                  setIsCustom(false);
                }}
                className={`w-16 py-2 rounded-xl font-semibold transition ${
                  amount === val && !isCustom
                    ? 'bg-rose-500 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                ${val}
              </button>
            ))}
            <button
              onClick={() => setIsCustom(true)}
              className={`px-4 py-2 rounded-xl font-semibold transition ${
                isCustom
                  ? 'bg-rose-500 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Other
            </button>
          </div>

          {isCustom && (
            <div className="mb-6">
              <label className="block text-xs font-medium text-slate-500 mb-1">Custom Amount ($)</label>
              <input
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-800 outline-hidden focus:border-rose-400 focus:ring-1 focus:ring-rose-400"
              />
            </div>
          )}

          <button
            onClick={handleDonate}
            className="w-full py-3 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition shadow-lg flex justify-center items-center space-x-2"
          >
            <Coffee size={18} />
            <span>Donate ${amount}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
