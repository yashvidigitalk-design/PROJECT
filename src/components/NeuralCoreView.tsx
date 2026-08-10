import React, { useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { salesForecastData, aiRecommendations, trendingStyles, inventoryForecasts } from '../data/mockData';
import { TrendingStyle, InventoryAlert, AiPredictionItem } from '../types';
import { CrudModal, FieldConfig } from './modals/CrudModal';

interface NeuralCoreViewProps {
  onRunDiagnostic: () => void;
  onOptimiseSupplyChain: () => void;
  onSelectProduct: (product: TrendingStyle) => void;
  onSelectInventory: (alert: InventoryAlert) => void;
  onViewCatalog: () => void;
}

export const NeuralCoreView: React.FC<NeuralCoreViewProps> = ({
  onRunDiagnostic,
  onOptimiseSupplyChain,
  onSelectProduct,
  onSelectInventory,
  onViewCatalog
}) => {
  const [activeSubTab, setActiveSubTab] = useState<
    'AI Sales Prediction' | 'AI Trending Colors & Styles' | 'AI Inventory Forecast' | 'AI Business Insights' | 'AI Report Generator'
  >('AI Sales Prediction');

  const [predictions, setPredictions] = useState<AiPredictionItem[]>([
    { id: 'PRED-001', metric: 'Silk Fabric Demand', predictedValue: '+28.4% YoY', confidenceScore: 94.2, trend: 'Upward', timeframe: 'Q4 2024', aiModel: 'LSTM Neural v4.2' },
    { id: 'PRED-002', metric: 'Egyptian Cotton Cost Surge', predictedValue: '+12.1% Price', confidenceScore: 89.5, trend: 'Upward', timeframe: 'Oct 2024', aiModel: 'Commodity Hedge AI' },
    { id: 'PRED-003', metric: 'French Linen Logistics Lag', predictedValue: '-4.2 Days Delay', confidenceScore: 91.0, trend: 'Downward', timeframe: 'Q3 2024', aiModel: 'Logistics Net' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingItem, setEditingItem] = useState<AiPredictionItem | null>(null);
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [generatedReportText, setGeneratedReportText] = useState<string | null>(null);

  const predictionFields: FieldConfig[] = [
    { key: 'metric', label: 'Prediction Metric / Subject', required: true, placeholder: 'Synthetic Polymer Demand' },
    { key: 'predictedValue', label: 'Predicted Outcome / Value', required: true, placeholder: '+18.5% Growth' },
    { key: 'confidenceScore', label: 'Confidence Score (%)', type: 'number', required: true },
    { key: 'trend', label: 'Trend Direction', type: 'select', options: ['Upward', 'Downward', 'Stable'] },
    { key: 'timeframe', label: 'Timeframe Horizon', required: true, placeholder: 'Q4 2024' },
    { key: 'aiModel', label: 'AI Model Engine', required: true, placeholder: 'Neural Net v4' },
  ];

  const handleOpenAdd = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p: AiPredictionItem) => {
    setEditingItem(p);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this AI prediction record?')) {
      setPredictions(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleSavePrediction = (formData: Record<string, any>) => {
    if (editingItem) {
      setPredictions(prev => prev.map(p => p.id === editingItem.id ? { ...editingItem, ...formData } as AiPredictionItem : p));
    } else {
      const newItem: AiPredictionItem = {
        id: `PRED-00${predictions.length + 1}`,
        metric: formData.metric || 'New AI Forecast',
        predictedValue: formData.predictedValue || '+15% Expected',
        confidenceScore: Number(formData.confidenceScore) || 90,
        trend: formData.trend || 'Upward',
        timeframe: formData.timeframe || 'Q4 2024',
        aiModel: formData.aiModel || 'Loom Neural Core',
      };
      setPredictions(prev => [newItem, ...prev]);
    }
  };

  const handleGenerateAiReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPrompt.trim()) return;
    setGeneratedReportText(
      `AI EXECUTIVE SUMMARY REPORT:\nTopic: "${customPrompt}"\n\n1. Demand Dynamics: High demand projected (+24.5%) across luxury Mulberry Silk and Grade-A Cashmere.\n2. Supply Chain Risks: Recommended early procurement buffer for Nile Cotton before Q4 surge.\n3. ESG Sustainability: Carbon intensity reduced to 1.8 kg CO2e/meter with 98.4% efficiency in Biella Mills.`
    );
  };

  return (
    <div className="p-8 ai-gradient-bg min-h-[calc(100vh-4rem)] space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
        <div>
          <nav className="flex items-center space-x-2 text-slate-500 font-mono-geist text-xs uppercase tracking-wider mb-1 font-bold">
            <span>Platform</span>
            <span className="material-symbols-outlined text-sm text-slate-400">chevron_right</span>
            <span className="text-indigo-600 font-bold">Neural Engine</span>
          </nav>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            AI Business Intelligence Suite
          </h2>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onRunDiagnostic}
            className="px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl font-mono-geist text-xs uppercase tracking-wider font-bold flex items-center space-x-2 transition-transform hover:scale-105 shadow-md shadow-indigo-500/20 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">bolt</span>
            <span>Run Neural Diagnostic</span>
          </button>
        </div>
      </div>

      {/* Sub-Navigation Tabs for AI Features */}
      <div className="flex overflow-x-auto space-x-2 bg-slate-200/70 p-1.5 rounded-2xl border border-slate-300/80 font-mono-geist text-xs shadow-inner">
        {(
          [
            'AI Sales Prediction',
            'AI Trending Colors & Styles',
            'AI Inventory Forecast',
            'AI Business Insights',
            'AI Report Generator',
          ] as const
        ).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveSubTab(tab)}
            className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer font-bold whitespace-nowrap ${
              activeSubTab === tab
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/80'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab 1: AI Sales Prediction */}
      {activeSubTab === 'AI Sales Prediction' && (
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-slate-200/80 space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900">Weekly Sales &amp; Production Forecast</h3>
                <p className="text-xs text-slate-500 font-mono-geist font-medium">Deep Learning LSTM curve analysis</p>
              </div>
              <button
                onClick={handleOpenAdd}
                className="px-3.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-xl text-xs font-mono-geist font-bold flex items-center space-x-1.5 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">add</span>
                <span>Add AI Prediction Record</span>
              </button>
            </div>

            <div className="h-72 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={salesForecastData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="week" stroke="#64748b" tick={{ fontSize: 11, fill: '#64748b' }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 11, fill: '#64748b' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#6366f1', borderRadius: '12px', color: '#0f172a', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                  <Line type="monotone" dataKey="actual" name="Actual Sales" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="forecasted" name="AI Forecast" stroke="#059669" strokeWidth={3} strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Predictions Table with CRUD */}
          <div className="glass-card rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm">
            <table className="w-full text-left border-collapse font-mono-geist text-xs">
              <thead>
                <tr className="bg-slate-100/80 border-b border-slate-200 text-[11px] uppercase tracking-wider text-indigo-700 font-bold">
                  <th className="p-4 pl-6">Prediction ID</th>
                  <th className="p-4">Metric</th>
                  <th className="p-4">Predicted Outcome</th>
                  <th className="p-4">Confidence</th>
                  <th className="p-4">Trend</th>
                  <th className="p-4">Timeframe</th>
                  <th className="p-4">AI Model</th>
                  <th className="p-4 pr-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60">
                {predictions.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 transition-colors text-slate-800">
                    <td className="p-4 pl-6 font-bold text-slate-900">{p.id}</td>
                    <td className="p-4 font-bold text-slate-800">{p.metric}</td>
                    <td className="p-4 font-extrabold text-indigo-600">{p.predictedValue}</td>
                    <td className="p-4 text-slate-600 font-semibold">{p.confidenceScore}%</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold border ${
                        p.trend === 'Upward' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'
                      }`}>
                        {p.trend}
                      </span>
                    </td>
                    <td className="p-4 text-slate-500 font-medium">{p.timeframe}</td>
                    <td className="p-4 text-slate-500 font-medium">{p.aiModel}</td>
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
        </div>
      )}

      {/* Tab 2: AI Trending Colors & Styles */}
      {activeSubTab === 'AI Trending Colors & Styles' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trendingStyles.map((style) => (
              <div key={style.id} className="glass-card rounded-2xl overflow-hidden border border-slate-200/80 p-5 space-y-3 shadow-sm hover:shadow-md transition-all">
                <img src={style.image} alt={style.name} className="w-full h-48 object-cover rounded-xl shadow-xs" />
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono-geist text-slate-500 font-bold uppercase">{style.collection}</span>
                    <h4 className="font-display font-bold text-slate-900">{style.name}</h4>
                  </div>
                  <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold font-mono-geist text-xs rounded-lg">
                    {style.confidence}% Match
                  </span>
                </div>
                <p className="text-xs text-slate-600 font-mono-geist">{style.material}</p>
                <button
                  onClick={() => onSelectProduct(style)}
                  className="w-full py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-mono-geist font-bold text-xs rounded-xl uppercase border border-indigo-200 transition-colors cursor-pointer"
                >
                  Inspect Pattern &amp; BOM
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: AI Inventory Forecast */}
      {activeSubTab === 'AI Inventory Forecast' && (
        <div className="space-y-4">
          {inventoryForecasts.map((alert) => (
            <div key={alert.id} className="glass-card rounded-2xl p-6 border border-slate-200/80 flex justify-between items-center shadow-sm">
              <div>
                <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold font-mono-geist border ${
                  alert.status === 'Critical' ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                }`}>
                  {alert.status} Risk Level
                </span>
                <h3 className="font-display text-lg font-bold text-slate-900 mt-2">{alert.material}</h3>
                <p className="text-xs text-slate-500 font-mono-geist mt-0.5">Current Stock: {alert.currentStock} | Burn Rate: {alert.burnRate}</p>
              </div>
              <button
                onClick={() => onSelectInventory(alert)}
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold font-mono-geist text-xs rounded-xl shadow-sm transition-colors cursor-pointer"
              >
                Auto-Procure Buffer
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: AI Business Insights */}
      {activeSubTab === 'AI Business Insights' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {aiRecommendations.map((rec) => (
            <div key={rec.id} className="glass-card rounded-2xl p-6 border border-slate-200/80 space-y-4 shadow-sm">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono-geist font-extrabold text-indigo-600 uppercase">{rec.type}</span>
                <span className="px-2.5 py-1 text-xs font-mono-geist font-bold rounded-lg bg-indigo-100 text-indigo-800">{rec.impact}</span>
              </div>
              <h4 className="font-display font-bold text-lg text-slate-900">{rec.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed font-mono-geist">{rec.description}</p>
              <button
                onClick={onOptimiseSupplyChain}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs font-mono-geist uppercase rounded-xl shadow-md transition-colors cursor-pointer"
              >
                {rec.actionText}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Tab 5: AI Report Generator */}
      {activeSubTab === 'AI Report Generator' && (
        <div className="glass-card rounded-2xl p-8 border border-slate-200/80 space-y-6 shadow-sm">
          <div>
            <h3 className="font-display text-2xl font-bold text-slate-900">Neural Executive Report Generator</h3>
            <p className="text-xs text-slate-500 font-mono-geist mt-1 font-medium">Prompt our LLM model for customized ERP insights and compliance summaries</p>
          </div>

          <form onSubmit={handleGenerateAiReport} className="space-y-4 font-mono-geist">
            <textarea
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="e.g. Generate Q4 Silk & Linen procurement risk analysis with margin impact..."
              rows={3}
              className="w-full bg-white border border-slate-300 text-slate-900 rounded-xl p-4 text-xs focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 shadow-inner"
            />
            <button
              type="submit"
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl flex items-center space-x-2 shadow-md cursor-pointer transition-colors"
            >
              <span className="material-symbols-outlined text-base">auto_awesome</span>
              <span>Generate AI Report</span>
            </button>
          </form>

          {generatedReportText && (
            <div className="p-6 bg-indigo-50/60 border border-indigo-200 rounded-xl space-y-2 font-mono-geist text-xs whitespace-pre-line text-slate-800 shadow-2xs">
              <div className="flex justify-between items-center border-b border-indigo-200/80 pb-2">
                <span className="font-bold text-indigo-700 flex items-center space-x-1">
                  <span className="material-symbols-outlined text-sm">verified</span>
                  <span>Generated AI ERP Report</span>
                </span>
                <span className="text-[10px] text-slate-500 font-semibold">Confidence: 96.8%</span>
              </div>
              <p className="leading-relaxed">{generatedReportText}</p>
            </div>
          )}
        </div>
      )}

      {/* CRUD Modal for Predictions */}
      <CrudModal
        isOpen={isModalOpen}
        title={editingItem ? 'Edit AI Prediction' : 'Add New AI Prediction'}
        fields={predictionFields}
        initialValues={editingItem}
        onSave={handleSavePrediction}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
