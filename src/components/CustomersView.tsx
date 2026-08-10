import React, { useState } from 'react';
import { CustomerDetail, PurchaseHistoryItem, LoyaltyAccount } from '../types';
import { CrudModal, FieldConfig } from './modals/CrudModal';

interface CustomersProps {
  customers: CustomerDetail[];
  purchaseHistory: PurchaseHistoryItem[];
  loyaltyAccounts: LoyaltyAccount[];
  onAddCustomer: (c: Omit<CustomerDetail, 'id'>) => void;
  onEditCustomer: (c: CustomerDetail) => void;
  onDeleteCustomer: (id: string) => void;
  onAddPurchase: (p: Omit<PurchaseHistoryItem, 'id'>) => void;
  onEditPurchase: (p: PurchaseHistoryItem) => void;
  onDeletePurchase: (id: string) => void;
  onAddLoyalty: (l: Omit<LoyaltyAccount, 'id'>) => void;
  onEditLoyalty: (l: LoyaltyAccount) => void;
  onDeleteLoyalty: (id: string) => void;
}

export const CustomersView: React.FC<CustomersProps> = ({
  customers,
  purchaseHistory,
  loyaltyAccounts,
  onAddCustomer,
  onEditCustomer,
  onDeleteCustomer,
  onAddPurchase,
  onEditPurchase,
  onDeletePurchase,
  onAddLoyalty,
  onEditLoyalty,
  onDeleteLoyalty,
}) => {
  const [activeTab, setActiveTab] = useState<'Customer Details' | 'Purchase History' | 'Loyalty Points'>('Customer Details');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);

  // Field Configs
  const customerFields: FieldConfig[] = [
    { key: 'name', label: 'Brand / Customer Name', required: true },
    { key: 'hq', label: 'Headquarters Location', required: true, placeholder: 'Stockholm, Sweden' },
    { key: 'tier', label: 'Account Tier', type: 'select', options: ['Tier 1 Luxury', 'Tier 2 Premium', 'Tier 3 Commercial'] },
    { key: 'activeContract', label: 'Annual Contract Volume', required: true, placeholder: '$840,000 / yr' },
    { key: 'manager', label: 'Account Manager', required: true },
    { key: 'email', label: 'Contact Email', required: true, placeholder: 'contact@brand.com' },
  ];

  const purchaseFields: FieldConfig[] = [
    { key: 'customerName', label: 'Customer Name', required: true },
    { key: 'orderDate', label: 'Order Date', type: 'date', required: true },
    { key: 'itemSummary', label: 'Items Purchased', required: true, placeholder: '1,200 meters French Linen' },
    { key: 'amount', label: 'Purchase Amount ($)', required: true, placeholder: '$128,400' },
    { key: 'status', label: 'Payment Status', type: 'select', options: ['Completed', 'Pending', 'Refunded'] },
  ];

  const loyaltyFields: FieldConfig[] = [
    { key: 'customerName', label: 'Customer Name', required: true },
    { key: 'pointsBalance', label: 'Loyalty Points Balance', type: 'number', required: true },
    { key: 'tierStatus', label: 'Loyalty Tier Status', type: 'select', options: ['Silver', 'Gold', 'Platinum', 'VIP Diamond'] },
    { key: 'discountRate', label: 'Tier Discount Rate (%)', required: true, placeholder: '15%' },
    { key: 'lastActivity', label: 'Last Activity Date', type: 'date', required: true },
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
    if (window.confirm('Delete this customer entry?')) {
      if (activeTab === 'Customer Details') onDeleteCustomer(id);
      else if (activeTab === 'Purchase History') onDeletePurchase(id);
      else onDeleteLoyalty(id);
    }
  };

  const handleSave = (formData: Record<string, any>) => {
    if (activeTab === 'Customer Details') {
      if (editingItem) {
        onEditCustomer({ ...editingItem, ...formData });
      } else {
        onAddCustomer({
          name: formData.name || 'New Fashion Brand',
          hq: formData.hq || 'Paris, France',
          tier: formData.tier || 'Tier 2 Premium',
          activeContract: formData.activeContract || '$500,000 / yr',
          manager: formData.manager || 'Sarah Jenkins',
          email: formData.email || 'info@brand.com',
        });
      }
    } else if (activeTab === 'Purchase History') {
      if (editingItem) {
        onEditPurchase({ ...editingItem, ...formData });
      } else {
        onAddPurchase({
          customerId: 'CUST-100',
          customerName: formData.customerName || 'Totême Stockholm',
          orderDate: formData.orderDate || '2024-08-01',
          itemSummary: formData.itemSummary || 'Raw Mulberry Silk Batch',
          amount: formData.amount || '$95,000',
          status: formData.status || 'Completed',
        });
      }
    } else {
      if (editingItem) {
        onEditLoyalty({ ...editingItem, ...formData });
      } else {
        onAddLoyalty({
          customerName: formData.customerName || 'Khaite New York',
          pointsBalance: Number(formData.pointsBalance) || 25000,
          tierStatus: formData.tierStatus || 'VIP Diamond',
          discountRate: formData.discountRate || '15%',
          lastActivity: formData.lastActivity || '2024-08-05',
        });
      }
    }
  };

  const currentFields =
    activeTab === 'Customer Details'
      ? customerFields
      : activeTab === 'Purchase History'
      ? purchaseFields
      : loyaltyFields;

  return (
    <div className="p-8 ai-gradient-bg min-h-[calc(100vh-4rem)] space-y-6">
      {/* Header & Sub-Tabs */}
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
        <div>
          <p className="text-xs font-mono-geist font-bold uppercase tracking-wider text-slate-500">
            Fashion Brand Portfolio &amp; CRM
          </p>
          <h2 className="font-display text-3xl font-extrabold text-slate-900">
            Customer Management
          </h2>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex space-x-1.5 bg-slate-200/70 p-1.5 rounded-2xl border border-slate-300/80 shadow-inner">
            {(['Customer Details', 'Purchase History', 'Loyalty Points'] as const).map((tab) => (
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

      {/* Sub-Tab 1: Customer Details */}
      {activeTab === 'Customer Details' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {customers.map((c) => (
            <div key={c.id} className="glass-card rounded-2xl p-6 border border-slate-200/80 space-y-4 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono-geist uppercase font-bold text-slate-500">
                    {c.hq}
                  </span>
                  <h3 className="font-display text-xl font-bold text-slate-900">{c.name}</h3>
                </div>
                <span className="px-2.5 py-1 text-xs font-mono-geist font-bold rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {c.tier}
                </span>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 text-xs font-mono-geist flex justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 font-bold block">Annual Contract Volume:</span>
                  <span className="font-extrabold text-indigo-600">{c.activeContract}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 font-bold block">Account Manager:</span>
                  <span className="font-bold text-slate-900">{c.manager}</span>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-200/80">
                <button
                  onClick={() => handleOpenEdit(c)}
                  className="px-3 py-1.5 bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg text-xs font-mono-geist font-bold transition-colors cursor-pointer"
                >
                  Edit Account
                </button>
                <button
                  onClick={() => handleDelete(c.id)}
                  className="px-3 py-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-lg text-xs font-mono-geist font-bold transition-colors cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Sub-Tab 2: Purchase History */}
      {activeTab === 'Purchase History' && (
        <div className="glass-card rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm">
          <table className="w-full text-left border-collapse font-mono-geist text-xs">
            <thead>
              <tr className="bg-slate-100/80 border-b border-slate-200 text-[11px] uppercase tracking-wider text-indigo-700 font-bold">
                <th className="p-4 pl-6">Purchase ID</th>
                <th className="p-4">Customer Name</th>
                <th className="p-4">Order Date</th>
                <th className="p-4">Item Summary</th>
                <th className="p-4">Status</th>
                <th className="p-4">Amount</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60">
              {purchaseHistory.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors text-slate-800">
                  <td className="p-4 pl-6 font-bold text-slate-900">{p.id}</td>
                  <td className="p-4 font-bold text-slate-900">{p.customerName}</td>
                  <td className="p-4 text-slate-600">{p.orderDate}</td>
                  <td className="p-4 text-slate-700">{p.itemSummary}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold border ${
                      p.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="p-4 font-extrabold text-indigo-600">{p.amount}</td>
                  <td className="p-4 pr-6 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(p)}
                      className="px-3 py-1 bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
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

      {/* Sub-Tab 3: Loyalty Points */}
      {activeTab === 'Loyalty Points' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {loyaltyAccounts.map((l) => (
            <div key={l.id} className="glass-card rounded-2xl p-6 border border-slate-200/80 space-y-3 shadow-sm">
              <div className="flex justify-between items-start">
                <h3 className="font-display text-lg font-bold text-slate-900">{l.customerName}</h3>
                <span className="px-2.5 py-1 text-xs font-mono-geist font-bold rounded-lg bg-indigo-600 text-white">
                  {l.tierStatus}
                </span>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 text-center font-mono-geist">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Points Balance</span>
                <span className="text-2xl font-black text-indigo-600">{l.pointsBalance.toLocaleString()} pts</span>
                <span className="text-[11px] text-slate-600 font-medium block mt-1">Discount Rate: {l.discountRate}</span>
              </div>

              <div className="flex justify-between items-center text-[10px] font-mono-geist text-slate-500 font-medium pt-2 border-t border-slate-200/80">
                <span>Last Activity: {l.lastActivity}</span>
                <div className="space-x-2">
                  <button onClick={() => handleOpenEdit(l)} className="text-indigo-600 font-bold hover:underline cursor-pointer">Edit</button>
                  <span>•</span>
                  <button onClick={() => handleDelete(l.id)} className="text-rose-600 font-bold hover:underline cursor-pointer">Delete</button>
                </div>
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
