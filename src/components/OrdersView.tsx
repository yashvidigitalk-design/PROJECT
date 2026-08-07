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
          <p className="text-xs font-mono-geist uppercase tracking-wider text-slate-400">
            Fulfillment &amp; Bulk Commerce
          </p>
          <h2 className="font-display text-3xl font-bold text-white">
            Order &amp; Shipping Management
          </h2>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex space-x-2 bg-[#1a1f2e] p-1.5 rounded-xl border border-slate-800">
            {(['Customer Orders', 'Bulk Orders', 'Order Tracking'] as const).map((tab) => (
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
            <span>Add Entry</span>
          </button>
        </div>
      </div>

      {/* Sub-Tab 1: Customer Orders */}
      {activeTab === 'Customer Orders' && (
        <div className="glass-card rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
          <table className="w-full text-left border-collapse font-mono-geist text-xs">
            <thead>
              <tr className="bg-[#181d29] border-b border-slate-800 text-[11px] uppercase tracking-wider text-[#68fadd]">
                <th className="p-4 pl-6">Order ID</th>
                <th className="p-4">Client</th>
                <th className="p-4">Items</th>
                <th className="p-4">Delivery Target</th>
                <th className="p-4">Status</th>
                <th className="p-4">Value</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {customerOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-[#1a2130] transition-colors">
                  <td className="p-4 pl-6 font-bold text-white">{ord.id}</td>
                  <td className="p-4 font-bold text-slate-200">{ord.client}</td>
                  <td className="p-4 text-slate-300">{ord.items}</td>
                  <td className="p-4 text-slate-400">{ord.deliveryDate}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      ord.status === 'Delivered' ? 'bg-[#68fadd]/20 text-[#68fadd]' : 'bg-[#1a237e] text-slate-200'
                    }`}>
                      {ord.status}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-white">{ord.volume}</td>
                  <td className="p-4 pr-6 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(ord)}
                      className="px-2.5 py-1 bg-[#252b3b] text-slate-300 hover:text-[#68fadd] rounded text-[11px]"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(ord.id)}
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

      {/* Sub-Tab 2: Bulk Orders */}
      {activeTab === 'Bulk Orders' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bulkOrders.map((bo) => (
            <div key={bo.id} className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono-geist uppercase font-bold text-slate-400">
                    Bulk Order #{bo.id}
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">{bo.buyer}</h3>
                </div>
                <span className="px-2.5 py-1 text-xs font-mono-geist font-bold rounded bg-[#68fadd]/20 text-[#68fadd]">
                  {bo.status}
                </span>
              </div>

              <div className="p-3 bg-[#1f2430] rounded-xl border border-slate-800 text-xs font-mono-geist space-y-2">
                <div className="flex justify-between text-slate-300">
                  <span>Fabric: {bo.fabricType}</span>
                  <span className="font-bold text-white">{bo.quantityMeters.toLocaleString()} m</span>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                    <span>Weaving Progress:</span>
                    <span>{bo.productionProgress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-[#68fadd] transition-all duration-500" style={{ width: `${bo.productionProgress}%` }} />
                  </div>
                </div>
                <div className="flex justify-between text-slate-300 pt-1">
                  <span>Target Date: {bo.targetDate}</span>
                  <span className="font-bold text-[#68fadd]">{bo.totalAmount}</span>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-800">
                <button
                  onClick={() => handleOpenEdit(bo)}
                  className="px-3 py-1.5 bg-[#252b3b] text-slate-300 hover:text-[#68fadd] rounded text-xs font-mono-geist"
                >
                  Edit Bulk Order
                </button>
                <button
                  onClick={() => handleDelete(bo.id)}
                  className="px-3 py-1.5 bg-[#381619] text-[#ffb4ab] rounded text-xs font-mono-geist"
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
        <div className="glass-card rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
          <table className="w-full text-left border-collapse font-mono-geist text-xs">
            <thead>
              <tr className="bg-[#181d29] border-b border-slate-800 text-[11px] uppercase tracking-wider text-[#68fadd]">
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
            <tbody className="divide-y divide-slate-800/60">
              {trackingItems.map((tr) => (
                <tr key={tr.id} className="hover:bg-[#1a2130] transition-colors">
                  <td className="p-4 pl-6 font-bold text-white">{tr.id}</td>
                  <td className="p-4 font-bold text-slate-200">{tr.orderId}</td>
                  <td className="p-4 text-slate-300">{tr.currentStage}</td>
                  <td className="p-4 text-slate-400">{tr.carrier}</td>
                  <td className="p-4 font-mono-geist text-slate-300">{tr.trackingNumber}</td>
                  <td className="p-4 text-slate-400">{tr.estimatedArrival}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      tr.status === 'On Track' ? 'bg-[#68fadd]/20 text-[#68fadd]' : 'bg-[#ba1a1a]/30 text-[#ffb4ab]'
                    }`}>
                      {tr.status}
                    </span>
                  </td>
                  <td className="p-4 pr-6 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(tr)}
                      className="px-2.5 py-1 bg-[#252b3b] text-slate-300 hover:text-[#68fadd] rounded text-[11px]"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(tr.id)}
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
