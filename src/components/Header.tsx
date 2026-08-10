import React from 'react';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenNotifications: () => void;
  unreadCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSearch,
  onOpenNotifications,
  unreadCount
}) => {
  return (
    <header className="h-16 px-6 fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 flex justify-between items-center transition-colors duration-200 shadow-xs">
      {/* Brand Logo Section */}
      <div className="flex items-center space-x-2.5 w-64 shrink-0">
        <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
          <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            all_inclusive
          </span>
        </div>
        <div>
          <h1 className="font-display text-base font-extrabold text-slate-900 tracking-tight leading-tight">
            Loom &amp; Thread ERP
          </h1>
          <p className="text-[9px] font-mono-geist font-bold uppercase tracking-wider text-slate-400">
            Global Supply Chain
          </p>
        </div>
      </div>

      {/* Search Input Box */}
      <div className="flex items-center flex-1 max-w-xl mx-6">
        <button
          onClick={onOpenSearch}
          className="w-full flex items-center bg-slate-100/80 border border-slate-200/90 hover:border-indigo-500/50 rounded-xl px-3.5 py-2 text-left text-sm text-slate-600 transition-all shadow-inner group cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg mr-2 text-slate-400 group-hover:text-indigo-600 transition-colors">
            search
          </span>
          <span className="flex-1 font-mono-geist text-xs truncate text-slate-600 font-semibold">
            Search textile intelligence, SKUs, or neural predictions...
          </span>
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono-geist font-semibold text-slate-500 bg-white border border-slate-300 rounded shadow-2xs">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Action Icons */}
      <div className="flex items-center space-x-4 shrink-0">
       

        {/* Notifications */}
       
        <div className="h-5 w-px bg-slate-200" />

        {/* User Avatar */}
        <div className="flex items-center space-x-2">
          <div className="h-9 w-9 rounded-full overflow-hidden border-2 border-indigo-200 shadow-sm cursor-pointer hover:ring-2 hover:ring-indigo-500 transition-all">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVmUrZVo4BRkMbQs97tYpgaw0Haa5kIgx_ljKHxjW-cEiKRO2UHqyn9FZ-4noUxmZH1GVGGZFfbUImbp8V9fa9z7nEln_tG9XeZn2vqngcpCHMKdGCCtbQ8Hc2nNc7idK3lI_XzovxZ17Se8bq_N5YsEWRMKyIWJNL0FL72ewFm27lKFJ3iA2CIcLr8iFZur8_T2qQjU26dQs2M1Rx1bzO-ciD1Ae7TQT02Op_vFWjPir2KzFwBFPEznQ0TAwhmyf1d7GWzseo7WV_"
              alt="James Davenport"
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
