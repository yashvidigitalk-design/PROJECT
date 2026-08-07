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
    <header className="h-16 px-8 sticky top-0 z-40 ml-72 bg-[#0d0f12]/95 backdrop-blur-md border-b border-slate-800 flex justify-between items-center transition-colors duration-200">
      {/* Search Input Box */}
      <div className="flex items-center w-1/2">
        <button
          onClick={onOpenSearch}
          className="w-full max-w-md flex items-center bg-[#181c26] border border-slate-800 hover:border-[#68fadd]/40 rounded-xl px-3.5 py-2 text-left text-sm text-slate-400 transition-all shadow-inner group"
        >
          <span className="material-symbols-outlined text-lg mr-2 text-slate-400 group-hover:text-[#68fadd]">
            search
          </span>
          <span className="flex-1 font-body text-xs sm:text-sm truncate text-slate-300">
            Search textile intelligence, SKUs, or neural predictions...
          </span>
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono-geist text-slate-400 bg-[#252b3b] border border-slate-700 rounded shadow-xs">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Action Icons */}
      <div className="flex items-center space-x-4">
        {/* Dark Theme Locked Badge */}
        <div className="flex items-center space-x-1.5 px-3 py-1 bg-[#1a2336] border border-[#68fadd]/30 rounded-lg text-xs font-mono-geist font-bold text-[#68fadd]">
          <span className="material-symbols-outlined text-sm text-[#68fadd]">dark_mode</span>
          <span>DARK ENGINE</span>
        </div>

        {/* Notifications */}
        <button
          onClick={onOpenNotifications}
          className="relative p-2 rounded-lg text-slate-300 hover:text-[#68fadd] hover:bg-[#1f2430] transition-colors"
          title="Notifications & Supply Alerts"
        >
          <span className="material-symbols-outlined text-xl">notifications</span>
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#ba1a1a] rounded-full ring-2 ring-[#0d0f12] animate-pulse" />
          )}
        </button>

        <div className="h-5 w-px bg-slate-800" />

        {/* User Avatar */}
        <div className="flex items-center space-x-2">
          <div className="h-9 w-9 rounded-full overflow-hidden border border-slate-700 shadow-sm cursor-pointer hover:ring-2 hover:ring-[#68fadd] transition-all">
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
