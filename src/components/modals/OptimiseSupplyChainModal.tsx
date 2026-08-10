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
    <div className="fixed inset-0 z-50 flex justify-end animate-fade-in">
      {/* Backdrop overlay */}
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs cursor-pointer" onClick={onClose} />

      {/* Slide-over Drawer Panel */}
      <div className="bg-white border-l border-slate-200 w-full max-w-md h-screen fixed top-0 right-0 shadow-2xl flex flex-col justify-between p-6 z-10 animate-drawer-slide-in overflow-y-auto">
        <div className="space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-slate-200/80">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100">
                <span className="material-symbols-outlined text-xl">tune</span>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Supply Chain Neural Optimization
                </h3>
                <p className="text-xs font-mono-geist text-slate-500 font-medium">
                  Loom &amp; Thread Smart Routing
                </p>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>

          {/* Shift Slider */}
          <div className="space-y-4 p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
            <div className="flex justify-between items-center text-xs font-mono-geist">
              <span className="font-bold text-slate-900">Shift Silk Production (Vietnam → Mumbai)</span>
              <span className="font-extrabold text-indigo-600">{shiftPercentage}% Shift</span>
            </div>
            <input
              type="range"
              min="0"
              max="30"
              step="5"
              value={shiftPercentage}
              onChange={(e) => setShiftPercentage(parseInt(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono-geist text-slate-500 font-medium">
              <span>Projected Cost Reduction: <strong className="text-indigo-600 font-bold">{(shiftPercentage * 0.56).toFixed(1)}%</strong></span>
              <span>Delivery Delay: <strong className="text-slate-900 font-bold">0 Hours</strong></span>
            </div>
          </div>

          {/* Egyptian Cotton Procurement */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
            <div>
              <h4 className="text-xs font-bold text-slate-900">Egyptian Cotton Bulk Reserve</h4>
              <p className="text-[11px] text-slate-500 font-medium mt-0.5">Lock in 2,500 kg @ $48.50/kg before October surge</p>
            </div>
            <button
              onClick={() => setProcurementLock(!procurementLock)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono-geist font-bold transition-colors cursor-pointer ${
                procurementLock
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-slate-200 text-slate-700'
              }`}
            >
              {procurementLock ? 'Locked' : 'Unlocked'}
            </button>
          </div>

          {applied && (
            <div className="p-3.5 bg-indigo-50 border border-indigo-200 text-indigo-800 rounded-2xl text-xs font-mono-geist font-bold flex items-center space-x-2 animate-fade-in">
              <span className="material-symbols-outlined text-base text-indigo-600">check_circle</span>
              <span>Applying optimizations to global loom sequences...</span>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-slate-200 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-xs font-mono-geist uppercase font-bold hover:bg-slate-200 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleApply}
            disabled={applied}
            className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-mono-geist uppercase font-bold transition-colors flex items-center justify-center space-x-1 shadow-md shadow-indigo-500/20 cursor-pointer"
          >
            <span>Execute Optimization</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};
