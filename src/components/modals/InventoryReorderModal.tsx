import React, { useState } from 'react';
import { InventoryAlert } from '../../types';

interface InventoryReorderModalProps {
  alert: InventoryAlert | null;
  onClose: () => void;
  onConfirmOrder: (quantityKg: number) => void;
}

export const InventoryReorderModal: React.FC<InventoryReorderModalProps> = ({
  alert,
  onClose,
  onConfirmOrder
}) => {
  const [orderQuantity, setOrderQuantity] = useState<number>(2000);
  const [ordered, setOrdered] = useState<boolean>(false);

  if (!alert) return null;

  const handleOrder = () => {
    setOrdered(true);
    setTimeout(() => {
      onConfirmOrder(orderQuantity);
      setOrdered(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-fade-in">
      {/* Backdrop overlay */}
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs cursor-pointer" onClick={onClose} />

      {/* Slide-over Drawer Panel */}
      <div className="bg-white border-l border-slate-200 w-full max-w-md h-screen fixed top-0 right-0 shadow-2xl flex flex-col justify-between p-6 z-10 animate-drawer-slide-in overflow-y-auto">
        <div className="space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-slate-200/80">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-rose-50 text-rose-700 rounded-xl border border-rose-200">
                <span className="material-symbols-outlined text-xl">inventory_2</span>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Initiate Raw Material Order
                </h3>
                <p className="text-xs font-mono-geist text-slate-500 font-medium">
                  {alert.material}
                </p>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl space-y-2.5 border border-slate-200/80 text-xs font-mono-geist">
            <div className="flex justify-between">
              <span className="text-slate-500 font-medium">Primary Supplier:</span>
              <span className="font-bold text-slate-900">{alert.supplier}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-medium">Current Stock:</span>
              <span className="font-bold text-slate-900">{alert.currentStock}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-medium">Current Stockout Risk:</span>
              <span className="font-bold text-rose-700">{alert.status} ({alert.daysLeft}d left)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-medium">Transit Lead Time:</span>
              <span className="font-bold text-slate-900">{alert.leadTimeDays} Days</span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono-geist font-bold text-slate-900 block uppercase tracking-wider">
              Order Quantity (kg):
            </label>
            <input
              type="number"
              value={orderQuantity}
              onChange={(e) => setOrderQuantity(parseInt(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-mono-geist font-bold text-indigo-700 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {ordered && (
            <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-mono-geist font-bold flex items-center space-x-2 animate-fade-in">
              <span className="material-symbols-outlined text-base text-emerald-600">check_circle</span>
              <span>Purchase Order PO-{Math.floor(Math.random() * 8999 + 1000)} issued to {alert.supplier}!</span>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-slate-200 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 bg-slate-100 text-slate-700 text-xs font-mono-geist uppercase font-bold rounded-xl hover:bg-slate-200 cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleOrder}
            disabled={ordered}
            className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-mono-geist uppercase font-bold rounded-xl shadow-md shadow-indigo-500/20 cursor-pointer"
          >
            Issue Purchase Order
          </button>
        </div>
      </div>
    </div>
  );
};
