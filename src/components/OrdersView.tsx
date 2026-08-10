import React, { useState } from 'react';
import { CustomerOrder, BulkOrder, OrderTrackingItem } from '../types';
import { CrudModal, FieldConfig } from './modals/CrudModal';

interface OrdersProps {
  customerOrders: CustomerOrder[];
  bulkOrders: BulkOrder[];
  trackingItems: OrderTrackingItem[];
  onAddCustomerOrder: (o: Omit<CustomerOrder, 'id'>) => void;
  onEditCustomerOrder: (o: CustomerOrder) => void;
  onDeleteCustomerOrder: (id: string) => void;
  onAddBulkOrder: (b: Omit<BulkOrder, 'id'>) => void;
  onEditBulkOrder: (b: BulkOrder) => void;
  onDeleteBulkOrder: (id: string) => void;
  onAddTracking: (t: Omit<OrderTrackingItem, 'id'>) => void;
  onEditTracking: (t: OrderTrackingItem) => void;
  onDeleteTracking: (id: string) => void;
}

export const OrdersView: React.FC<OrdersProps> = ({
  customerOrders,
  bulkOrders,
  trackingItems,
  onAddCustomerOrder,
  onEditCustomerOrder,
  onDeleteCustomerOrder,
  onAddBulkOrder,
  onEditBulkOrder,
  onDeleteBulkOrder,
  onAddTracking,
  onEditTracking,
  onDeleteTracking,
}) => {
  const [activeTab, setActiveTab] = useState<'Customer Orders' | 'Bulk Orders' | 'Order Tracking'>('Customer Orders');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);

  // Field configurations
  const customerOrderFields: FieldConfig[] = [
    { key: 'client', label: 'Client / Fashion Brand', required: true },
    { key: 'items', label: 'Items Ordered', required: true, placeholder: '450 units Silk Wraps' },
    { key: 'volume', label: 'Volume / Value ($)', required: true, placeholder: '$216,000' },
    { key: 'status', label: 'Order Status', type: 'select', options: ['Processing', 'In Loom', 'Shipped', 'Delivered'] },
    { key: 'deliveryDate', label: 'Target Delivery Date', type: 'date', required: true },
  ];

  const bulkOrderFields: FieldConfig[] = [
    { key: 'buyer', label: 'Bulk Buyer Name', required: true },
    { key: 'fabricType', label: 'Fabric Type', required: true, placeholder: 'French Flax Linen' },
    { key: 'quantityMeters', label: 'Quantity (Meters)', type: 'number', required: true },
    { key: 'totalAmount', label: 'Total Amount ($)', required: true, placeholder: '$150,000' },
    { key: 'productionProgress', label: 'Weaving Progress (%)', type: 'number', required: true },
    { key: 'targetDate', label: 'Target Date', type: 'date', required: true },
    { key: 'status', label: 'Status', type: 'select', options: ['Queueing', 'Weaving', 'Finishing', 'Completed'] },
  ];

  const trackingFields: FieldConfig[] = [
    { key: 'orderId', label: 'Order Reference ID', required: true, placeholder: 'ORD-2024-8841' },
    { key: 'currentStage', label: 'Current Logistics Stage', required: true, placeholder: 'Air Freight to NYC' },
    { key: 'facility', label: 'Origin Facility', required: true },
    { key: 'carrier', label: 'Logistics Carrier', required: true, placeholder: 'DHL Global Forwarding' },
    { key: 'trackingNumber', label: 'Tracking Waybill Number', required: true },
    { key: 'estimatedArrival', label: 'Est Arrival Date', type: 'date', required: true },
    { key: 'status', label: 'Shipment Status', type: 'select', options: ['On Track', 'Delayed', 'Dispatched'] },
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
    if (window.confirm('Delete this order entry?')) {
      if (activeTab === 'Customer Orders') onDeleteCustomerOrder(id);
      else if (activeTab === 'Bulk Orders') onDeleteBulkOrder(id);
      else onDeleteTracking(id);
    }
  };

  const handleSave = (formData: Record<string, any>) => {
    if (activeTab === 'Customer Orders') {
      if (editingItem) {
        onEditCustomerOrder({ ...editingItem, ...formData });
      } else {
        onAddCustomerOrder({
          client: formData.client || 'Acne Studios',
          items: formData.items || '500 units Cashmere',
          volume: formData.volume || '$180,000',
          status: formData.status || 'Processing',
          deliveryDate: formData.deliveryDate || '2024-09-01',
          value: formData.volume || '$180,000',
        });
      }
    } else if (activeTab === 'Bulk Orders') {
      if (editingItem) {
        onEditBulkOrder({ ...editingItem, ...formData });
      } else {
        onAddBulkOrder({
          buyer: formData.buyer || 'Global Retail Corp',
          fabricType: formData.fabricType || 'Organic Linen',
          quantityMeters: Number(formData.quantityMeters) || 5000,
          totalAmount: formData.totalAmount || '$250,000',
          productionProgress: Number(formData.productionProgress) || 20,
          targetDate: formData.targetDate || '2024-09-15',
          status: formData.status || 'Queueing',
        });
      }
    } else {
      if (editingItem) {
        onEditTracking({ ...editingItem, ...formData });
      } else {
        onAddTracking({
          orderId: formData.orderId || 'ORD-2024-9900',
          currentStage: formData.currentStage || 'Customs Clearance',
          facility: formData.facility || 'Mumbai Port Hub',
          estimatedArrival: formData.estimatedArrival || '2024-08-20',
          carrier: formData.carrier || 'FedEx Cargo',
          trackingNumber: formData.trackingNumber || 'FDX-88492019',
          status: formData.status || 'On Track',
        });
      }
    }
  };

  const currentFields =
    activeTab === 'Customer Orders'
      ? customerOrderFields
      : activeTab === 'Bulk Orders'
      ? bulkOrderFields
      : trackingFields;

  return (
    <div className="p-8 ai-gradient-bg min-h-[calc(100vh-4rem)] space-y-6">
      {/* Header & Sub-Tabs */}
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
        <div>
          <p className="text-xs font-mono-geist font-bold uppercase tracking-wider text-slate-500">
            Fulfillment &amp; Bulk Commerce
          </p>
          <h2 className="font-display text-3xl font-extrabold text-slate-900">
            Order &amp; Shipping Management
          </h2>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex space-x-1.5 bg-slate-200/70 p-1.5 rounded-2xl border border-slate-300/80 shadow-inner">
            {(['Customer Orders', 'Bulk Orders', 'Order Tracking'] as const).map((tab) => (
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
            <span>Add Entry</span>
          </button>
        </div>
      </div>

      {/* Sub-Tab 1: Customer Orders */}
      {activeTab === 'Customer Orders' && (
        <div className="glass-card rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm">
          <table className="w-full text-left border-collapse font-mono-geist text-xs">
            <thead>
              <tr className="bg-slate-100/80 border-b border-slate-200 text-[11px] uppercase tracking-wider text-indigo-700 font-bold">
                <th className="p-4 pl-6">Order ID</th>
                <th className="p-4">Client</th>
                <th className="p-4">Items</th>
                <th className="p-4">Delivery Target</th>
                <th className="p-4">Status</th>
                <th className="p-4">Value</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60">
              {customerOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-slate-50 transition-colors text-slate-800">
                  <td className="p-4 pl-6 font-bold text-slate-900">{ord.id}</td>
                  <td className="p-4 font-bold text-slate-900">{ord.client}</td>
                  <td className="p-4 text-slate-600">{ord.items}</td>
                  <td className="p-4 text-slate-600">{ord.deliveryDate}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold border ${
                      ord.status === 'Delivered' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-sky-50 text-sky-700 border-sky-200'
                    }`}>
                      {ord.status}
                    </span>
                  </td>
                  <td className="p-4 font-extrabold text-indigo-600">{ord.volume}</td>
                  <td className="p-4 pr-6 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(ord)}
                      className="px-3 py-1 bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(ord.id)}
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

      {/* Sub-Tab 2: Bulk Orders */}
      {activeTab === 'Bulk Orders' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bulkOrders.map((bo) => (
            <div key={bo.id} className="glass-card rounded-2xl p-6 border border-slate-200/80 space-y-4 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono-geist uppercase font-bold text-slate-500">
                    Bulk Order #{bo.id}
                  </span>
                  <h3 className="font-display text-xl font-bold text-slate-900">{bo.buyer}</h3>
                </div>
                <span className="px-2.5 py-1 text-xs font-mono-geist font-bold rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {bo.status}
                </span>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 text-xs font-mono-geist space-y-2">
                <div className="flex justify-between text-slate-700 font-semibold">
                  <span>Fabric: {bo.fabricType}</span>
                  <span className="font-bold text-slate-900">{bo.quantityMeters.toLocaleString()} m</span>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] text-slate-500 font-bold mb-1">
                    <span>Weaving Progress:</span>
                    <span>{bo.productionProgress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 transition-all duration-500" style={{ width: `${bo.productionProgress}%` }} />
                  </div>
                </div>
                <div className="flex justify-between text-slate-700 pt-1 font-semibold">
                  <span>Target Date: {bo.targetDate}</span>
                  <span className="font-extrabold text-indigo-600">{bo.totalAmount}</span>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-200/80">
                <button
                  onClick={() => handleOpenEdit(bo)}
                  className="px-3 py-1.5 bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg text-xs font-mono-geist font-bold transition-colors cursor-pointer"
                >
                  Edit Bulk Order
                </button>
                <button
                  onClick={() => handleDelete(bo.id)}
                  className="px-3 py-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-lg text-xs font-mono-geist font-bold transition-colors cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Sub-Tab 3: Order Tracking */}
      {activeTab === 'Order Tracking' && (
        <div className="glass-card rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm">
          <table className="w-full text-left border-collapse font-mono-geist text-xs">
            <thead>
              <tr className="bg-slate-100/80 border-b border-slate-200 text-[11px] uppercase tracking-wider text-indigo-700 font-bold">
                <th className="p-4 pl-6">Tracking ID</th>
                <th className="p-4">Order Ref</th>
                <th className="p-4">Stage</th>
                <th className="p-4">Carrier</th>
                <th className="p-4">Waybill Number</th>
                <th className="p-4">Est Arrival</th>
                <th className="p-4">Status</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60">
              {trackingItems.map((tr) => (
                <tr key={tr.id} className="hover:bg-slate-50 transition-colors text-slate-800">
                  <td className="p-4 pl-6 font-bold text-slate-900">{tr.id}</td>
                  <td className="p-4 font-bold text-slate-900">{tr.orderId}</td>
                  <td className="p-4 text-slate-700">{tr.currentStage}</td>
                  <td className="p-4 text-slate-600">{tr.carrier}</td>
                  <td className="p-4 font-mono-geist text-slate-700 font-medium">{tr.trackingNumber}</td>
                  <td className="p-4 text-slate-600">{tr.estimatedArrival}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold border ${
                      tr.status === 'On Track' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'
                    }`}>
                      {tr.status}
                    </span>
                  </td>
                  <td className="p-4 pr-6 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(tr)}
                      className="px-3 py-1 bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(tr.id)}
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
