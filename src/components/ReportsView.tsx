import React from 'react';

export const ReportsView: React.FC = () => {
  return (
    <div className="p-8 ai-gradient-bg min-h-[calc(100vh-4rem)] space-y-6">
      <div>
        <p className="text-xs font-mono-geist uppercase tracking-wider text-slate-400">
          ESG Analytics &amp; Neural Reports
        </p>
        <h2 className="font-display text-3xl font-bold text-white">
          Reports &amp; Sustainability Audits
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-3">
          <h3 className="font-display text-lg font-bold text-white flex items-center space-x-2">
            <span className="material-symbols-outlined text-xl text-[#68fadd]">eco</span>
            <span>Carbon Intensity Per Meter</span>
          </h3>
          <p className="text-xs text-slate-300">
            Current average carbon footprint across all active looms is <strong className="text-[#68fadd]">1.8 kg CO2e / meter</strong>, representing a 22% reduction year-over-year.
          </p>
          <div className="p-3 bg-[#1f2430] rounded-xl border border-slate-800 font-mono-geist text-xs">
            <span className="text-slate-200 font-bold block">Water Reclamation Rate: 88.4%</span>
            <span className="text-slate-400 block mt-0.5">Bình Dương &amp; Mumbai Zero Liquid Discharge Active</span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-3">
          <h3 className="font-display text-lg font-bold text-white flex items-center space-x-2">
            <span className="material-symbols-outlined text-xl text-[#68fadd]">analytics</span>
            <span>Logistics Route Efficiency</span>
          </h3>
          <p className="text-xs text-slate-300">
            Neural Core predictive routing has saved <strong className="text-[#68fadd]">$148,500</strong> in expedited freight charges over Q2.
          </p>
          <div className="p-3 bg-[#1f2430] rounded-xl border border-slate-800 font-mono-geist text-xs">
            <span className="text-slate-200 font-bold block">On-Time Air Freight: 99.1%</span>
            <span className="text-slate-400 block mt-0.5">Maritime Transit Average: 14.2 Days</span>
          </div>
        </div>
      </div>
    </div>
  );
};
