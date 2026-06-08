import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
// Removed static mobiles.json import because we now get all phones (including custom ones!) from Context.
import { calculatePVRatio, getBrandColor } from '../../utils/scoring';
import { Smartphone, Plus, Check, Scale } from 'lucide-react';
import './index.css';

export default function Dashboard() {
  const [filter, setFilter] = useState('All');
  // Get the allMobiles list which includes our Sandbox phones!
  const { compareTray, addToTray, removeFromTray, allMobiles } = useUser();
  const navigate = useNavigate();

  const categories = ['All', 'Flagship', 'Premium', 'Mid', 'Budget'];

  const filteredMobiles = (filter === 'All'
    ? allMobiles
    : allMobiles.filter(m => m.category === filter)
  ).filter(m => m.launched_in_india !== false);

  return (
    <div className="p-6 max-w-7xl mx-auto dashboard-container">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-100">Device Dashboard</h1>
          <p className="text-slate-400 mt-1">Select up to 2 devices to compare in the Arena.</p>
        </div>

        <div className="flex gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${filter === cat
                  ? 'bg-slate-700 text-white border-slate-600'
                  : 'bg-slate-900 text-slate-400 border-border hover:bg-slate-800'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {compareTray.length > 0 && (
        <div className="mb-8 bento-box border-emerald-900/30 bg-emerald-950/10 flex justify-between items-center">
          <div className="flex gap-4 items-center">
            <Scale className="text-emerald-500 w-6 h-6" />
            <div>
              <p className="text-sm text-slate-400">Ready to Compare</p>
              <div className="flex gap-2 font-medium">
                {compareTray.map((p, i) => (
                  <span key={p.id}>
                    {p.name} {i === 0 && compareTray.length > 1 && <span className="text-slate-600 mx-2">VS</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <button
            onClick={() => navigate('/arena')}
            disabled={compareTray.length < 2}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${compareTray.length === 2
                ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
          >
            Enter Arena
          </button>
        </div>
      )}

      {/* 12-Column Grid with Uniform Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-6 lg:grid-cols-12 gap-6">
        {filteredMobiles.map((phone, idx) => {
          const inTray = compareTray.find(p => p.id === phone.id);
          const pvRatio = calculatePVRatio(phone);
          
          return (
            <div
              key={phone.id}
              className="group bg-slate-900/40 border border-white/10 rounded-2xl overflow-hidden hover:border-emerald-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10 flex flex-col sm:col-span-6 lg:col-span-4"
            >
              {/* Phone Image Container - USING object-contain to ensure image is completely visible without cuts */}
              <div className="h-48 overflow-hidden bg-slate-800 relative p-4 flex items-center justify-center">
                <img 
                  src={phone.image || ''} 
                  alt={phone.name}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
                {!phone.image && (
                  <div className="absolute inset-0 flex items-center justify-center text-slate-600/50">
                    <Smartphone className="w-12 h-12" />
                  </div>
                )}
                
                {/* Brand Badge (Top Left) */}
                <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-950/80 border border-white/10 ${getBrandColor(phone.brand)}`}>
                  {phone.brand}
                </div>
                
                {/* Category Badge (Top Right) */}
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-emerald-300 border border-white/10">
                  {phone.category}
                </div>
              </div>

              {/* Phone Details */}
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-white leading-tight mb-1">{phone.name}</h3>
                <p className="text-emerald-400 font-semibold mb-4">₹{phone.price.toLocaleString('en-IN')}</p>
                
                {/* Tiny Spec List & Stats */}
                <div className="flex-grow flex flex-col justify-between">
                  <ul className="space-y-2 mb-6">
                    <li className="text-xs text-slate-400 flex justify-between border-b border-white/5 pb-1">
                      <span>CPU</span>
                      <span className="text-slate-200 font-medium max-w-[120px] text-right truncate" title={phone.specs.cpu_tier}>{phone.specs.cpu_tier}</span>
                    </li>
                    <li className="text-xs text-slate-400 flex justify-between border-b border-white/5 pb-1">
                      <span>RAM</span>
                      <span className="text-slate-200 font-medium">{phone.specs.ram_gb} GB</span>
                    </li>
                    <li className="text-xs text-slate-400 flex justify-between border-b border-white/5 pb-1">
                      <span>Battery</span>
                      <span className="text-slate-200 font-medium">{phone.specs.battery_mah} mAh</span>
                    </li>
                  </ul>

                  {/* PV Ratio & Charging Info from Dashboard */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="bg-slate-900/60 rounded-xl p-2.5 border border-white/5 flex flex-col items-center justify-center text-center">
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-0.5">PV Ratio</p>
                      <p className="text-sm font-bold text-emerald-400">{pvRatio}</p>
                    </div>
                    <div className="bg-slate-900/60 rounded-xl p-2.5 border border-white/5 flex flex-col items-center justify-center text-center">
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-0.5">Charging</p>
                      <p className="text-sm font-bold text-slate-200">{phone.specs.charging_w}W</p>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <button
                  onClick={() => inTray ? removeFromTray(phone.id) : addToTray(phone)}
                  disabled={!inTray && compareTray.length >= 2}
                  className={`w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                    inTray 
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                      : compareTray.length >= 2 
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5' 
                        : 'bg-white/10 text-white hover:bg-emerald-500 hover:text-white border border-white/10'
                  }`}
                >
                  {inTray ? (
                    <>
                      <Check className="w-4 h-4" /> Added to Tray
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" /> Compare
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
