import React from 'react';

export const ReportsView: React.FC = () => {
  return (
    <div className="p-8 ai-gradient-bg min-h-[calc(100vh-4rem)] space-y-6">
      <div>
        <p className="text-xs font-mono-geist font-bold uppercase tracking-wider text-slate-500">
          ESG Analytics &amp; Neural Reports
        </p>
        <h2 className="font-display text-3xl font-extrabold text-slate-900">
          Reports &amp; Sustainability Audits
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-6 border border-slate-200/80 space-y-3 shadow-sm">
          <h3 className="font-display text-lg font-bold text-slate-900 flex items-center space-x-2">
            <span className="material-symbols-outlined text-xl text-emerald-600">eco</span>
            <span>Carbon Intensity Per Meter</span>
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed font-mono-geist">
            Current average carbon footprint across all active looms is <strong className="text-emerald-700 font-extrabold">1.8 kg CO2e / meter</strong>, representing a 22% reduction year-over-year.
          </p>
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 font-mono-geist text-xs">
            <span className="text-slate-900 font-bold block">Water Reclamation Rate: 88.4%</span>
            <span className="text-slate-500 font-medium block mt-0.5">Bình Dương &amp; Mumbai Zero Liquid Discharge Active</span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 border border-slate-200/80 space-y-3 shadow-sm">
          <h3 className="font-display text-lg font-bold text-slate-900 flex items-center space-x-2">
            <span className="material-symbols-outlined text-xl text-indigo-600">analytics</span>
            <span>Logistics Route Efficiency</span>
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed font-mono-geist">
            Neural Core predictive routing has saved <strong className="text-indigo-600 font-extrabold">$148,500</strong> in expedited freight charges over Q2.
          </p>
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 font-mono-geist text-xs">
            <span className="text-slate-900 font-bold block">On-Time Air Freight: 99.1%</span>
            <span className="text-slate-500 font-medium block mt-0.5">Maritime Transit Average: 14.2 Days</span>
          </div>
        </div>
      </div>
    </div>
  );
};
