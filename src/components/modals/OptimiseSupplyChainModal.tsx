import React, { useState } from 'react';

interface OptimiseSupplyChainModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyOptimization: () => void;
}

export const OptimiseSupplyChainModal: React.FC<OptimiseSupplyChainModalProps> = ({
  isOpen,
  onClose,
  onApplyOptimization
}) => {
  const [shiftPercentage, setShiftPercentage] = useState<number>(15);
  const [procurementLock, setProcurementLock] = useState<boolean>(true);
  const [applied, setApplied] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleApply = () => {
    setApplied(true);
    setTimeout(() => {
      onApplyOptimization();
      setApplied(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-xl bg-white dark:bg-[#1a1e28] rounded-2xl p-6 border border-[#c6c5d4]/40 dark:border-slate-700 shadow-2xl space-y-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-[#e0e0ff] dark:bg-[#1a237e] text-[#000666] dark:text-[#68fadd] rounded-xl">
              <span className="material-symbols-outlined text-xl">tune</span>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#000666] dark:text-white">
                Supply Chain Neural Optimization
              </h3>
              <p className="text-xs font-mono-geist text-[#454652] dark:text-slate-400">
                Loom &amp; Thread Smart Routing
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-[#767683] hover:text-[#000666] dark:hover:text-white">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Shift Slider */}
        <div className="space-y-4 p-4 bg-[#f2f4f7] dark:bg-[#121417] rounded-xl border border-[#c6c5d4]/30 dark:border-slate-800">
          <div className="flex justify-between items-center text-xs font-mono-geist">
            <span className="font-bold text-[#191c1e] dark:text-white">Shift Silk Production (Vietnam → Mumbai)</span>
            <span className="font-bold text-[#006b5c] dark:text-[#68fadd]">{shiftPercentage}% Shift</span>
          </div>
          <input
            type="range"
            min="0"
            max="30"
            step="5"
            value={shiftPercentage}
            onChange={(e) => setShiftPercentage(parseInt(e.target.value))}
            className="w-full accent-[#000666] dark:accent-[#68fadd] cursor-pointer"
          />
          <div className="flex justify-between text-[11px] font-mono-geist text-[#454652] dark:text-slate-400">
            <span>Projected Cost Reduction: <strong>{(shiftPercentage * 0.56).toFixed(1)}%</strong></span>
            <span>Delivery Delay: <strong>0 Hours</strong></span>
          </div>
        </div>

        {/* Egyptian Cotton Procurement */}
        <div className="flex items-center justify-between p-4 bg-[#f2f4f7] dark:bg-[#121417] rounded-xl border border-[#c6c5d4]/30 dark:border-slate-800">
          <div>
            <h4 className="text-xs font-bold text-[#191c1e] dark:text-white">Egyptian Cotton Bulk Reserve</h4>
            <p className="text-[11px] text-[#454652] dark:text-slate-400">Lock in 2,500 kg @ $48.50/kg before October price surge</p>
          </div>
          <button
            onClick={() => setProcurementLock(!procurementLock)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono-geist font-bold transition-colors ${
              procurementLock
                ? 'bg-[#006b5c] text-white dark:bg-[#68fadd] dark:text-[#00201a]'
                : 'bg-slate-300 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {procurementLock ? 'Locked' : 'Unlocked'}
          </button>
        </div>

        {applied && (
          <div className="p-3 bg-[#68fadd]/20 border border-[#68fadd]/50 text-[#005145] dark:text-[#68fadd] rounded-xl text-xs font-mono-geist font-bold flex items-center space-x-2">
            <span className="material-symbols-outlined text-base">check_circle</span>
            <span>Applying optimizations to global loom sequences...</span>
          </div>
        )}

        <div className="flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-[#f2f4f7] dark:bg-[#252b3b] text-[#191c1e] dark:text-white rounded-xl text-xs font-mono-geist uppercase font-bold hover:bg-[#e0e3e6] dark:hover:bg-[#2e354a] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleApply}
            disabled={applied}
            className="px-5 py-2.5 bg-[#000666] dark:bg-[#1a237e] text-white rounded-xl text-xs font-mono-geist uppercase font-bold hover:bg-[#1a237e] dark:hover:bg-[#283593] transition-colors flex items-center space-x-1"
          >
            <span>Execute Optimization</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};
