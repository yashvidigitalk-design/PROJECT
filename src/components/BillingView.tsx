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
          client: formData.client || 'Totême Stockholm',
          paymentMethod: formData.paymentMethod || 'Bank Transfer',
          amount: formData.amount || '$100,000.00',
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
          <p className="text-xs font-mono-geist font-bold uppercase tracking-wider text-slate-500">
            Invoicing &amp; Financial Ledger
          </p>
          <h2 className="font-display text-3xl font-extrabold text-slate-900">
            Billing &amp; GST Compliance
          </h2>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex space-x-1.5 bg-slate-200/70 p-1.5 rounded-2xl border border-slate-300/80 shadow-inner">
            {(['Invoice', 'Payments', 'GST', 'Reports'] as const).map((tab) => (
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

      {/* Sub-Tab 1: Invoices */}
      {activeTab === 'Invoice' && (
        <div className="glass-card rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm">
          <table className="w-full text-left border-collapse font-mono-geist text-xs">
            <thead>
              <tr className="bg-slate-100/80 border-b border-slate-200 text-[11px] uppercase tracking-wider text-indigo-700 font-bold">
                <th className="p-4 pl-6">Invoice Ref</th>
                <th className="p-4">Entity</th>
                <th className="p-4">Due Date</th>
                <th className="p-4">Status</th>
                <th className="p-4">Amount</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50 transition-colors text-slate-800">
                  <td className="p-4 pl-6 font-bold text-slate-900">{inv.inv}</td>
                  <td className="p-4 font-bold text-slate-900">{inv.client}</td>
                  <td className="p-4 text-slate-600">{inv.date}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold border ${
                      inv.status === 'Paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="p-4 font-extrabold text-indigo-600">{inv.amount}</td>
                  <td className="p-4 pr-6 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(inv)}
                      className="px-3 py-1 bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(inv.id)}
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

      {/* Sub-Tab 2: Payments */}
      {activeTab === 'Payments' && (
        <div className="glass-card rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm">
          <table className="w-full text-left border-collapse font-mono-geist text-xs">
            <thead>
              <tr className="bg-slate-100/80 border-b border-slate-200 text-[11px] uppercase tracking-wider text-indigo-700 font-bold">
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
            <tbody className="divide-y divide-slate-200/60">
              {payments.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors text-slate-800">
                  <td className="p-4 pl-6 font-bold text-slate-900">{p.paymentId}</td>
                  <td className="p-4 font-bold text-slate-900">{p.invoiceRef}</td>
                  <td className="p-4 text-slate-700">{p.client}</td>
                  <td className="p-4 text-slate-600">{p.paymentMethod}</td>
                  <td className="p-4 text-slate-600">{p.paymentDate}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold border ${
                      p.status === 'Success' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'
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

      {/* Sub-Tab 3: GST */}
      {activeTab === 'GST' && (
        <div className="glass-card rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm">
          <table className="w-full text-left border-collapse font-mono-geist text-xs">
            <thead>
              <tr className="bg-slate-100/80 border-b border-slate-200 text-[11px] uppercase tracking-wider text-indigo-700 font-bold">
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
            <tbody className="divide-y divide-slate-200/60">
              {gstItems.map((g) => (
                <tr key={g.id} className="hover:bg-slate-50 transition-colors text-slate-800">
                  <td className="p-4 pl-6 font-bold text-slate-900">{g.taxPeriod}</td>
                  <td className="p-4 font-bold text-slate-900">{g.hsnCode}</td>
                  <td className="p-4 font-extrabold text-indigo-600">{g.taxableValue}</td>
                  <td className="p-4 text-slate-600">{g.cgstAmount}</td>
                  <td className="p-4 text-slate-600">{g.sgstAmount}</td>
                  <td className="p-4 text-slate-600">{g.igstAmount}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold border ${
                      g.status === 'Filed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}>
                      {g.status}
                    </span>
                  </td>
                  <td className="p-4 pr-6 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(g)}
                      className="px-3 py-1 bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(g.id)}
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

      {/* Sub-Tab 4: Reports */}
      {activeTab === 'Reports' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reports.map((r) => (
            <div key={r.id} className="glass-card rounded-2xl p-6 border border-slate-200/80 space-y-3 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono-geist uppercase font-bold text-slate-500">
                    {r.category} Report • {r.generatedDate}
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-900">{r.reportName}</h3>
                </div>
                <span className="px-2.5 py-1 text-xs font-mono-geist font-bold rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {r.format} ({r.fileSize})
                </span>
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-200/80">
                <button
                  onClick={() => handleOpenEdit(r)}
                  className="px-3 py-1.5 bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg text-xs font-mono-geist font-bold transition-colors cursor-pointer"
                >
                  Edit Record
                </button>
                <button
                  onClick={() => handleDelete(r.id)}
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
