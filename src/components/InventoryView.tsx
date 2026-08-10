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
          <p className="text-xs font-mono-geist font-bold uppercase tracking-wider text-slate-500">
            Real-time Logistics &amp; Warehousing
          </p>
          <h2 className="font-display text-3xl font-extrabold text-slate-900">
            Inventory &amp; Stock Intelligence
          </h2>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex space-x-1.5 bg-slate-200/70 p-1.5 rounded-2xl border border-slate-300/80 shadow-inner">
            {(['Stock', 'Low Stock Alerts', 'Warehouse'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono-geist font-bold transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-indigo-600 text-white shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/80'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            onClick={handleOpenAdd}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-mono-geist text-xs font-bold uppercase flex items-center space-x-1.5 transition-all cursor-pointer shadow-md shadow-indigo-500/20"
          >
            <span className="material-symbols-outlined text-base">add</span>
            <span>Add Item</span>
          </button>
        </div>
      </div>

      {/* Sub-Tab 1: Stock Table */}
      {activeTab === 'Stock' && (
        <div className="glass-card rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm">
          <table className="w-full text-left border-collapse font-mono-geist text-xs">
            <thead>
              <tr className="bg-slate-100/80 border-b border-slate-200 text-[11px] uppercase tracking-wider text-indigo-700 font-bold">
                <th className="p-4 pl-6">SKU Code</th>
                <th className="p-4">Item Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">In Stock</th>
                <th className="p-4">Reorder Point</th>
                <th className="p-4">Warehouse Bay</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60">
              {stockItems.map((st) => (
                <tr key={st.id} className="hover:bg-slate-50 transition-colors text-slate-800">
                  <td className="p-4 pl-6 font-bold text-slate-900">{st.sku}</td>
                  <td className="p-4 font-bold text-slate-900">{st.itemName}</td>
                  <td className="p-4 text-slate-600">{st.category}</td>
                  <td className="p-4 font-extrabold text-indigo-600">{st.quantity.toLocaleString()} {st.unit}</td>
                  <td className="p-4 text-slate-600">{st.reorderLevel} {st.unit}</td>
                  <td className="p-4 text-slate-600">{st.warehouseLocation}</td>
                  <td className="p-4 pr-6 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(st)}
                      className="px-3 py-1 bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(st.id)}
                      className="px-3 py-1 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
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
            <div key={inv.id} className="glass-card rounded-2xl p-6 border border-slate-200/80 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold font-mono-geist border ${
                    inv.status === 'Critical' ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                  }`}>
                    {inv.status} Risk
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-900">{inv.material}</h3>
                </div>
                <p className="text-xs text-slate-500 font-mono-geist">
                  Stock: <strong className="text-slate-800">{inv.currentStock}</strong> | Burn: {inv.burnRate} | Supplier: {inv.supplier}
                </p>
              </div>

              <div className="flex items-center space-x-3 w-full md:w-auto">
                <div className="text-right font-mono-geist text-xs">
                  <span className="block font-bold text-rose-600">{inv.daysLeft} Days Remaining</span>
                  <span className="text-[10px] text-slate-500">Lead Time: {inv.leadTimeDays} days</span>
                </div>
                <button
                  onClick={() => onSelectInventory && onSelectInventory(inv)}
                  className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-mono-geist font-bold cursor-pointer transition-colors shadow-sm"
                >
                  Reorder
                </button>
                <button
                  onClick={() => handleOpenEdit(inv)}
                  className="px-3 py-1.5 bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg text-xs font-mono-geist font-bold transition-colors cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(inv.id)}
                  className="px-3 py-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-lg text-xs font-mono-geist font-bold transition-colors cursor-pointer"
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
            <div key={w.id} className="glass-card rounded-2xl p-6 border border-slate-200/80 space-y-4 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono-geist uppercase font-bold text-slate-500">
                    {w.location}
                  </span>
                  <h3 className="font-display text-xl font-bold text-slate-900">{w.name}</h3>
                </div>
                <span className="px-2.5 py-1 text-xs font-mono-geist font-bold rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {w.totalBays} Bays
                </span>
              </div>

              <div className="space-y-2 font-mono-geist text-xs">
                <div className="flex justify-between text-slate-700 font-semibold">
                  <span>Facility Usage:</span>
                  <span className="font-extrabold text-indigo-600">{w.capacityUsed}%</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600" style={{ width: `${w.capacityUsed}%` }} />
                </div>
                <p className="text-slate-500 pt-1 font-medium">Facility Director: {w.manager}</p>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-200/80">
                <button
                  onClick={() => handleOpenEdit(w)}
                  className="px-3 py-1.5 bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg text-xs font-mono-geist font-bold transition-colors cursor-pointer"
                >
                  Edit Warehouse
                </button>
                <button
                  onClick={() => handleDelete(w.id)}
                  className="px-3 py-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-lg text-xs font-mono-geist font-bold transition-colors cursor-pointer"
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
