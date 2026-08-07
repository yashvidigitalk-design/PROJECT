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
          <p className="text-xs font-mono-geist uppercase tracking-wider text-slate-400">
            Loom Sequences &amp; Machine Telemetry
          </p>
          <h2 className="font-display text-3xl font-bold text-white">
            Global Production Operations
          </h2>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2 bg-[#68fadd] text-[#00201a] rounded-xl font-mono-geist text-xs font-bold uppercase flex items-center space-x-1.5 hover:bg-[#52e8cb] transition-all cursor-pointer shadow-lg shadow-[#68fadd]/10"
        >
          <span className="material-symbols-outlined text-base">add</span>
          <span>Add Facility</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {productionLines.map((line) => (
          <div key={line.id} className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono-geist uppercase font-bold text-slate-400">
                  {line.location} Facility
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  {line.facility}
                </h3>
              </div>
              <span className={`px-2.5 py-1 text-xs font-mono-geist font-bold rounded-lg ${
                line.status === 'Operating'
                  ? 'bg-[#68fadd]/20 text-[#68fadd]'
                  : 'bg-[#ba1a1a]/30 text-[#ffb4ab]'
              }`}>
                {line.status}
              </span>
            </div>

            <div className="p-3.5 bg-[#1f2430] rounded-xl border border-slate-800 space-y-1">
              <span className="text-[10px] font-mono-geist uppercase font-bold text-slate-400">
                Current Loom Batch
              </span>
              <p className="text-xs font-bold text-white">
                {line.currentOrder}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs font-mono-geist">
              <div className="p-3 bg-[#1a202c] rounded-xl">
                <span className="text-slate-400 text-[10px] uppercase block">Active Looms</span>
                <span className="font-bold text-white text-base">
                  {line.activeLooms} / {line.totalCapacity}
                </span>
              </div>

              <div className="p-3 bg-[#1a202c] rounded-xl">
                <span className="text-slate-400 text-[10px] uppercase block">Efficiency Rate</span>
                <span className="font-bold text-[#68fadd] text-base">
                  {line.efficiency}%
                </span>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => handleOpenEdit(line)}
                className="px-3 py-1.5 bg-[#252b3b] text-slate-300 hover:text-[#68fadd] rounded text-xs font-mono-geist"
              >
                Edit Facility
              </button>
              <button
                onClick={() => handleDelete(line.id)}
                className="px-3 py-1.5 bg-[#381619] text-[#ffb4ab] rounded text-xs font-mono-geist"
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
