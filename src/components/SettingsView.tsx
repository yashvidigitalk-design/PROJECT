import React, { useState } from 'react';

export const SettingsView: React.FC = () => {
  const [leadTimeWeight, setLeadTimeWeight] = useState<number>(0.85);
  const [autoDiagnostic, setAutoDiagnostic] = useState<boolean>(true);
  const [alertThreshold, setAlertThreshold] = useState<number>(14);

  return (
    <div className="p-8 ai-gradient-bg min-h-[calc(100vh-4rem)] space-y-6">
      <div>
        <p className="text-xs font-mono-geist uppercase tracking-wider text-slate-400">
          Neural Core &amp; ERP Preferences
        </p>
        <h2 className="font-display text-3xl font-bold text-white">
          System Settings
        </h2>
      </div>

      <div className="max-w-3xl glass-card rounded-2xl p-6 border border-slate-800 space-y-6">
        <div className="space-y-4">
          <h3 className="font-display text-lg font-bold text-white">
            Neural Model Hyperparameters
          </h3>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono-geist">
              <span className="font-bold text-white">Lead Time Multiplier Weight</span>
              <span className="text-[#68fadd] font-bold">{leadTimeWeight}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="1.5"
              step="0.05"
              value={leadTimeWeight}
              onChange={(e) => setLeadTimeWeight(parseFloat(e.target.value))}
              className="w-full accent-[#68fadd] cursor-pointer"
            />
            <p className="text-[11px] text-slate-400">
              Adjusts how heavily port delays and transit bottlenecks influence raw material stockout warnings.
            </p>
          </div>

          <div className="space-y-2 pt-2">
            <div className="flex justify-between text-xs font-mono-geist">
              <span className="font-bold text-white">Stockout Warning Threshold</span>
              <span className="text-[#ff8e8e] font-bold">{alertThreshold} Days</span>
            </div>
            <input
              type="range"
              min="5"
              max="30"
              step="1"
              value={alertThreshold}
              onChange={(e) => setAlertThreshold(parseInt(e.target.value))}
              className="w-full accent-[#68fadd] cursor-pointer"
            />
          </div>

          <div className="flex justify-between items-center pt-2">
            <div>
              <p className="text-xs font-bold text-white">Continuous AI Diagnostic</p>
              <p className="text-[11px] text-slate-400">Run background diagnostics on loom efficiency every 6 hours</p>
            </div>
            <button
              onClick={() => setAutoDiagnostic(!autoDiagnostic)}
              className={`w-12 h-6 rounded-full transition-colors p-1 flex items-center cursor-pointer ${
                autoDiagnostic ? 'bg-[#68fadd] justify-end' : 'bg-slate-700 justify-start'
              }`}
            >
              <span className={`w-4 h-4 rounded-full ${autoDiagnostic ? 'bg-[#00201a]' : 'bg-white'}`} />
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 space-y-3">
          <h3 className="font-display text-lg font-bold text-white">
            API &amp; System Integration
          </h3>
          <div className="p-3.5 bg-[#1f2430] rounded-xl border border-slate-800 flex justify-between items-center text-xs font-mono-geist">
            <div>
              <span className="font-bold text-white">Gemini AI Studio Key:</span>
              <span className="text-[#68fadd] ml-2">Connected &amp; Injected</span>
            </div>
            <span className="px-2 py-0.5 bg-[#68fadd]/20 text-[#68fadd] font-bold rounded text-[10px]">
              Active
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
