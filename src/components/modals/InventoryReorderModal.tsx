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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg bg-white dark:bg-[#1a1e28] rounded-2xl p-6 border border-[#c6c5d4]/40 dark:border-slate-700 shadow-2xl space-y-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-[#ffdad6] dark:bg-[#93000a]/50 text-[#ba1a1a] dark:text-[#ffb4ab] rounded-xl">
              <span className="material-symbols-outlined text-xl">inventory_2</span>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#000666] dark:text-white">
                Initiate Raw Material Order
              </h3>
              <p className="text-xs font-mono-geist text-[#454652] dark:text-slate-400">
                {alert.material}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-[#767683] hover:text-[#000666] dark:hover:text-white">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="p-4 bg-[#f2f4f7] dark:bg-[#121417] rounded-xl space-y-2 border border-[#c6c5d4]/30 dark:border-slate-800 text-xs font-mono-geist">
          <div className="flex justify-between">
            <span className="text-[#454652] dark:text-slate-400">Primary Supplier:</span>
            <span className="font-bold text-[#191c1e] dark:text-white">{alert.supplier}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#454652] dark:text-slate-400">Current Stock:</span>
            <span className="font-bold text-[#191c1e] dark:text-white">{alert.currentStock}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#454652] dark:text-slate-400">Current Stockout Risk:</span>
            <span className="font-bold text-[#ba1a1a] dark:text-[#ff8e8e]">{alert.status} ({alert.daysLeft}d left)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#454652] dark:text-slate-400">Transit Lead Time:</span>
            <span className="font-bold text-[#191c1e] dark:text-white">{alert.leadTimeDays} Days</span>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-mono-geist font-bold text-[#191c1e] dark:text-white block">
            Order Quantity (kg):
          </label>
          <input
            type="number"
            value={orderQuantity}
            onChange={(e) => setOrderQuantity(parseInt(e.target.value) || 0)}
            className="w-full px-3.5 py-2 bg-[#f2f4f7] dark:bg-[#121417] border border-[#c6c5d4] dark:border-slate-700 rounded-lg text-sm font-mono-geist font-bold text-[#000666] dark:text-[#68fadd]"
          />
        </div>

        {ordered && (
          <div className="p-3 bg-[#68fadd]/20 border border-[#68fadd]/40 text-[#005145] dark:text-[#68fadd] rounded-xl text-xs font-mono-geist font-bold flex items-center space-x-2">
            <span className="material-symbols-outlined text-base">check_circle</span>
            <span>Purchase Order PO-{Math.floor(Math.random() * 8999 + 1000)} issued to {alert.supplier}!</span>
          </div>
        )}

        <div className="flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#f2f4f7] dark:bg-[#252b3b] text-[#191c1e] dark:text-white text-xs font-mono-geist uppercase font-bold rounded-lg hover:bg-[#e0e3e6]"
          >
            Cancel
          </button>
          <button
            onClick={handleOrder}
            disabled={ordered}
            className="px-4 py-2 bg-[#000666] dark:bg-[#1a237e] text-white text-xs font-mono-geist uppercase font-bold rounded-lg hover:bg-[#1a237e]"
          >
            Issue Purchase Order
          </button>
        </div>
      </div>
    </div>
  );
};
