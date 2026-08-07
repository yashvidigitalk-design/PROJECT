import React from 'react';
import { NavTab } from '../types';

interface SidebarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
}

const navItems: { label: NavTab; icon: string }[] = [
  { label: 'Dashboard', icon: 'dashboard' },
  { label: 'Product Management', icon: 'apparel' },
  { label: 'Textile Management', icon: 'texture' },
  { label: 'Production', icon: 'factory' },
  { label: 'Orders', icon: 'shopping_cart' },
  { label: 'Inventory', icon: 'inventory_2' },
  { label: 'Warehouse', icon: 'warehouse' },
  { label: 'Customers', icon: 'group' },
  { label: 'Billing', icon: 'payments' },
  { label: 'Reports', icon: 'analytics' },
  { label: 'AI Features', icon: 'smart_toy' },
  { label: 'Settings', icon: 'settings' }
];

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="w-72 fixed left-0 top-0 h-screen flex flex-col py-6 bg-[#131722] border-r border-slate-800 z-50 overflow-y-auto transition-colors duration-200">
      {/* Brand Section */}
      <div className="px-6 mb-8">
        <div className="flex items-center space-x-2">
          <span className="material-symbols-outlined text-[#68fadd] text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            all_inclusive
          </span>
          <h1 className="font-display text-xl font-bold text-[#68fadd] tracking-tight leading-tight">
            Loom &amp; Thread ERP
          </h1>
        </div>
        <p className="text-[11px] font-mono-geist font-semibold uppercase tracking-wider text-slate-400 mt-1 opacity-80">
          Global Supply Chain
        </p>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.label;
          return (
            <button
              key={item.label}
              onClick={() => setActiveTab(item.label)}
              className={`w-full flex items-center px-6 py-3 text-left transition-all duration-200 group relative ${
                isActive
                  ? 'text-[#68fadd] bg-[#1f2638] font-semibold border-r-4 border-[#68fadd]'
                  : 'text-slate-400 hover:text-white hover:bg-[#1a202e]'
              }`}
            >
              <span
                className={`material-symbols-outlined mr-3.5 text-xl transition-colors ${
                  isActive
                    ? 'text-[#68fadd]'
                    : 'text-slate-400 group-hover:text-white'
                }`}
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              <span className="font-mono-geist text-xs uppercase tracking-wider font-medium">
                {item.label}
              </span>
              {item.label === 'AI Features' && (
                <span className="ml-auto px-1.5 py-0.5 text-[9px] font-bold rounded bg-[#68fadd]/20 text-[#68fadd] border border-[#68fadd]/40">
                  NEURAL
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User Footer Card */}
      <div className="px-6 pt-5 border-t border-slate-800 mt-2">
        <div className="flex items-center space-x-3 p-2 rounded-lg bg-[#1a202e] hover:bg-[#22293b] transition-colors cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-[#1a237e] text-[#68fadd] flex items-center justify-center font-bold text-sm shadow-sm ring-2 ring-[#68fadd]/20">
            JD
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-white truncate">
              James Davenport
            </p>
            <p className="text-[10px] font-mono-geist uppercase tracking-wider text-slate-400 truncate">
              Director of Logistics
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};
