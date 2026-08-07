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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-xl bg-white dark:bg-[#1a1e28] rounded-2xl p-6 border border-[#c6c5d4]/40 dark:border-slate-700 shadow-2xl space-y-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-[#68fadd]/30 text-[#005145] dark:text-[#68fadd] rounded-xl">
              <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                bolt
              </span>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#000666] dark:text-white">
                Neural Diagnostic Execution
              </h3>
              <p className="text-xs font-mono-geist text-[#454652] dark:text-slate-400">
                Loom &amp; Thread AI Engine v4.2
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#767683] hover:text-[#000666] dark:hover:text-white rounded-lg"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Diagnostic Progress */}
        <div className="space-y-3 p-4 bg-[#f2f4f7] dark:bg-[#121417] rounded-xl border border-[#c6c5d4]/30 dark:border-slate-800">
          <div className="flex justify-between text-xs font-mono-geist font-bold">
            <span className="text-[#000666] dark:text-[#68fadd]">{currentStep}</span>
            <span className="text-[#191c1e] dark:text-white">{progress}%</span>
          </div>
          <div className="w-full bg-[#e0e3e6] dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-[#000666] dark:bg-[#68fadd] h-full transition-all duration-500 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Results summary when completed */}
        {isCompleted && (
          <div className="space-y-3 p-4 bg-[#68fadd]/10 border border-[#68fadd]/40 rounded-xl">
            <h4 className="font-display font-bold text-sm text-[#005145] dark:text-[#68fadd] flex items-center space-x-2">
              <span className="material-symbols-outlined text-base">check_circle</span>
              <span>Diagnostic Report Findings</span>
            </h4>
            <ul className="text-xs text-[#191c1e] dark:text-slate-200 space-y-1.5 font-body">
              <li>• Overall Supply Chain Health: <strong>96.4% Optimal</strong></li>
              <li>• Vietnam lead times elevated +1.2 days; Mumbai capacity available (+15%).</li>
              <li>• Egyptian Cotton price surge predicted within 45 days. Bulk procurement advised.</li>
              <li>• Zero machine fault anomalies detected across 100 active looms.</li>
            </ul>
          </div>
        )}

        <div className="flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-[#f2f4f7] dark:bg-[#252b3b] text-[#191c1e] dark:text-white rounded-xl text-xs font-mono-geist uppercase font-bold hover:bg-[#e0e3e6] dark:hover:bg-[#2e354a] transition-colors"
          >
            {isCompleted ? 'Close Diagnostic' : 'Cancel'}
          </button>
        </div>
      </div>
    </div>
  );
};
