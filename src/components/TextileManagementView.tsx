import React, { useState } from 'react';
import { FabricItem, RawMaterial, Supplier } from '../types';
import { CrudModal, FieldConfig } from './modals/CrudModal';

interface TextileManagementProps {
  fabrics: FabricItem[];
  rawMaterials: RawMaterial[];
  suppliers: Supplier[];
  onAddFabric: (item: Omit<FabricItem, 'id'>) => void;
  onEditFabric: (item: FabricItem) => void;
  onDeleteFabric: (id: string) => void;
  onAddRawMaterial: (item: Omit<RawMaterial, 'id'>) => void;
  onEditRawMaterial: (item: RawMaterial) => void;
  onDeleteRawMaterial: (id: string) => void;
  onAddSupplier: (item: Omit<Supplier, 'id'>) => void;
  onEditSupplier: (item: Supplier) => void;
  onDeleteSupplier: (id: string) => void;
}

export const TextileManagementView: React.FC<TextileManagementProps> = ({
  fabrics,
  rawMaterials,
  suppliers,
  onAddFabric,
  onEditFabric,
  onDeleteFabric,
  onAddRawMaterial,
  onEditRawMaterial,
  onDeleteRawMaterial,
  onAddSupplier,
  onEditSupplier,
  onDeleteSupplier,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'Fabric Inventory' | 'Raw Materials' | 'Suppliers'>('Fabric Inventory');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);

  // Field configurations for CRUD form modal
  const fabricFields: FieldConfig[] = [
    { key: 'name', label: 'Fabric Name', required: true },
    { key: 'composition', label: 'Composition', required: true },
    { key: 'gsm', label: 'GSM (g/m²)', type: 'number', required: true },
    { key: 'color', label: 'Color / Dye', required: true },
    { key: 'stockMeters', label: 'Stock (Meters)', type: 'number', required: true },
    { key: 'pricePerMeter', label: 'Price Per Meter', required: true, placeholder: '$14.50' },
    { key: 'origin', label: 'Country of Origin', required: true },
  ];

  const rawMaterialFields: FieldConfig[] = [
    { key: 'name', label: 'Material Name', required: true },
    { key: 'category', label: 'Category', type: 'select', options: ['Fiber', 'Yarn', 'Dye', 'Chemical', 'Packaging'] },
    { key: 'quantityKg', label: 'Quantity (kg)', type: 'number', required: true },
    { key: 'supplier', label: 'Supplier Name', required: true },
    { key: 'unitPrice', label: 'Unit Price', required: true, placeholder: '$48.50/kg' },
    { key: 'status', label: 'Stock Status', type: 'select', options: ['In Stock', 'Low Stock', 'Critical'] },
  ];

  const supplierFields: FieldConfig[] = [
    { key: 'name', label: 'Supplier Company', required: true },
    { key: 'country', label: 'Country', required: true },
    { key: 'materialsProvided', label: 'Materials Provided', required: true },
    { key: 'contactPerson', label: 'Contact Person / Email', required: true },
    { key: 'rating', label: 'Rating (1-5 Stars)', type: 'number', required: true },
    { key: 'leadTimeDays', label: 'Lead Time (Days)', type: 'number', required: true },
  ];

  const handleOpenAdd = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      if (activeSubTab === 'Fabric Inventory') onDeleteFabric(id);
      else if (activeSubTab === 'Raw Materials') onDeleteRawMaterial(id);
      else onDeleteSupplier(id);
    }
  };

  const handleSave = (formData: Record<string, any>) => {
    if (activeSubTab === 'Fabric Inventory') {
      if (editingItem) {
        onEditFabric({ ...editingItem, ...formData });
      } else {
        onAddFabric({
          name: formData.name || 'New Fabric',
          composition: formData.composition || '100% Cotton',
          gsm: Number(formData.gsm) || 180,
          color: formData.color || 'Natural White',
          stockMeters: Number(formData.stockMeters) || 500,
          pricePerMeter: formData.pricePerMeter || '$12.00',
          origin: formData.origin || 'India',
        });
      }
    } else if (activeSubTab === 'Raw Materials') {
      if (editingItem) {
        onEditRawMaterial({ ...editingItem, ...formData });
      } else {
        onAddRawMaterial({
          name: formData.name || 'Raw Fiber Batch',
          category: formData.category || 'Yarn',
          quantityKg: Number(formData.quantityKg) || 200,
          supplier: formData.supplier || 'Global Fibers Corp',
          unitPrice: formData.unitPrice || '$30.00',
          status: formData.status || 'In Stock',
        });
      }
    } else {
      if (editingItem) {
        onEditSupplier({ ...editingItem, ...formData });
      } else {
        onAddSupplier({
          name: formData.name || 'Textile Partner Ltd',
          country: formData.country || 'Vietnam',
          materialsProvided: formData.materialsProvided || 'Organic Silk & Cotton',
          contactPerson: formData.contactPerson || 'sales@partner.com',
          rating: Number(formData.rating) || 5,
          leadTimeDays: Number(formData.leadTimeDays) || 10,
        });
      }
    }
  };

  const currentFields =
    activeSubTab === 'Fabric Inventory'
      ? fabricFields
      : activeSubTab === 'Raw Materials'
      ? rawMaterialFields
      : supplierFields;

  return (
    <div className="p-8 ai-gradient-bg min-h-[calc(100vh-4rem)] space-y-6">
      {/* Header & Sub-Navigation */}
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
        <div>
          <p className="text-xs font-mono-geist uppercase tracking-wider text-slate-400">
            Textile Management &amp; Fiber Sourcing
          </p>
          <h2 className="font-display text-3xl font-bold text-white">
            Textile Intelligence
          </h2>
        </div>

        <div className="flex items-center space-x-3">
          {/* Sub-tabs */}
          <div className="flex space-x-2 bg-[#1a1f2e] p-1.5 rounded-xl border border-slate-800">
            {(['Fabric Inventory', 'Raw Materials', 'Suppliers'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveSubTab(tab)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono-geist font-semibold transition-all cursor-pointer ${
                  activeSubTab === tab
                    ? 'bg-[#68fadd] text-[#00201a] shadow-xs font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            onClick={handleOpenAdd}
            className="px-4 py-2 bg-[#68fadd] text-[#00201a] rounded-xl font-mono-geist text-xs font-bold uppercase flex items-center space-x-1.5 hover:bg-[#52e8cb] transition-all cursor-pointer shadow-lg shadow-[#68fadd]/10"
          >
            <span className="material-symbols-outlined text-base">add</span>
            <span>Add {activeSubTab === 'Fabric Inventory' ? 'Fabric' : activeSubTab === 'Raw Materials' ? 'Material' : 'Supplier'}</span>
          </button>
        </div>
      </div>

      {/* Sub-Tab 1: Fabric Inventory Table */}
      {activeSubTab === 'Fabric Inventory' && (
        <div className="glass-card rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse font-mono-geist text-xs">
              <thead>
                <tr className="bg-[#181d29] border-b border-slate-800 text-[11px] uppercase tracking-wider text-[#68fadd]">
                  <th className="p-4 pl-6">Fabric ID</th>
                  <th className="p-4">Name</th>
                  <th className="p-4">Composition</th>
                  <th className="p-4">GSM</th>
                  <th className="p-4">Color</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4">Price / Meter</th>
                  <th className="p-4">Origin</th>
                  <th className="p-4 pr-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {fabrics.map((f) => (
                  <tr key={f.id} className="hover:bg-[#1a2130] transition-colors">
                    <td className="p-4 pl-6 font-bold text-white">{f.id}</td>
                    <td className="p-4 font-bold text-slate-200">{f.name}</td>
                    <td className="p-4 text-slate-400">{f.composition}</td>
                    <td className="p-4 text-slate-300">{f.gsm} GSM</td>
                    <td className="p-4 text-slate-300">{f.color || 'Natural'}</td>
                    <td className="p-4 font-bold text-[#68fadd]">{(f.stockMeters ?? f.stockKg ?? 0).toLocaleString()} m</td>
                    <td className="p-4 font-bold text-white">{f.pricePerMeter || f.pricePerKg || '$0.00'}</td>
                    <td className="p-4 text-slate-400">{f.origin}</td>
                    <td className="p-4 pr-6 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEdit(f)}
                        className="px-2.5 py-1 bg-[#252b3b] text-slate-300 hover:text-[#68fadd] rounded text-[11px] font-semibold"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(f.id)}
                        className="px-2.5 py-1 bg-[#381619] text-[#ffb4ab] hover:bg-[#4a1c20] rounded text-[11px] font-semibold"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Sub-Tab 2: Raw Materials Table */}
      {activeSubTab === 'Raw Materials' && (
        <div className="glass-card rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse font-mono-geist text-xs">
              <thead>
                <tr className="bg-[#181d29] border-b border-slate-800 text-[11px] uppercase tracking-wider text-[#68fadd]">
                  <th className="p-4 pl-6">Material ID</th>
                  <th className="p-4">Material Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Quantity (kg)</th>
                  <th className="p-4">Supplier</th>
                  <th className="p-4">Unit Price</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 pr-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {rawMaterials.map((rm) => (
                  <tr key={rm.id} className="hover:bg-[#1a2130] transition-colors">
                    <td className="p-4 pl-6 font-bold text-white">{rm.id}</td>
                    <td className="p-4 font-bold text-slate-200">{rm.name}</td>
                    <td className="p-4 text-slate-400">{rm.category}</td>
                    <td className="p-4 font-bold text-[#68fadd]">{rm.quantityKg.toLocaleString()} kg</td>
                    <td className="p-4 text-slate-300">{rm.supplier}</td>
                    <td className="p-4 font-bold text-white">{rm.unitPrice}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        rm.status === 'In Stock' ? 'bg-[#68fadd]/20 text-[#68fadd]' : 'bg-[#ba1a1a]/30 text-[#ffb4ab]'
                      }`}>
                        {rm.status}
                      </span>
                    </td>
                    <td className="p-4 pr-6 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEdit(rm)}
                        className="px-2.5 py-1 bg-[#252b3b] text-slate-300 hover:text-[#68fadd] rounded text-[11px] font-semibold"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(rm.id)}
                        className="px-2.5 py-1 bg-[#381619] text-[#ffb4ab] hover:bg-[#4a1c20] rounded text-[11px] font-semibold"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Sub-Tab 3: Suppliers Cards */}
      {activeSubTab === 'Suppliers' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {suppliers.map((sup) => (
            <div key={sup.id} className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono-geist uppercase font-bold text-slate-400">
                    {sup.country} • Supplier #{sup.id}
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">{sup.name}</h3>
                </div>
                <span className="px-2.5 py-1 text-xs font-mono-geist font-bold rounded bg-[#1a237e] text-[#68fadd]">
                  ★ {sup.rating} / 5.0
                </span>
              </div>

              <div className="p-3 bg-[#1f2430] rounded-xl border border-slate-800 text-xs space-y-1 font-mono-geist">
                <p className="text-slate-300"><span className="text-slate-400">Materials:</span> {sup.materialsProvided}</p>
                <p className="text-slate-300"><span className="text-slate-400">Contact:</span> {sup.contactPerson}</p>
                <p className="text-slate-300"><span className="text-slate-400">Avg Lead Time:</span> {sup.leadTimeDays} days</p>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-800">
                <button
                  onClick={() => handleOpenEdit(sup)}
                  className="px-3 py-1.5 bg-[#252b3b] text-slate-300 hover:text-[#68fadd] rounded text-xs font-mono-geist font-semibold"
                >
                  Edit Supplier
                </button>
                <button
                  onClick={() => handleDelete(sup.id)}
                  className="px-3 py-1.5 bg-[#381619] text-[#ffb4ab] hover:bg-[#4a1c20] rounded text-xs font-mono-geist font-semibold"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CRUD Form Modal */}
      <CrudModal
        isOpen={isModalOpen}
        title={editingItem ? `Edit ${activeSubTab}` : `Add New ${activeSubTab}`}
        fields={currentFields}
        initialValues={editingItem}
        onSave={handleSave}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
