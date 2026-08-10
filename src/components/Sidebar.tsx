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
    <aside className="w-72 fixed left-0 top-16 h-[calc(100vh-4rem)] flex flex-col py-4 bg-white border-r border-slate-200 z-30 overflow-y-auto transition-colors duration-200 shadow-xs">
      {/* Navigation Links */}
      <nav className="flex-1 space-y-1 px-3">
        {navItems.map((item) => {
          const isActive = activeTab === item.label;
          return (
            <button
              key={item.label}
              onClick={() => setActiveTab(item.label)}
              className={`w-full flex items-center px-4 py-2.5 rounded-xl text-left transition-all duration-200 group relative cursor-pointer ${
                isActive
                  ? 'text-indigo-600 bg-indigo-50/80 font-bold border-l-4 border-indigo-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
              }`}
            >
              <span
                className={`material-symbols-outlined mr-3 text-xl transition-colors ${
                  isActive
                    ? 'text-indigo-600'
                    : 'text-slate-400 group-hover:text-slate-700'
                }`}
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              <span className="font-mono-geist text-xs uppercase tracking-wider font-semibold">
                {item.label}
              </span>
              {item.label === 'AI Features' && (
                <span className="ml-auto px-1.5 py-0.5 text-[9px] font-extrabold rounded-md bg-indigo-100 text-indigo-700 border border-indigo-200">
                  NEURAL
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User Footer Card */}
      <div className="px-4 pt-3 border-t border-slate-200 mt-2">
        <div className="flex items-center space-x-3 p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 transition-colors cursor-pointer">
          <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-sm ring-2 ring-indigo-600/10">
            A
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-slate-900 truncate">
           Admin
            </p>
            <p className="text-[10px] font-mono-geist uppercase tracking-wider text-slate-500 truncate">
              System Administrator
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};
