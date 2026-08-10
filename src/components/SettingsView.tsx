import React, { useState } from 'react';

export const SettingsView: React.FC = () => {
  const [leadTimeWeight, setLeadTimeWeight] = useState<number>(0.85);
  const [autoDiagnostic, setAutoDiagnostic] = useState<boolean>(true);
  const [alertThreshold, setAlertThreshold] = useState<number>(14);

  return (
    <div className="p-8 ai-gradient-bg min-h-[calc(100vh-4rem)] space-y-6">
      <div>
        <p className="text-xs font-mono-geist font-bold uppercase tracking-wider text-slate-500">
          Neural Core &amp; ERP Preferences
        </p>
        <h2 className="font-display text-3xl font-extrabold text-slate-900">
          System Settings
        </h2>
      </div>

      <div className="max-w-3xl glass-card rounded-2xl p-6 border border-slate-200/80 space-y-6 shadow-sm">
        <div className="space-y-4">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Neural Model Hyperparameters
          </h3>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono-geist">
              <span className="font-bold text-slate-900">Lead Time Multiplier Weight</span>
              <span className="text-indigo-600 font-extrabold">{leadTimeWeight}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="1.5"
              step="0.05"
              value={leadTimeWeight}
              onChange={(e) => setLeadTimeWeight(parseFloat(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
            <p className="text-[11px] text-slate-500 font-medium">
              Adjusts how heavily port delays and transit bottlenecks influence raw material stockout warnings.
            </p>
          </div>

          <div className="space-y-2 pt-2">
            <div className="flex justify-between text-xs font-mono-geist">
              <span className="font-bold text-slate-900">Stockout Warning Threshold</span>
              <span className="text-rose-600 font-extrabold">{alertThreshold} Days</span>
            </div>
            <input
              type="range"
              min="5"
              max="30"
              step="1"
              value={alertThreshold}
              onChange={(e) => setAlertThreshold(parseInt(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          <div className="flex justify-between items-center pt-2">
            <div>
              <p className="text-xs font-bold text-slate-900">Continuous AI Diagnostic</p>
              <p className="text-[11px] text-slate-500 font-medium">Run background diagnostics on loom efficiency every 6 hours</p>
            </div>
            <button
              onClick={() => setAutoDiagnostic(!autoDiagnostic)}
              className={`w-12 h-6 rounded-full transition-colors p-1 flex items-center cursor-pointer ${
                autoDiagnostic ? 'bg-indigo-600 justify-end' : 'bg-slate-300 justify-start'
              }`}
            >
              <span className="w-4 h-4 rounded-full bg-white shadow-xs" />
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200/80 space-y-3">
          <h3 className="font-display text-lg font-bold text-slate-900">
            API &amp; System Integration
          </h3>
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex justify-between items-center text-xs font-mono-geist">
            <div>
              <span className="font-bold text-slate-900">Gemini AI Studio Key:</span>
              <span className="text-indigo-600 font-bold ml-2">Connected &amp; Injected</span>
            </div>
            <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold rounded-md text-[10px]">
              Active
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
