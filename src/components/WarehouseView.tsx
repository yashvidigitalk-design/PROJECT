import React from 'react';

export const WarehouseView: React.FC = () => {
  const warehouses = [
    { name: 'Rotterdam Central Hub', country: 'Netherlands', temp: '21°C', humidity: '55%', capacity: '82%', climate: 'Optimal Silk / Wool Storage' },
    { name: 'Mumbai Express Bin #4', country: 'India', temp: '24°C', humidity: '60%', capacity: '91%', climate: 'Monitored Cotton Storage' },
    { name: 'Florence Luxury Textile Vault', country: 'Italy', temp: '19°C', humidity: '50%', capacity: '64%', climate: 'Climate-Controlled Cashmere' }
  ];

  return (
    <div className="p-8 ai-gradient-bg min-h-[calc(100vh-4rem)] space-y-6">
      <div>
        <p className="text-xs font-mono-geist uppercase tracking-wider text-slate-400">
          Environmental Sensors &amp; Climate Control
        </p>
        <h2 className="font-display text-3xl font-bold text-white">
          Regional Warehouses &amp; Climate Storage
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {warehouses.map((wh, idx) => (
          <div key={idx} className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono-geist uppercase font-bold text-slate-400">
                  {wh.country}
                </span>
                <h3 className="font-display text-lg font-bold text-white">
                  {wh.name}
                </h3>
              </div>
              <span className="p-2 bg-[#1a237e] rounded-xl text-[#68fadd]">
                <span className="material-symbols-outlined text-lg">warehouse</span>
              </span>
            </div>

            <div className="p-3 bg-[#1f2430] rounded-xl border border-slate-800 text-xs">
              <span className="font-mono-geist text-slate-400 block mb-1">Climate Condition:</span>
              <p className="font-bold text-white">{wh.climate}</p>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center font-mono-geist text-xs">
              <div className="p-2 bg-[#1a202c] rounded-lg">
                <span className="text-[9px] uppercase text-slate-400 block">Temp</span>
                <span className="font-bold text-white">{wh.temp}</span>
              </div>
              <div className="p-2 bg-[#1a202c] rounded-lg">
                <span className="text-[9px] uppercase text-slate-400 block">Humidity</span>
                <span className="font-bold text-white">{wh.humidity}</span>
              </div>
              <div className="p-2 bg-[#1a202c] rounded-lg">
                <span className="text-[9px] uppercase text-slate-400 block">Utilized</span>
                <span className="font-bold text-[#68fadd]">{wh.capacity}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
