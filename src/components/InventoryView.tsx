import React, { useState } from 'react';
import { StockItem, InventoryAlert, WarehouseItem } from '../types';
import { CrudModal, FieldConfig } from './modals/CrudModal';

interface InventoryProps {
  stockItems: StockItem[];
  inventoryAlerts: InventoryAlert[];
  warehouses: WarehouseItem[];
  onAddStock: (s: Omit<StockItem, 'id'>) => void;
  onEditStock: (s: StockItem) => void;
  onDeleteStock: (id: string) => void;
  onAddAlert: (a: Omit<InventoryAlert, 'id'>) => void;
  onEditAlert: (a: InventoryAlert) => void;
  onDeleteAlert: (id: string) => void;
  onAddWarehouse: (w: Omit<WarehouseItem, 'id'>) => void;
  onEditWarehouse: (w: WarehouseItem) => void;
  onDeleteWarehouse: (id: string) => void;
  onSelectInventory?: (inv: InventoryAlert) => void;
}

export const InventoryView: React.FC<InventoryProps> = ({
  stockItems,
  inventoryAlerts,
  warehouses,
  onAddStock,
  onEditStock,
  onDeleteStock,
  onAddAlert,
  onEditAlert,
  onDeleteAlert,
  onAddWarehouse,
  onEditWarehouse,
  onDeleteWarehouse,
  onSelectInventory,
}) => {
  const [activeTab, setActiveTab] = useState<'Stock' | 'Low Stock Alerts' | 'Warehouse'>('Stock');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);

  // Field Configs
  const stockFields: FieldConfig[] = [
    { key: 'sku', label: 'SKU Code', required: true, placeholder: 'SKU-TEX-101' },
    { key: 'itemName', label: 'Item Name', required: true },
    { key: 'category', label: 'Category', required: true },
    { key: 'quantity', label: 'Quantity', type: 'number', required: true },
    { key: 'unit', label: 'Unit of Measure', type: 'select', options: ['kg', 'meters', 'rolls', 'units', 'boxes'] },
    { key: 'reorderLevel', label: 'Reorder Level Threshold', type: 'number', required: true },
    { key: 'warehouseLocation', label: 'Warehouse Bay Location', required: true, placeholder: 'Mumbai Bay B-12' },
  ];

  const alertFields: FieldConfig[] = [
    { key: 'material', label: 'Material Name', required: true },
    { key: 'status', label: 'Risk Status', type: 'select', options: ['Critical', 'Low', 'Stable'] },
    { key: 'daysLeft', label: 'Days Stock Left', type: 'number', required: true },
    { key: 'currentStock', label: 'Current Stock Amount', required: true, placeholder: '1,240 kg' },
    { key: 'burnRate', label: 'Daily Burn Rate', required: true, placeholder: '+140 kg/day' },
    { key: 'progressPercentage', label: 'Stock Capacity %', type: 'number', required: true },
    { key: 'leadTimeDays', label: 'Lead Time (Days)', type: 'number', required: true },
    { key: 'supplier', label: 'Supplier Name & Location', required: true },
  ];

  const warehouseFields: FieldConfig[] = [
    { key: 'name', label: 'Warehouse Facility Name', required: true },
    { key: 'location', label: 'City & Country', required: true },
    { key: 'capacityUsed', label: 'Capacity Used (%)', type: 'number', required: true },
    { key: 'totalBays', label: 'Total Storage Bays', type: 'number', required: true },
    { key: 'manager', label: 'Warehouse Manager Name', required: true },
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
    if (window.confirm('Delete this inventory item?')) {
      if (activeTab === 'Stock') onDeleteStock(id);
      else if (activeTab === 'Low Stock Alerts') onDeleteAlert(id);
      else onDeleteWarehouse(id);
    }
  };

  const handleSave = (formData: Record<string, any>) => {
    if (activeTab === 'Stock') {
      if (editingItem) {
        onEditStock({ ...editingItem, ...formData });
      } else {
        onAddStock({
          sku: formData.sku || 'SKU-NEW-100',
          itemName: formData.itemName || 'New Material Item',
          category: formData.category || 'Textile Yarns',
          quantity: Number(formData.quantity) || 1000,
          unit: formData.unit || 'kg',
          reorderLevel: Number(formData.reorderLevel) || 200,
          warehouseLocation: formData.warehouseLocation || 'Bay A-01',
        });
      }
    } else if (activeTab === 'Low Stock Alerts') {
      if (editingItem) {
        onEditAlert({ ...editingItem, ...formData });
      } else {
        onAddAlert({
          material: formData.material || 'Organic Fiber',
          status: formData.status || 'Low',
          daysLeft: Number(formData.daysLeft) || 10,
          currentStock: formData.currentStock || '500 kg',
          burnRate: formData.burnRate || '+50 kg/day',
          progressPercentage: Number(formData.progressPercentage) || 30,
          leadTimeDays: Number(formData.leadTimeDays) || 7,
          supplier: formData.supplier || 'Global Supplier',
        });
      }
    } else {
      if (editingItem) {
        onEditWarehouse({ ...editingItem, ...formData });
      } else {
        onAddWarehouse({
          name: formData.name || 'New Logistics Hub',
          location: formData.location || 'Singapore',
          capacityUsed: Number(formData.capacityUsed) || 50,
          totalBays: Number(formData.totalBays) || 100,
          manager: formData.manager || 'Alex Chen',
          temperatureControlled: true,
        });
      }
    }
  };

  const currentFields =
    activeTab === 'Stock'
      ? stockFields
      : activeTab === 'Low Stock Alerts'
      ? alertFields
      : warehouseFields;

  return (
    <div className="p-8 ai-gradient-bg min-h-[calc(100vh-4rem)] space-y-6">
      {/* Header & Sub-Tabs */}
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
        <div>
          <p className="text-xs font-mono-geist uppercase tracking-wider text-slate-400">
            Real-time Logistics &amp; Warehousing
          </p>
          <h2 className="font-display text-3xl font-bold text-white">
            Inventory &amp; Stock Intelligence
          </h2>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex space-x-2 bg-[#1a1f2e] p-1.5 rounded-xl border border-slate-800">
            {(['Stock', 'Low Stock Alerts', 'Warehouse'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono-geist font-semibold transition-all cursor-pointer ${
                  activeTab === tab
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
            <span>Add Item</span>
          </button>
        </div>
      </div>

      {/* Sub-Tab 1: Stock Table */}
      {activeTab === 'Stock' && (
        <div className="glass-card rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
          <table className="w-full text-left border-collapse font-mono-geist text-xs">
            <thead>
              <tr className="bg-[#181d29] border-b border-slate-800 text-[11px] uppercase tracking-wider text-[#68fadd]">
                <th className="p-4 pl-6">SKU Code</th>
                <th className="p-4">Item Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">In Stock</th>
                <th className="p-4">Reorder Point</th>
                <th className="p-4">Warehouse Bay</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {stockItems.map((st) => (
                <tr key={st.id} className="hover:bg-[#1a2130] transition-colors">
                  <td className="p-4 pl-6 font-bold text-white">{st.sku}</td>
                  <td className="p-4 font-bold text-slate-200">{st.itemName}</td>
                  <td className="p-4 text-slate-400">{st.category}</td>
                  <td className="p-4 font-bold text-[#68fadd]">{st.quantity.toLocaleString()} {st.unit}</td>
                  <td className="p-4 text-slate-300">{st.reorderLevel} {st.unit}</td>
                  <td className="p-4 text-slate-400">{st.warehouseLocation}</td>
                  <td className="p-4 pr-6 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(st)}
                      className="px-2.5 py-1 bg-[#252b3b] text-slate-300 hover:text-[#68fadd] rounded text-[11px]"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(st.id)}
                      className="px-2.5 py-1 bg-[#381619] text-[#ffb4ab] rounded text-[11px]"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Sub-Tab 2: Low Stock Alerts */}
      {activeTab === 'Low Stock Alerts' && (
        <div className="space-y-4">
          {inventoryAlerts.map((inv) => (
            <div key={inv.id} className="glass-card rounded-2xl p-6 border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono-geist ${
                    inv.status === 'Critical' ? 'bg-[#ba1a1a]/30 text-[#ffb4ab]' : 'bg-[#68fadd]/20 text-[#68fadd]'
                  }`}>
                    {inv.status} Risk
                  </span>
                  <h3 className="font-display text-lg font-bold text-white">{inv.material}</h3>
                </div>
                <p className="text-xs text-slate-400 font-mono-geist">
                  Stock: <strong className="text-slate-200">{inv.currentStock}</strong> | Burn: {inv.burnRate} | Supplier: {inv.supplier}
                </p>
              </div>

              <div className="flex items-center space-x-3 w-full md:w-auto">
                <div className="text-right font-mono-geist text-xs">
                  <span className="block font-bold text-[#ffb4ab]">{inv.daysLeft} Days Remaining</span>
                  <span className="text-[10px] text-slate-400">Lead Time: {inv.leadTimeDays} days</span>
                </div>
                <button
                  onClick={() => onSelectInventory && onSelectInventory(inv)}
                  className="px-3 py-1.5 bg-[#1a237e] text-[#68fadd] hover:bg-[#252f9c] rounded-lg text-xs font-mono-geist font-bold"
                >
                  Reorder
                </button>
                <button
                  onClick={() => handleOpenEdit(inv)}
                  className="px-2.5 py-1.5 bg-[#252b3b] text-slate-300 hover:text-[#68fadd] rounded-lg text-xs font-mono-geist"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(inv.id)}
                  className="px-2.5 py-1.5 bg-[#381619] text-[#ffb4ab] rounded-lg text-xs font-mono-geist"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Sub-Tab 3: Warehouse Cards */}
      {activeTab === 'Warehouse' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {warehouses.map((w) => (
            <div key={w.id} className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono-geist uppercase font-bold text-slate-400">
                    {w.location}
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">{w.name}</h3>
                </div>
                <span className="px-2.5 py-1 text-xs font-mono-geist font-bold rounded bg-[#1a237e] text-[#68fadd]">
                  {w.totalBays} Bays
                </span>
              </div>

              <div className="space-y-2 font-mono-geist text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Facility Usage:</span>
                  <span className="font-bold text-[#68fadd]">{w.capacityUsed}%</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-[#68fadd]" style={{ width: `${w.capacityUsed}%` }} />
                </div>
                <p className="text-slate-400 pt-1">Facility Director: {w.manager}</p>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-800">
                <button
                  onClick={() => handleOpenEdit(w)}
                  className="px-3 py-1.5 bg-[#252b3b] text-slate-300 hover:text-[#68fadd] rounded text-xs font-mono-geist"
                >
                  Edit Warehouse
                </button>
                <button
                  onClick={() => handleDelete(w.id)}
                  className="px-3 py-1.5 bg-[#381619] text-[#ffb4ab] rounded text-xs font-mono-geist"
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
        title={editingItem ? `Edit ${activeTab}` : `Add New ${activeTab}`}
        fields={currentFields}
        initialValues={editingItem}
        onSave={handleSave}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
