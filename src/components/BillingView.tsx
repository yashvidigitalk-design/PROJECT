import React, { useState } from 'react';
import { InvoiceItem, PaymentItem, GstItem, ReportRecord } from '../types';
import { CrudModal, FieldConfig } from './modals/CrudModal';

interface BillingProps {
  invoices: InvoiceItem[];
  payments: PaymentItem[];
  gstItems: GstItem[];
  reports: ReportRecord[];
  onAddInvoice: (i: Omit<InvoiceItem, 'id'>) => void;
  onEditInvoice: (i: InvoiceItem) => void;
  onDeleteInvoice: (id: string) => void;
  onAddPayment: (p: Omit<PaymentItem, 'id'>) => void;
  onEditPayment: (p: PaymentItem) => void;
  onDeletePayment: (id: string) => void;
  onAddGst: (g: Omit<GstItem, 'id'>) => void;
  onEditGst: (g: GstItem) => void;
  onDeleteGst: (id: string) => void;
  onAddReport: (r: Omit<ReportRecord, 'id'>) => void;
  onEditReport: (r: ReportRecord) => void;
  onDeleteReport: (id: string) => void;
}

export const BillingView: React.FC<BillingProps> = ({
  invoices,
  payments,
  gstItems,
  reports,
  onAddInvoice,
  onEditInvoice,
  onDeleteInvoice,
  onAddPayment,
  onEditPayment,
  onDeletePayment,
  onAddGst,
  onEditGst,
  onDeleteGst,
  onAddReport,
  onEditReport,
  onDeleteReport,
}) => {
  const [activeTab, setActiveTab] = useState<'Invoice' | 'Payments' | 'GST' | 'Reports'>('Invoice');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);

  // Field Configs
  const invoiceFields: FieldConfig[] = [
    { key: 'inv', label: 'Invoice Reference', required: true, placeholder: 'INV-2024-005' },
    { key: 'client', label: 'Client / Entity Name', required: true },
    { key: 'amount', label: 'Total Invoice Amount ($)', required: true, placeholder: '$250,000.00' },
    { key: 'status', label: 'Invoice Status', type: 'select', options: ['Paid', 'Pending', 'In Process', 'Overdue'] },
    { key: 'date', label: 'Due Date', type: 'date', required: true },
  ];

  const paymentFields: FieldConfig[] = [
    { key: 'paymentId', label: 'Payment Receipt ID', required: true, placeholder: 'PAY-884102' },
    { key: 'invoiceRef', label: 'Invoice Reference', required: true, placeholder: 'INV-2024-001' },
    { key: 'client', label: 'Client Name', required: true },
    { key: 'paymentMethod', label: 'Payment Method', type: 'select', options: ['Bank Transfer', 'Letter of Credit', 'Crypto', 'Card'] },
    { key: 'amount', label: 'Paid Amount ($)', required: true, placeholder: '$216,000.00' },
    { key: 'paymentDate', label: 'Payment Date', type: 'date', required: true },
    { key: 'status', label: 'Transaction Status', type: 'select', options: ['Success', 'Processing', 'Failed'] },
  ];

  const gstFields: FieldConfig[] = [
    { key: 'taxPeriod', label: 'GST Tax Period', required: true, placeholder: 'July 2024' },
    { key: 'hsnCode', label: 'HSN / SAC Code', required: true, placeholder: 'HSN-5208 (Woven Cotton)' },
    { key: 'taxableValue', label: 'Taxable Turnover ($)', required: true, placeholder: '$1,840,000.00' },
    { key: 'cgstAmount', label: 'CGST Amount', required: true, placeholder: '$46,000.00' },
    { key: 'sgstAmount', label: 'SGST Amount', required: true, placeholder: '$46,000.00' },
    { key: 'igstAmount', label: 'IGST Amount', required: true, placeholder: '$92,000.00' },
    { key: 'status', label: 'Filing Status', type: 'select', options: ['Filed', 'Pending', 'Draft'] },
  ];

  const reportFields: FieldConfig[] = [
    { key: 'reportName', label: 'Financial Report Title', required: true },
    { key: 'category', label: 'Report Category', type: 'select', options: ['Financial', 'Inventory', 'Production', 'AI Forecast'] },
    { key: 'generatedDate', label: 'Generated Date', type: 'date', required: true },
    { key: 'format', label: 'Export Format', type: 'select', options: ['PDF', 'XLSX', 'JSON'] },
    { key: 'fileSize', label: 'File Size', required: true, placeholder: '2.4 MB' },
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
    if (window.confirm('Delete this billing record?')) {
      if (activeTab === 'Invoice') onDeleteInvoice(id);
      else if (activeTab === 'Payments') onDeletePayment(id);
      else if (activeTab === 'GST') onDeleteGst(id);
      else onDeleteReport(id);
    }
  };

  const handleSave = (formData: Record<string, any>) => {
    if (activeTab === 'Invoice') {
      if (editingItem) {
        onEditInvoice({ ...editingItem, ...formData });
      } else {
        onAddInvoice({
          inv: formData.inv || `INV-2024-00${invoices.length + 1}`,
          client: formData.client || 'Totême Stockholm',
          amount: formData.amount || '$150,000.00',
          status: formData.status || 'Pending',
          date: formData.date || '2024-08-15',
        });
      }
    } else if (activeTab === 'Payments') {
      if (editingItem) {
        onEditPayment({ ...editingItem, ...formData });
      } else {
        onAddPayment({
          paymentId: formData.paymentId || 'PAY-900100',
          invoiceRef: formData.invoiceRef || 'INV-2024-001',
          client: formData.client || 'Acne Studios',
          paymentMethod: formData.paymentMethod || 'Bank Transfer',
          amount: formData.amount || '$128,400.00',
          paymentDate: formData.paymentDate || '2024-08-05',
          status: formData.status || 'Success',
        });
      }
    } else if (activeTab === 'GST') {
      if (editingItem) {
        onEditGst({ ...editingItem, ...formData });
      } else {
        onAddGst({
          taxPeriod: formData.taxPeriod || 'August 2024',
          hsnCode: formData.hsnCode || 'HSN-5208',
          taxableValue: formData.taxableValue || '$1,200,000.00',
          cgstAmount: formData.cgstAmount || '$30,000.00',
          sgstAmount: formData.sgstAmount || '$30,000.00',
          igstAmount: formData.igstAmount || '$60,000.00',
          status: formData.status || 'Draft',
        });
      }
    } else {
      if (editingItem) {
        onEditReport({ ...editingItem, ...formData });
      } else {
        onAddReport({
          reportName: formData.reportName || 'Quarterly Financial Ledger',
          category: formData.category || 'Financial',
          generatedDate: formData.generatedDate || '2024-08-07',
          format: formData.format || 'PDF',
          fileSize: formData.fileSize || '3.1 MB',
        });
      }
    }
  };

  const currentFields =
    activeTab === 'Invoice'
      ? invoiceFields
      : activeTab === 'Payments'
      ? paymentFields
      : activeTab === 'GST'
      ? gstFields
      : reportFields;

  return (
    <div className="p-8 ai-gradient-bg min-h-[calc(100vh-4rem)] space-y-6">
      {/* Header & Sub-Tabs */}
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
        <div>
          <p className="text-xs font-mono-geist uppercase tracking-wider text-slate-400">
            Invoicing &amp; Financial Ledger
          </p>
          <h2 className="font-display text-3xl font-bold text-white">
            Billing &amp; GST Compliance
          </h2>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex space-x-2 bg-[#1a1f2e] p-1.5 rounded-xl border border-slate-800">
            {(['Invoice', 'Payments', 'GST', 'Reports'] as const).map((tab) => (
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

      {/* Sub-Tab 1: Invoices */}
      {activeTab === 'Invoice' && (
        <div className="glass-card rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
          <table className="w-full text-left border-collapse font-mono-geist text-xs">
            <thead>
              <tr className="bg-[#181d29] border-b border-slate-800 text-[11px] uppercase tracking-wider text-[#68fadd]">
                <th className="p-4 pl-6">Invoice Ref</th>
                <th className="p-4">Entity</th>
                <th className="p-4">Due Date</th>
                <th className="p-4">Status</th>
                <th className="p-4">Amount</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-[#1a2130] transition-colors">
                  <td className="p-4 pl-6 font-bold text-white">{inv.inv}</td>
                  <td className="p-4 font-bold text-slate-200">{inv.client}</td>
                  <td className="p-4 text-slate-400">{inv.date}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      inv.status === 'Paid' ? 'bg-[#68fadd]/20 text-[#68fadd]' : 'bg-[#1a237e] text-slate-200'
                    }`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-white">{inv.amount}</td>
                  <td className="p-4 pr-6 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(inv)}
                      className="px-2.5 py-1 bg-[#252b3b] text-slate-300 hover:text-[#68fadd] rounded text-[11px]"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(inv.id)}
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

      {/* Sub-Tab 2: Payments */}
      {activeTab === 'Payments' && (
        <div className="glass-card rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
          <table className="w-full text-left border-collapse font-mono-geist text-xs">
            <thead>
              <tr className="bg-[#181d29] border-b border-slate-800 text-[11px] uppercase tracking-wider text-[#68fadd]">
                <th className="p-4 pl-6">Payment ID</th>
                <th className="p-4">Invoice Ref</th>
                <th className="p-4">Client</th>
                <th className="p-4">Method</th>
                <th className="p-4">Payment Date</th>
                <th className="p-4">Status</th>
                <th className="p-4">Amount</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {payments.map((p) => (
                <tr key={p.id} className="hover:bg-[#1a2130] transition-colors">
                  <td className="p-4 pl-6 font-bold text-white">{p.paymentId}</td>
                  <td className="p-4 font-bold text-slate-200">{p.invoiceRef}</td>
                  <td className="p-4 text-slate-300">{p.client}</td>
                  <td className="p-4 text-slate-400">{p.paymentMethod}</td>
                  <td className="p-4 text-slate-400">{p.paymentDate}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      p.status === 'Success' ? 'bg-[#68fadd]/20 text-[#68fadd]' : 'bg-[#ba1a1a]/30 text-[#ffb4ab]'
                    }`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-white">{p.amount}</td>
                  <td className="p-4 pr-6 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(p)}
                      className="px-2.5 py-1 bg-[#252b3b] text-slate-300 hover:text-[#68fadd] rounded text-[11px]"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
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

      {/* Sub-Tab 3: GST */}
      {activeTab === 'GST' && (
        <div className="glass-card rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
          <table className="w-full text-left border-collapse font-mono-geist text-xs">
            <thead>
              <tr className="bg-[#181d29] border-b border-slate-800 text-[11px] uppercase tracking-wider text-[#68fadd]">
                <th className="p-4 pl-6">Tax Period</th>
                <th className="p-4">HSN Code</th>
                <th className="p-4">Taxable Turnover</th>
                <th className="p-4">CGST</th>
                <th className="p-4">SGST</th>
                <th className="p-4">IGST</th>
                <th className="p-4">Status</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {gstItems.map((g) => (
                <tr key={g.id} className="hover:bg-[#1a2130] transition-colors">
                  <td className="p-4 pl-6 font-bold text-white">{g.taxPeriod}</td>
                  <td className="p-4 font-bold text-slate-200">{g.hsnCode}</td>
                  <td className="p-4 font-bold text-[#68fadd]">{g.taxableValue}</td>
                  <td className="p-4 text-slate-300">{g.cgstAmount}</td>
                  <td className="p-4 text-slate-300">{g.sgstAmount}</td>
                  <td className="p-4 text-slate-300">{g.igstAmount}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      g.status === 'Filed' ? 'bg-[#68fadd]/20 text-[#68fadd]' : 'bg-[#1a237e] text-slate-200'
                    }`}>
                      {g.status}
                    </span>
                  </td>
                  <td className="p-4 pr-6 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(g)}
                      className="px-2.5 py-1 bg-[#252b3b] text-slate-300 hover:text-[#68fadd] rounded text-[11px]"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(g.id)}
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

      {/* Sub-Tab 4: Reports */}
      {activeTab === 'Reports' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reports.map((r) => (
            <div key={r.id} className="glass-card rounded-2xl p-6 border border-slate-800 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono-geist uppercase font-bold text-slate-400">
                    {r.category} Report • {r.generatedDate}
                  </span>
                  <h3 className="font-display text-lg font-bold text-white">{r.reportName}</h3>
                </div>
                <span className="px-2.5 py-1 text-xs font-mono-geist font-bold rounded bg-[#68fadd]/20 text-[#68fadd]">
                  {r.format} ({r.fileSize})
                </span>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-800">
                <button
                  onClick={() => handleOpenEdit(r)}
                  className="px-3 py-1.5 bg-[#252b3b] text-slate-300 hover:text-[#68fadd] rounded text-xs font-mono-geist"
                >
                  Edit Record
                </button>
                <button
                  onClick={() => handleDelete(r.id)}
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
