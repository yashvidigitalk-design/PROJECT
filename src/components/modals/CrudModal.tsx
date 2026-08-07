import React, { useState, useEffect } from 'react';

export interface FieldConfig {
  key: string;
  label: string;
  type?: 'text' | 'number' | 'select' | 'textarea' | 'date';
  options?: string[];
  placeholder?: string;
  required?: boolean;
}

interface CrudModalProps {
  isOpen: boolean;
  title: string;
  fields: FieldConfig[];
  initialValues?: Record<string, any> | null;
  onSave: (formData: Record<string, any>) => void;
  onClose: () => void;
}

export const CrudModal: React.FC<CrudModalProps> = ({
  isOpen,
  title,
  fields,
  initialValues,
  onSave,
  onClose,
}) => {
  const [formData, setFormData] = useState<Record<string, any>>({});

  useEffect(() => {
    if (initialValues) {
      setFormData(initialValues);
    } else {
      const defaultState: Record<string, any> = {};
      fields.forEach((f) => {
        defaultState[f.key] = f.type === 'number' ? 0 : f.options ? f.options[0] : '';
      });
      setFormData(defaultState);
    }
  }, [initialValues, fields, isOpen]);

  if (!isOpen) return null;

  const handleChange = (key: string, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#161a24] border border-[#68fadd]/30 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-[#1a1f2e]">
          <div className="flex items-center space-x-2">
            <span className="material-symbols-outlined text-[#68fadd] text-xl">edit_note</span>
            <h3 className="font-display font-bold text-lg text-white">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1 font-mono-geist text-xs">
          {fields.map((field) => (
            <div key={field.key} className="space-y-1.5">
              <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
                {field.label} {field.required && <span className="text-[#68fadd]">*</span>}
              </label>

              {field.type === 'select' && field.options ? (
                <select
                  value={formData[field.key] ?? field.options[0]}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  className="w-full bg-[#1f2535] border border-slate-700 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#68fadd] transition-colors"
                >
                  {field.options.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#1a1f2e] text-white">
                      {opt}
                    </option>
                  ))}
                </select>
              ) : field.type === 'textarea' ? (
                <textarea
                  value={formData[field.key] ?? ''}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  rows={3}
                  placeholder={field.placeholder || ''}
                  className="w-full bg-[#1f2535] border border-slate-700 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#68fadd] transition-colors"
                />
              ) : (
                <input
                  type={field.type || 'text'}
                  value={formData[field.key] ?? ''}
                  onChange={(e) =>
                    handleChange(field.key, field.type === 'number' ? Number(e.target.value) : e.target.value)
                  }
                  placeholder={field.placeholder || ''}
                  required={field.required}
                  className="w-full bg-[#1f2535] border border-slate-700 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#68fadd] transition-colors"
                />
              )}
            </div>
          ))}

          {/* Action Footer */}
          <div className="pt-4 border-t border-slate-800 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg text-xs font-semibold hover:bg-slate-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#68fadd] text-[#00201a] font-bold rounded-lg text-xs hover:bg-[#52e8cb] transition-all flex items-center space-x-1 shadow-lg shadow-[#68fadd]/10"
            >
              <span className="material-symbols-outlined text-base">check</span>
              <span>{initialValues ? 'Save Changes' : 'Create Item'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
