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
          <p className="text-xs font-mono-geist font-bold uppercase tracking-wider text-slate-500">
            Loom &amp; Thread ERP / Global Overview
          </p>
          <h2 className="font-display text-3xl font-extrabold text-slate-900">
            Executive Supply Chain Dashboard
          </h2>
        </div>
        <button
          onClick={() => onNavigate('AI Features')}
          className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl font-mono-geist text-xs font-bold uppercase tracking-wider flex items-center space-x-2 hover:from-indigo-700 hover:to-violet-700 transition-all cursor-pointer shadow-md shadow-indigo-500/20"
        >
          <span className="material-symbols-outlined text-base">smart_toy</span>
          <span>Open Neural Core</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="glass-card p-5 rounded-2xl border border-slate-200/80">
          <div className="flex justify-between items-start">
            <span className="text-xs font-mono-geist uppercase text-slate-500 font-bold">
              Active Production
            </span>
            <span className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600 border border-indigo-100">
              <span className="material-symbols-outlined text-xl">factory</span>
            </span>
          </div>
          <p className="font-display text-2xl font-black text-slate-900 mt-2">
            100 Looms
          </p>
          <p className="text-[11px] text-emerald-600 font-bold mt-1.5 flex items-center font-mono-geist">
            <span className="material-symbols-outlined text-xs mr-0.5">trending_up</span>
            92.4% Global Operational Capacity
          </p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-200/80">
          <div className="flex justify-between items-start">
            <span className="text-xs font-mono-geist uppercase text-slate-500 font-bold">
              Raw Fiber Reserves
            </span>
            <span className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600 border border-emerald-100">
              <span className="material-symbols-outlined text-xl">texture</span>
            </span>
          </div>
          <p className="font-display text-2xl font-black text-slate-900 mt-2">
            8,210 kg
          </p>
          <p className="text-[11px] text-emerald-600 font-bold mt-1.5 flex items-center font-mono-geist">
            <span className="material-symbols-outlined text-xs mr-0.5">check_circle</span>
            5 Core Fiber Blends Stocked
          </p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-200/80">
          <div className="flex justify-between items-start">
            <span className="text-xs font-mono-geist uppercase text-slate-500 font-bold">
              Order Fulfillment
            </span>
            <span className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600 border border-indigo-100">
              <span className="material-symbols-outlined text-xl">shopping_cart</span>
            </span>
          </div>
          <p className="font-display text-2xl font-black text-slate-900 mt-2">
            $1,126,400
          </p>
          <p className="text-[11px] text-indigo-600 font-bold mt-1.5 flex items-center font-mono-geist">
            4 Luxury B2B Contracts Active
          </p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-200/80">
          <div className="flex justify-between items-start">
            <span className="text-xs font-mono-geist uppercase text-slate-500 font-bold">
              AI Forecast Precision
            </span>
            <span className="p-2.5 bg-violet-50 rounded-xl text-violet-600 border border-violet-100">
              <span className="material-symbols-outlined text-xl">bolt</span>
            </span>
          </div>
          <p className="font-display text-2xl font-black text-indigo-600 mt-2">
            94.2%
          </p>
          <p className="text-[11px] text-slate-500 font-semibold mt-1.5 flex items-center font-mono-geist">
            Neural Core Model v4.2
          </p>
        </div>
      </div>

      {/* Grid Modules Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          onClick={() => onNavigate('Product Management')}
          className="glass-card p-6 rounded-2xl border border-slate-200/80 hover:border-indigo-400/80 hover:shadow-md transition-all cursor-pointer space-y-3"
        >
          <div className="flex justify-between items-center">
            <h3 className="font-display text-lg font-bold text-slate-900">Catalog &amp; Product Management</h3>
            <span className="material-symbols-outlined text-indigo-600">arrow_forward</span>
          </div>
          <p className="text-xs text-slate-600 font-mono-geist leading-relaxed">Manage FW24 Collections, BOM specifications, pattern cards, and AI style demand forecast.</p>
        </div>

        <div
          onClick={() => onNavigate('Textile Management')}
          className="glass-card p-6 rounded-2xl border border-slate-200/80 hover:border-indigo-400/80 hover:shadow-md transition-all cursor-pointer space-y-3"
        >
          <div className="flex justify-between items-center">
            <h3 className="font-display text-lg font-bold text-slate-900">Textile &amp; Fiber Sourcing</h3>
            <span className="material-symbols-outlined text-indigo-600">arrow_forward</span>
          </div>
          <p className="text-xs text-slate-600 font-mono-geist leading-relaxed">Track Mulberry Silk, Egyptian Cotton, Mongolian Cashmere, raw materials, and suppliers.</p>
        </div>
      </div>
    </div>
  );
};
