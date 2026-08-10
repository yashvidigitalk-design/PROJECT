import React from 'react';
import { TrendingStyle } from '../../types';

interface ProductDetailModalProps {
  product: TrendingStyle | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-fade-in">
      {/* Backdrop overlay */}
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs cursor-pointer" onClick={onClose} />

      {/* Slide-over Drawer Panel */}
      <div className="bg-white border-l border-slate-200 w-full max-w-lg h-screen fixed top-0 right-0 shadow-2xl flex flex-col justify-between z-10 animate-drawer-slide-in overflow-y-auto">
        <div className="space-y-4">
          {/* Header Image */}
          <div className="bg-slate-100 relative h-56 border-b border-slate-200 shrink-0">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            <span className="absolute top-3 left-3 px-2.5 py-1 bg-slate-900/90 text-white text-xs font-mono-geist font-bold rounded-lg backdrop-blur-xs">
              {product.sku}
            </span>
            <button
              onClick={onClose}
              className="absolute top-3 right-3 p-1.5 bg-white/90 text-slate-700 hover:text-slate-900 rounded-xl backdrop-blur-xs shadow-md transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          </div>

          {/* Details Content */}
          <div className="p-6 space-y-4">
            <div>
              <span className="text-xs font-mono-geist font-bold uppercase text-slate-500 tracking-wider">
                {product.collection}
              </span>
              <h3 className="font-display text-xl font-extrabold text-slate-900 mt-0.5">
                {product.name}
              </h3>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80">
              <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-mono-geist font-bold rounded-lg">
                {product.confidence}% AI Score
              </span>
              <span className="font-display font-black text-xl text-indigo-600">
                {product.price}
              </span>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3 text-xs">
              <div>
                <span className="font-mono-geist font-bold text-slate-900 block mb-1">
                  BOM Material Fiber Specification:
                </span>
                <p className="text-slate-600 font-mono-geist leading-relaxed">
                  {product.material}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/80">
                <span className="font-mono-geist font-bold text-slate-900 block mb-1">
                  Garment Category &amp; Fabric Type:
                </span>
                <p className="text-slate-600 font-mono-geist leading-relaxed">
                  {product.category}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 pt-4 border-t border-slate-200 bg-slate-50 shrink-0">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-mono-geist font-bold uppercase tracking-wider transition-colors shadow-md shadow-indigo-500/20 cursor-pointer"
          >
            Close Product Drawer
          </button>
        </div>
      </div>
    </div>
  );
};
