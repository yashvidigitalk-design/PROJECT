import React, { useState, useEffect } from 'react';

interface DiagnosticModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DiagnosticModal: React.FC<DiagnosticModalProps> = ({ isOpen, onClose }) => {
  const [progress, setProgress] = useState<number>(0);
  const [currentStep, setCurrentStep] = useState<string>('Initializing neural core parameters...');
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  useEffect(() => {
    if (!isOpen) {
      setProgress(0);
      setIsCompleted(false);
      setCurrentStep('Initializing neural core parameters...');
      return;
    }

    const steps = [
      { p: 15, text: 'Analyzing 100 global loom throughput metrics...' },
      { p: 35, text: 'Scanning Suez & Malacca transit choke points...' },
      { p: 60, text: 'Predicting raw fiber commodity price fluctuations...' },
      { p: 85, text: 'Evaluating Mumbai vs Vietnam production lead-times...' },
      { p: 100, text: 'Diagnostic complete! 0 critical anomalies found.' }
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i < steps.length) {
        setProgress(steps[i].p);
        setCurrentStep(steps[i].text);
        if (steps[i].p === 100) {
          setIsCompleted(true);
        }
        i++;
      } else {
        clearInterval(interval);
      }
    }, 700);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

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
                <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  bolt
                </span>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Neural Diagnostic Execution
                </h3>
                <p className="text-xs font-mono-geist text-slate-500 font-medium">
                  Loom &amp; Thread AI Engine v4.2
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>

          {/* Diagnostic Progress */}
          <div className="space-y-3 p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
            <div className="flex justify-between text-xs font-mono-geist font-bold">
              <span className="text-indigo-700">{currentStep}</span>
              <span className="text-slate-900">{progress}%</span>
            </div>
            <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-indigo-600 h-full transition-all duration-500 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Results summary when completed */}
          {isCompleted && (
            <div className="space-y-3 p-4 bg-indigo-50/70 border border-indigo-200 rounded-2xl animate-fade-in">
              <h4 className="font-display font-bold text-sm text-indigo-800 flex items-center space-x-2">
                <span className="material-symbols-outlined text-base">check_circle</span>
                <span>Diagnostic Report Findings</span>
              </h4>
              <ul className="text-xs text-slate-700 space-y-2 font-mono-geist">
                <li>• Overall Supply Chain Health: <strong className="text-emerald-700">96.4% Optimal</strong></li>
                <li>• Vietnam lead times elevated +1.2 days; Mumbai capacity available (+15%).</li>
                <li>• Egyptian Cotton price surge predicted within 45 days. Bulk procurement advised.</li>
                <li>• Zero machine fault anomalies detected across 100 active looms.</li>
              </ul>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-slate-100 text-slate-700 rounded-xl text-xs font-mono-geist uppercase font-bold hover:bg-slate-200 transition-colors cursor-pointer"
          >
            {isCompleted ? 'Close Diagnostic Drawer' : 'Cancel Diagnostic'}
          </button>
        </div>
      </div>
    </div>
  );
};
