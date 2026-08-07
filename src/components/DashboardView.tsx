import React from 'react';
import { NavTab } from '../types';

interface DashboardViewProps {
  onNavigate: (tab: NavTab) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate }) => {
  return (
    <div className="p-8 ai-gradient-bg min-h-[calc(100vh-4rem)] space-y-6">
      {/* Title Header */}
      <div className="flex justify-between items-end">
        <div>
          <p className="text-xs font-mono-geist uppercase tracking-wider text-slate-400">
            Loom &amp; Thread ERP / Global Overview
          </p>
          <h2 className="font-display text-3xl font-bold text-white">
            Executive Supply Chain Dashboard
          </h2>
        </div>
        <button
          onClick={() => onNavigate('AI Features')}
          className="px-4 py-2 bg-[#68fadd] text-[#00201a] rounded-xl font-mono-geist text-xs font-bold uppercase tracking-wider flex items-center space-x-2 hover:bg-[#52e8cb] transition-all cursor-pointer shadow-lg shadow-[#68fadd]/10"
        >
          <span className="material-symbols-outlined text-base">smart_toy</span>
          <span>Open Neural Core</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="glass-card p-5 rounded-2xl border border-slate-800">
          <div className="flex justify-between items-start">
            <span className="text-xs font-mono-geist uppercase text-slate-400 font-semibold">
              Active Production
            </span>
            <span className="p-2 bg-[#1a237e]/60 rounded-lg text-[#68fadd]">
              <span className="material-symbols-outlined text-lg">factory</span>
            </span>
          </div>
          <p className="font-display text-2xl font-bold text-white mt-2">
            100 Looms
          </p>
          <p className="text-[11px] text-[#68fadd] font-semibold mt-1 flex items-center font-mono-geist">
            <span className="material-symbols-outlined text-xs mr-0.5">trending_up</span>
            92.4% Global Operational Capacity
          </p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800">
          <div className="flex justify-between items-start">
            <span className="text-xs font-mono-geist uppercase text-slate-400 font-semibold">
              Raw Fiber Reserves
            </span>
            <span className="p-2 bg-[#005145]/60 rounded-lg text-[#68fadd]">
              <span className="material-symbols-outlined text-lg">texture</span>
            </span>
          </div>
          <p className="font-display text-2xl font-bold text-white mt-2">
            8,210 kg
          </p>
          <p className="text-[11px] text-[#68fadd] font-semibold mt-1 flex items-center font-mono-geist">
            <span className="material-symbols-outlined text-xs mr-0.5">check_circle</span>
            5 Core Fiber Blends Stocked
          </p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800">
          <div className="flex justify-between items-start">
            <span className="text-xs font-mono-geist uppercase text-slate-400 font-semibold">
              Order Fulfillment
            </span>
            <span className="p-2 bg-[#1a237e]/60 rounded-lg text-[#68fadd]">
              <span className="material-symbols-outlined text-lg">shopping_cart</span>
            </span>
          </div>
          <p className="font-display text-2xl font-bold text-white mt-2">
            $1,126,400
          </p>
          <p className="text-[11px] text-[#68fadd] font-semibold mt-1 flex items-center font-mono-geist">
            4 Luxury B2B Contracts Active
          </p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800">
          <div className="flex justify-between items-start">
            <span className="text-xs font-mono-geist uppercase text-slate-400 font-semibold">
              AI Forecast Precision
            </span>
            <span className="p-2 bg-[#005145]/60 rounded-lg text-[#68fadd]">
              <span className="material-symbols-outlined text-lg">bolt</span>
            </span>
          </div>
          <p className="font-display text-2xl font-bold text-[#68fadd] mt-2">
            94.2%
          </p>
          <p className="text-[11px] text-slate-300 font-semibold mt-1 flex items-center font-mono-geist">
            Neural Core Model v4.2
          </p>
        </div>
      </div>

      {/* Grid Modules Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          onClick={() => onNavigate('Product Management')}
          className="glass-card p-6 rounded-2xl border border-slate-800 hover:border-[#68fadd]/40 transition-all cursor-pointer space-y-3"
        >
          <div className="flex justify-between items-center">
            <h3 className="font-display text-lg font-bold text-white">Catalog &amp; Product Management</h3>
            <span className="material-symbols-outlined text-[#68fadd]">arrow_forward</span>
          </div>
          <p className="text-xs text-slate-300 font-mono-geist">Manage FW24 Collections, BOM specifications, pattern cards, and AI style demand forecast.</p>
        </div>

        <div
          onClick={() => onNavigate('Textile Management')}
          className="glass-card p-6 rounded-2xl border border-slate-800 hover:border-[#68fadd]/40 transition-all cursor-pointer space-y-3"
        >
          <div className="flex justify-between items-center">
            <h3 className="font-display text-lg font-bold text-white">Textile &amp; Fiber Sourcing</h3>
            <span className="material-symbols-outlined text-[#68fadd]">arrow_forward</span>
          </div>
          <p className="text-xs text-slate-300 font-mono-geist">Track Mulberry Silk, Egyptian Cotton, Mongolian Cashmere, raw materials, and suppliers.</p>
        </div>
      </div>
    </div>
  );
};
