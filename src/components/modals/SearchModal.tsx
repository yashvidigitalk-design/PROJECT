import React, { useState } from 'react';
import { trendingStyles, textileMaterials, customerOrders } from '../../data/mockData';
import { NavTab } from '../../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: NavTab) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState<string>('');

  if (!isOpen) return null;

  const filteredStyles = trendingStyles.filter(s =>
    s.name.toLowerCase().includes(query.toLowerCase()) ||
    s.collection.toLowerCase().includes(query.toLowerCase()) ||
    s.sku.toLowerCase().includes(query.toLowerCase())
  );

  const filteredMaterials = textileMaterials.filter(m =>
    m.name.toLowerCase().includes(query.toLowerCase()) ||
    m.composition.toLowerCase().includes(query.toLowerCase())
  );

  const filteredOrders = customerOrders.filter(o =>
    o.client.toLowerCase().includes(query.toLowerCase()) ||
    o.id.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl bg-white dark:bg-[#1a1e28] rounded-2xl border border-[#c6c5d4]/40 dark:border-slate-700 shadow-2xl overflow-hidden flex flex-col">
        {/* Search Header */}
        <div className="p-4 border-b border-[#c6c5d4]/40 dark:border-slate-800 flex items-center space-x-3 bg-[#f2f4f7] dark:bg-[#121417]">
          <span className="material-symbols-outlined text-xl text-[#000666] dark:text-[#68fadd]">search</span>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Silk, Egyptian Cotton, Totême, SKU-SLK, FW24..."
            className="flex-1 bg-transparent border-none text-sm font-body text-[#191c1e] dark:text-white focus:outline-none placeholder:text-[#767683]"
          />
          <button onClick={onClose} className="p-1 text-[#767683] hover:text-[#000666] dark:hover:text-white">
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Results Container */}
        <div className="p-4 max-h-96 overflow-y-auto space-y-4">
          {query.trim() === '' ? (
            <div className="text-center py-6 text-xs text-[#454652] dark:text-slate-400 font-mono-geist">
              Type to search textile intelligence, raw fiber stocks, or luxury client orders...
            </div>
          ) : (
            <>
              {/* Product Styles */}
              {filteredStyles.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-mono-geist uppercase font-bold text-[#000666] dark:text-[#68fadd]">
                    Trending Styles ({filteredStyles.length})
                  </span>
                  {filteredStyles.map(s => (
                    <div
                      key={s.id}
                      onClick={() => { onNavigate('Product Management'); onClose(); }}
                      className="p-3 bg-[#f2f4f7] dark:bg-[#121417] rounded-xl flex items-center justify-between hover:bg-[#e0e3e6] dark:hover:bg-[#202533] cursor-pointer"
                    >
                      <div>
                        <p className="text-xs font-bold text-[#191c1e] dark:text-white">{s.name}</p>
                        <p className="text-[10px] text-[#454652] dark:text-slate-400 font-mono-geist">{s.sku} • {s.collection}</p>
                      </div>
                      <span className="text-xs font-mono-geist font-bold text-[#000666] dark:text-[#68fadd]">{s.price}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Materials */}
              {filteredMaterials.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-mono-geist uppercase font-bold text-[#000666] dark:text-[#68fadd]">
                    Raw Fiber Inventory ({filteredMaterials.length})
                  </span>
                  {filteredMaterials.map(m => (
                    <div
                      key={m.id}
                      onClick={() => { onNavigate('Textile Management'); onClose(); }}
                      className="p-3 bg-[#f2f4f7] dark:bg-[#121417] rounded-xl flex items-center justify-between hover:bg-[#e0e3e6] dark:hover:bg-[#202533] cursor-pointer"
                    >
                      <div>
                        <p className="text-xs font-bold text-[#191c1e] dark:text-white">{m.name}</p>
                        <p className="text-[10px] text-[#454652] dark:text-slate-400 font-mono-geist">{m.composition} • {m.origin}</p>
                      </div>
                      <span className="text-xs font-mono-geist font-bold text-[#006b5c] dark:text-[#68fadd]">{m.stockKg} kg stock</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Orders */}
              {filteredOrders.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-mono-geist uppercase font-bold text-[#000666] dark:text-[#68fadd]">
                    Purchase Orders ({filteredOrders.length})
                  </span>
                  {filteredOrders.map(o => (
                    <div
                      key={o.id}
                      onClick={() => { onNavigate('Orders'); onClose(); }}
                      className="p-3 bg-[#f2f4f7] dark:bg-[#121417] rounded-xl flex items-center justify-between hover:bg-[#e0e3e6] dark:hover:bg-[#202533] cursor-pointer"
                    >
                      <div>
                        <p className="text-xs font-bold text-[#191c1e] dark:text-white">{o.client} ({o.id})</p>
                        <p className="text-[10px] text-[#454652] dark:text-slate-400 font-mono-geist">{o.items}</p>
                      </div>
                      <span className="text-xs font-mono-geist font-bold text-[#000666] dark:text-white">{o.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
