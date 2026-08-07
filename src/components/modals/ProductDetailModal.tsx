import React from 'react';
import { TrendingStyle } from '../../types';

interface ProductDetailModalProps {
  product: TrendingStyle | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl bg-white dark:bg-[#1a1e28] rounded-2xl overflow-hidden border border-[#c6c5d4]/40 dark:border-slate-700 shadow-2xl flex flex-col md:flex-row">
        {/* Product Image */}
        <div className="md:w-1/2 bg-[#eceef1] dark:bg-[#151821] relative min-h-[280px]">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#000666]/90 text-white text-[10px] font-mono-geist font-bold rounded">
            {product.sku}
          </span>
        </div>

        {/* Details Content */}
        <div className="md:w-1/2 p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono-geist font-bold uppercase text-[#454652] dark:text-slate-400">
                  {product.collection}
                </span>
                <h3 className="font-display text-2xl font-bold text-[#000666] dark:text-white">
                  {product.name}
                </h3>
              </div>
              <button onClick={onClose} className="p-1 text-[#767683] hover:text-[#000666] dark:hover:text-white">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-1 bg-[#68fadd]/30 text-[#005145] dark:text-[#68fadd] text-xs font-mono-geist font-bold rounded">
                {product.confidence}% AI Confidence Score
              </span>
              <span className="font-display font-bold text-lg text-[#000666] dark:text-white ml-auto">
                {product.price}
              </span>
            </div>

            <div className="p-3.5 bg-[#f2f4f7] dark:bg-[#121417] rounded-xl border border-[#c6c5d4]/30 dark:border-slate-800 space-y-1 text-xs">
              <span className="font-mono-geist font-bold text-[#000666] dark:text-slate-200 block">
                BOM Material Fiber:
              </span>
              <p className="text-[#454652] dark:text-slate-300 font-body">
                {product.material}
              </p>
              <span className="font-mono-geist font-bold text-[#000666] dark:text-slate-200 block mt-2">
                Garment Category:
              </span>
              <p className="text-[#454652] dark:text-slate-300 font-body">
                {product.category}
              </p>
            </div>
          </div>

          <div className="flex space-x-2 pt-2">
            <button
              onClick={onClose}
              className="w-full py-2.5 bg-[#000666] dark:bg-[#1a237e] text-white rounded-xl text-xs font-mono-geist font-bold uppercase hover:bg-[#1a237e] transition-colors"
            >
              Close Spec
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
