import React, { useState } from 'react';
import { ProductionLine } from '../types';
import { CrudModal, FieldConfig } from './modals/CrudModal';

interface ProductionViewProps {
  productionLines: ProductionLine[];
  onAddLine: (p: Omit<ProductionLine, 'id'>) => void;
  onEditLine: (p: ProductionLine) => void;
  onDeleteLine: (id: string) => void;
}

export const ProductionView: React.FC<ProductionViewProps> = ({
  productionLines,
  onAddLine,
  onEditLine,
  onDeleteLine,
}) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingLine, setEditingLine] = useState<ProductionLine | null>(null);

  const fields: FieldConfig[] = [
    { key: 'facility', label: 'Facility Name', required: true },
    { key: 'location', label: 'Location / Country', required: true },
    { key: 'activeLooms', label: 'Active Looms Count', type: 'number', required: true },
    { key: 'totalCapacity', label: 'Total Capacity Looms', type: 'number', required: true },
    { key: 'currentOrder', label: 'Current Order Batch', required: true },
    { key: 'efficiency', label: 'Efficiency Rate (%)', type: 'number', required: true },
    { key: 'status', label: 'Operating Status', type: 'select', options: ['Operating', 'Maintenance', 'Calibrating'] },
  ];

  const handleOpenAdd = () => {
    setEditingLine(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (line: ProductionLine) => {
    setEditingLine(line);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this production facility record?')) {
      onDeleteLine(id);
    }
  };

  const handleSave = (formData: Record<string, any>) => {
    if (editingLine) {
      onEditLine({ ...editingLine, ...formData } as ProductionLine);
    } else {
      onAddLine({
        facility: formData.facility || 'New Weaving Hub',
        location: formData.location || 'India',
        activeLooms: Number(formData.activeLooms) || 20,
        totalCapacity: Number(formData.totalCapacity) || 25,
        currentOrder: formData.currentOrder || 'Standard Weave Batch',
        efficiency: Number(formData.efficiency) || 92.5,
        status: formData.status || 'Operating',
      });
    }
  };

  return (
    <div className="p-8 ai-gradient-bg min-h-[calc(100vh-4rem)] space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <p className="text-xs font-mono-geist font-bold uppercase tracking-wider text-slate-500">
            Loom Sequences &amp; Machine Telemetry
          </p>
          <h2 className="font-display text-3xl font-extrabold text-slate-900">
            Global Production Operations
          </h2>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-mono-geist text-xs font-bold uppercase flex items-center space-x-1.5 transition-all cursor-pointer shadow-md shadow-indigo-500/20"
        >
          <span className="material-symbols-outlined text-base">add</span>
          <span>Add Facility</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {productionLines.map((line) => (
          <div key={line.id} className="glass-card rounded-2xl p-6 border border-slate-200/80 space-y-4 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono-geist uppercase font-bold text-slate-500">
                  {line.location} Facility
                </span>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {line.facility}
                </h3>
              </div>
              <span className={`px-2.5 py-1 text-xs font-mono-geist font-bold rounded-lg border ${
                line.status === 'Operating'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-rose-50 text-rose-700 border-rose-200'
              }`}>
                {line.status}
              </span>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
              <span className="text-[10px] font-mono-geist uppercase font-bold text-slate-500">
                Current Loom Batch
              </span>
              <p className="text-xs font-bold text-slate-900">
                {line.currentOrder}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs font-mono-geist">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                <span className="text-slate-500 text-[10px] font-bold uppercase block">Active Looms</span>
                <span className="font-bold text-slate-900 text-base">
                  {line.activeLooms} / {line.totalCapacity}
                </span>
              </div>

              <div className="p-3 bg-indigo-50/60 rounded-xl border border-indigo-100">
                <span className="text-indigo-600 text-[10px] font-bold uppercase block">Efficiency Rate</span>
                <span className="font-extrabold text-indigo-700 text-base">
                  {line.efficiency}%
                </span>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-2 border-t border-slate-200/80">
              <button
                onClick={() => handleOpenEdit(line)}
                className="px-3 py-1.5 bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg text-xs font-mono-geist font-bold transition-colors cursor-pointer"
              >
                Edit Facility
              </button>
              <button
                onClick={() => handleDelete(line.id)}
                className="px-3 py-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-lg text-xs font-mono-geist font-bold transition-colors cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <CrudModal
        isOpen={isModalOpen}
        title={editingLine ? `Edit ${editingLine.facility}` : 'Add Production Facility'}
        fields={fields}
        initialValues={editingLine}
        onSave={handleSave}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
