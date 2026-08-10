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
    <div className="fixed inset-0 z-50 flex justify-end animate-fade-in">
      {/* Backdrop overlay */}
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs cursor-pointer" onClick={onClose} />

      {/* Slide-over Drawer Panel */}
      <div className="bg-white border-l border-slate-200 w-full max-w-md h-screen fixed top-0 right-0 shadow-2xl flex flex-col z-10 animate-drawer-slide-in">
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50/90 shrink-0">
          <div className="flex items-center space-x-2.5">
            <span className="material-symbols-outlined text-indigo-600 text-xl">edit_note</span>
            <h3 className="font-display font-bold text-lg text-slate-900">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1 font-mono-geist text-xs">
          {fields.map((field) => (
            <div key={field.key} className="space-y-1">
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                {field.label} {field.required && <span className="text-indigo-600">*</span>}
              </label>

              {field.type === 'select' && field.options ? (
                <select
                  value={formData[field.key] ?? field.options[0]}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  className="w-full bg-white border border-slate-300 text-slate-900 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-colors"
                >
                  {field.options.map((opt) => (
                    <option key={opt} value={opt} className="bg-white text-slate-900">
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
                  className="w-full bg-white border border-slate-300 text-slate-900 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-colors"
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
                  className="w-full bg-white border border-slate-300 text-slate-900 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-colors"
                />
              )}
            </div>
          ))}

          {/* Action Footer */}
          <div className="pt-4 border-t border-slate-200 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition-all flex items-center space-x-1 shadow-md shadow-indigo-500/20 cursor-pointer"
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
