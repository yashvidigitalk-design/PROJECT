import React, { useState } from 'react';
import { TrendingStyle } from '../types';
import { CrudModal, FieldConfig } from './modals/CrudModal';

interface ProductManagementProps {
  products: TrendingStyle[];
  onAddProduct: (p: Omit<TrendingStyle, 'id'>) => void;
  onEditProduct: (p: TrendingStyle) => void;
  onDeleteProduct: (id: string) => void;
  onSelectProduct: (p: TrendingStyle) => void;
}

export const ProductManagementView: React.FC<ProductManagementProps> = ({
  products,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  onSelectProduct,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<TrendingStyle | null>(null);

  const categories = ['All', 'FW24 Collection', 'Sustainable Core', 'Winter Essentials'];

  const filteredProducts =
    activeCategory === 'All'
      ? products
      : products.filter((p) => p.collection === activeCategory);

  const productFields: FieldConfig[] = [
    { key: 'name', label: 'Product Name', required: true },
    { key: 'collection', label: 'Collection', type: 'select', options: ['FW24 Collection', 'Sustainable Core', 'Winter Essentials', 'Custom Line'] },
    { key: 'category', label: 'Category', required: true, placeholder: 'e.g. Womenswear / Evening' },
    { key: 'price', label: 'Price', required: true, placeholder: '$480.00' },
    { key: 'sku', label: 'SKU Code', required: true, placeholder: 'SKU-SLK-904' },
    { key: 'material', label: 'Material Specification', required: true, placeholder: '100% Mulberry Silk' },
    { key: 'confidence', label: 'AI Forecast Confidence (%)', type: 'number', required: true },
    { key: 'image', label: 'Image URL', placeholder: 'https://...' },
  ];

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (p: TrendingStyle, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingProduct(p);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this product?')) {
      onDeleteProduct(id);
    }
  };

  const handleSaveProduct = (formData: Record<string, any>) => {
    if (editingProduct) {
      onEditProduct({
        ...editingProduct,
        ...formData,
      } as TrendingStyle);
    } else {
      onAddProduct({
        name: formData.name || 'New Product',
        collection: formData.collection || 'FW24 Collection',
        category: formData.category || 'Apparel',
        price: formData.price || '$100.00',
        sku: formData.sku || `SKU-${Math.floor(Math.random() * 900 + 100)}`,
        material: formData.material || 'Standard Fiber',
        confidence: Number(formData.confidence) || 85,
        image: formData.image || 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500',
      });
    }
  };

  return (
    <div className="p-8 ai-gradient-bg min-h-[calc(100vh-4rem)] space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
        <div>
          <p className="text-xs font-mono-geist uppercase tracking-wider text-slate-400">
            Catalog &amp; Bill of Materials (BOM)
          </p>
          <h2 className="font-display text-3xl font-bold text-white">
            Product Management
          </h2>
        </div>

        <div className="flex items-center space-x-3">
          {/* Category Filters */}
          <div className="flex space-x-2 bg-[#1a1f2e] p-1.5 rounded-xl border border-slate-800">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono-geist font-semibold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#68fadd] text-[#00201a] shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Add Product Button */}
          <button
            onClick={handleOpenAddModal}
            className="px-4 py-2 bg-[#68fadd] text-[#00201a] rounded-xl font-mono-geist text-xs font-bold uppercase flex items-center space-x-1.5 hover:bg-[#52e8cb] transition-all cursor-pointer shadow-lg shadow-[#68fadd]/10"
          >
            <span className="material-symbols-outlined text-base">add</span>
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredProducts.map((p) => (
          <div
            key={p.id}
            onClick={() => onSelectProduct(p)}
            className="glass-card rounded-2xl overflow-hidden border border-slate-800 hover:border-[#68fadd]/40 hover:shadow-2xl transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="h-64 bg-[#151821] overflow-hidden relative">
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#131722]/90 backdrop-blur-md text-white text-[11px] font-mono-geist rounded-md font-bold border border-slate-700">
                {p.sku}
              </span>
              <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#68fadd] text-[#00201a] text-[11px] font-mono-geist rounded-md font-bold shadow-md">
                {p.confidence}% AI Forecast
              </span>
            </div>

            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] font-mono-geist font-bold uppercase text-slate-400">
                      {p.collection} • {p.category}
                    </p>
                    <h3 className="font-display text-lg font-bold text-white">
                      {p.name}
                    </h3>
                  </div>
                  <span className="font-display font-bold text-base text-[#68fadd]">
                    {p.price}
                  </span>
                </div>

                <div className="p-3 bg-[#1f2430] rounded-xl border border-slate-800 text-xs text-slate-300">
                  <span className="font-mono-geist font-semibold text-slate-200 block mb-0.5">
                    Material Specification:
                  </span>
                  {p.material}
                </div>
              </div>

              {/* Card Actions (Edit & Delete) */}
              <div className="pt-3 border-t border-slate-800 flex justify-between items-center space-x-2">
                <button
                  onClick={(e) => handleOpenEditModal(p, e)}
                  className="px-3 py-1.5 bg-[#252b3b] text-slate-200 hover:text-[#68fadd] hover:bg-[#2e364a] rounded-lg text-xs font-mono-geist font-semibold flex items-center space-x-1 transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">edit</span>
                  <span>Edit</span>
                </button>

                <button
                  onClick={(e) => handleDelete(p.id, e)}
                  className="px-3 py-1.5 bg-[#381619] text-[#ffb4ab] hover:bg-[#4a1c20] rounded-lg text-xs font-mono-geist font-semibold flex items-center space-x-1 transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">delete</span>
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CRUD Form Modal */}
      <CrudModal
        isOpen={isModalOpen}
        title={editingProduct ? `Edit Product: ${editingProduct.name}` : 'Add New Product'}
        fields={productFields}
        initialValues={editingProduct}
        onSave={handleSaveProduct}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
