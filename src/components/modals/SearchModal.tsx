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
    <div className="fixed inset-0 z-50 flex justify-end animate-fade-in">
      {/* Backdrop overlay */}
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs cursor-pointer" onClick={onClose} />

      {/* Slide-over Drawer Panel */}
      <div className="bg-white border-l border-slate-200 w-full max-w-lg h-screen fixed top-0 right-0 shadow-2xl flex flex-col z-10 animate-drawer-slide-in">
        {/* Search Header */}
        <div className="p-4 border-b border-slate-200 flex items-center space-x-3 bg-slate-50/90 shrink-0">
          <span className="material-symbols-outlined text-xl text-indigo-600">search</span>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Silk, Egyptian Cotton, Totême, SKU-SLK, FW24..."
            className="flex-1 bg-transparent border-none text-sm font-mono-geist text-slate-900 focus:outline-none placeholder:text-slate-400 font-bold"
          />
          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/80 rounded-xl transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Results Container */}
        <div className="p-5 flex-1 overflow-y-auto space-y-4 font-mono-geist">
          {query.trim() === '' ? (
            <div className="text-center py-12 text-xs text-slate-500 font-mono-geist leading-relaxed">
              <span className="material-symbols-outlined text-4xl text-indigo-300 block mb-2">manage_search</span>
              Type to search textile intelligence, raw fiber stocks, or luxury client orders...
            </div>
          ) : (
            <>
              {/* Product Styles */}
              {filteredStyles.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-mono-geist uppercase font-bold text-indigo-600 tracking-wider block">
                    Trending Styles ({filteredStyles.length})
                  </span>
                  {filteredStyles.map(s => (
                    <div
                      key={s.id}
                      onClick={() => { onNavigate('Product Management'); onClose(); }}
                      className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center justify-between hover:bg-indigo-50/60 hover:border-indigo-200 cursor-pointer transition-all"
                    >
                      <div>
                        <p className="text-xs font-bold text-slate-900">{s.name}</p>
                        <p className="text-[10px] text-slate-500 font-mono-geist mt-0.5">{s.sku} • {s.collection}</p>
                      </div>
                      <span className="text-xs font-mono-geist font-extrabold text-indigo-600">{s.price}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Materials */}
              {filteredMaterials.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-mono-geist uppercase font-bold text-emerald-600 tracking-wider block">
                    Raw Fiber Inventory ({filteredMaterials.length})
                  </span>
                  {filteredMaterials.map(m => (
                    <div
                      key={m.id}
                      onClick={() => { onNavigate('Textile Management'); onClose(); }}
                      className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center justify-between hover:bg-emerald-50/60 hover:border-emerald-200 cursor-pointer transition-all"
                    >
                      <div>
                        <p className="text-xs font-bold text-slate-900">{m.name}</p>
                        <p className="text-[10px] text-slate-500 font-mono-geist mt-0.5">{m.composition} • {m.origin}</p>
                      </div>
                      <span className="text-xs font-mono-geist font-extrabold text-emerald-700">{m.stockKg} kg stock</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Orders */}
              {filteredOrders.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-mono-geist uppercase font-bold text-indigo-600 tracking-wider block">
                    Purchase Orders ({filteredOrders.length})
                  </span>
                  {filteredOrders.map(o => (
                    <div
                      key={o.id}
                      onClick={() => { onNavigate('Orders'); onClose(); }}
                      className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center justify-between hover:bg-indigo-50/60 hover:border-indigo-200 cursor-pointer transition-all"
                    >
                      <div>
                        <p className="text-xs font-bold text-slate-900">{o.client} ({o.id})</p>
                        <p className="text-[10px] text-slate-500 font-mono-geist mt-0.5">{o.items}</p>
                      </div>
                      <span className="text-xs font-mono-geist font-extrabold text-slate-900">{o.value}</span>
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
