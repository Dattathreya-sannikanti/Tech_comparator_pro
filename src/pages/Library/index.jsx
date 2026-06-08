import React, { useState } from 'react';
import { Cpu, Zap, BrainCircuit, Wrench, Smartphone, Camera, HardDrive, Battery, Droplets } from 'lucide-react';
import './index.css';

import { processors, mobileDisplays, cameraSensor, ramTechnologies, storageStandards, ipRatings, batteryTechnologies } from '../../data/hardware';
export default function Library() {
  const [activeTab, setActiveTab] = useState('processors');

  return (
    <div className="p-6 max-w-7xl mx-auto library-container space-y-8 min-h-screen">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6 border-b border-slate-800 pb-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-100 uppercase tracking-widest mb-3">Hardware Wiki</h1>
          <p className="text-slate-400 text-lg">Understand the silicon powering the next generation of smartphones.</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 bg-slate-900 p-2 rounded-xl border border-slate-800 shadow-xl">
          {[
            { id: 'processors', label: 'Processors', icon: Cpu },
            { id: 'displays', label: 'Displays', icon: Smartphone },
            { id: 'cameras', label: 'Camera Sensors', icon: Camera },
            { id: 'memory', label: 'RAM & Storage', icon: HardDrive },
            { id: 'battery', label: 'Battery Tech', icon: Battery },
            { id: 'ip_ratings', label: 'IP Ratings', icon: Droplets }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold transition-all ${activeTab === tab.id
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-transparent'
                  }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="transition-all duration-300">
        {activeTab === 'processors' && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-emerald-400 mb-6 border-b border-slate-700/50 pb-2">Processors (CPUs & NPUs)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {processors.map(cpu => (
                <div key={cpu.id} className="bento-box shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden relative border-l-4 border-slate-500 hover:border-emerald-500 transition-colors group overflow-visible flex flex-col bg-slate-900/40 p-5 rounded-2xl border border-slate-800">
                  <img src={cpu.image || ''} alt="" className="w-full h-40 object-cover rounded-xl mb-5 bg-slate-800/80 border border-slate-700/50" />
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-100 mb-1.5">{cpu.name}</h3>
                      <span className="text-[10px] font-bold px-2 py-1 rounded bg-slate-800 text-slate-300 uppercase tracking-wider border border-slate-700">
                        {cpu.brand}
                      </span>
                    </div>
                    <Cpu className="text-slate-500 w-6 h-6 group-hover:text-emerald-400 transition-colors" />
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-800/80">
                      <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                        <Wrench className="w-3.5 h-3.5" />
                        <span className="text-[10px] uppercase font-bold tracking-wider">Node</span>
                      </div>
                      <p className="text-slate-200 text-sm font-medium truncate" title={cpu.architecture}>{cpu.architecture}</p>
                    </div>
                    <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-800/80">
                      <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                        <Zap className="w-3.5 h-3.5" />
                        <span className="text-[10px] uppercase font-bold tracking-wider">GPU</span>
                      </div>
                      <p className="text-slate-200 text-sm font-medium truncate" title={cpu.gpu}>{cpu.gpu}</p>
                    </div>
                  </div>

                  <div className="bg-emerald-950/20 border border-emerald-900/30 rounded-xl p-4 flex-grow mb-4">
                    <div className="flex items-center gap-2 text-emerald-400 mb-2">
                      <BrainCircuit className="w-4 h-4" />
                      <h4 className="font-bold text-sm">Why it Wins</h4>
                    </div>
                    <p className="text-slate-300 text-xs leading-relaxed">{cpu.whyItWins}</p>
                  </div>

                  <div className="mt-auto flex justify-end">
                    <div className="text-xs font-mono font-bold text-slate-400 bg-slate-950/80 px-3 py-1.5 rounded-lg border border-slate-800">
                      AI Capacity: <span className="text-emerald-400">{cpu.npuTops} TOPS</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'displays' && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-emerald-400 mb-6 border-b border-slate-700/50 pb-2">Mobile Displays</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mobileDisplays.map(display => (
                <div key={display.id} className="bento-box shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden relative border-l-4 border-slate-500 hover:border-emerald-500 transition-colors group overflow-visible flex flex-col bg-slate-900/40 p-5 rounded-2xl border border-slate-800">
                  <div className="mb-5">
                    <h3 className="text-xl font-bold text-slate-100 mb-2">{display.panel_type}</h3>
                    <div className="flex flex-wrap gap-2 mt-3">
                      <span className="text-xs font-bold px-2.5 py-1 rounded bg-slate-800 text-slate-200 border border-slate-700">{display.size_inches}"</span>
                      <span className="text-xs font-bold px-2.5 py-1 rounded bg-slate-800 text-slate-200 border border-slate-700">{display.refresh_rate_hz}Hz</span>
                      <span className="text-xs font-bold px-2.5 py-1 rounded bg-emerald-950 text-emerald-400 border border-emerald-900">{display.resolution_class}</span>
                    </div>
                  </div>
                  <div className="mb-4 bg-slate-950/50 p-4 rounded-xl border border-slate-800/80">
                    <h4 className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-3">Key Features</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {display.features.map((f, i) => <span key={i} className="text-[10px] font-medium bg-slate-800/80 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700/50">{f}</span>)}
                    </div>
                  </div>

                  {display.mobiles && display.mobiles.length > 0 && (
                    <div className="mt-auto bg-slate-900 p-4 rounded-xl border border-slate-700/50">
                      <h4 className="text-[10px] uppercase tracking-wider font-bold text-emerald-500 mb-3">Featured in Mobiles</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {display.mobiles.map((mobile, i) => (
                          <span key={i} className="text-[11px] font-medium bg-slate-800 text-emerald-100 px-2 py-1 rounded-md border border-slate-700">{mobile}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'cameras' && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-emerald-400 mb-6 border-b border-slate-700/50 pb-2">Camera Sensors</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cameraSensor.map(sensor => (
                <div key={sensor.id} className="bento-box shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden relative border-l-4 border-slate-500 hover:border-emerald-500 transition-colors group overflow-visible flex flex-col bg-slate-900/40 p-5 rounded-2xl border border-slate-800">
                  <div className="mb-5 flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-slate-100 mb-1.5">{sensor.sensor_name}</h3>
                      <span className="text-[10px] font-bold px-2 py-1 rounded bg-slate-800 text-slate-300 uppercase tracking-wider border border-slate-700">{sensor.brand}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-800/80">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Resolution</span>
                      <p className="text-slate-100 text-sm font-bold mt-1">{sensor.megapixels} MP</p>
                    </div>
                    <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-800/80">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Sensor Size</span>
                      <p className="text-slate-100 text-sm font-bold mt-1">{sensor.sensor_size}</p>
                    </div>
                  </div>
                  <div className="mb-4">
                    <div className="bg-emerald-950/20 p-3 rounded-xl border border-emerald-900/30 mb-3">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-500 block mb-1">Type</span>
                      <p className="text-emerald-100 text-xs font-medium">{sensor.type}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {sensor.key_features.map((f, i) => <span key={i} className="text-[10px] font-medium bg-slate-800/80 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700/50">{f}</span>)}
                    </div>
                  </div>

                  {sensor.mobiles && sensor.mobiles.length > 0 && (
                    <div className="mt-auto bg-slate-900 p-4 rounded-xl border border-slate-700/50">
                      <h4 className="text-[10px] uppercase tracking-wider font-bold text-emerald-500 mb-3">Featured in Mobiles</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {sensor.mobiles.map((mobile, i) => (
                          <span key={i} className="text-[11px] font-medium bg-slate-800 text-emerald-100 px-2 py-1 rounded-md border border-slate-700">{mobile}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'memory' && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-12">
              <div>
                <h2 className="text-2xl font-bold text-emerald-400 mb-6 border-b border-slate-700/50 pb-2">RAM Technologies</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {ramTechnologies.map(ram => (
                    <div key={ram.id} className="bento-box shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden relative border-l-4 border-slate-500 hover:border-emerald-500 transition-colors group overflow-visible flex flex-col bg-slate-900/40 p-5 rounded-2xl border border-slate-800">
                      <div className="mb-4">
                        <h3 className="text-2xl font-bold text-slate-100 mb-1">{ram.generation}</h3>
                        <p className="text-emerald-400 text-sm font-mono font-bold">{ram.max_speed_mbps} Mbps</p>
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed mb-5 flex-grow">{ram.description}</p>
                      <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800/80 mt-auto">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1.5">Target Segment</span>
                        <p className="text-slate-200 text-xs font-medium">{ram.target_segment}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-emerald-400 mb-6 border-b border-slate-700/50 pb-2">Storage Standards</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {storageStandards.map(storage => (
                    <div key={storage.id} className="bento-box shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden relative border-l-4 border-slate-500 hover:border-emerald-500 transition-colors group overflow-visible flex flex-col bg-slate-900/40 p-5 rounded-2xl border border-slate-800">
                      <div className="mb-4">
                        <h3 className="text-2xl font-bold text-slate-100 mb-1">{storage.version}</h3>
                        <p className="text-emerald-400 text-sm font-mono font-bold">{storage.max_read_speed_mbps} Mbps Read</p>
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed mb-5 flex-grow">{storage.description}</p>
                      <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800/80 mt-auto">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1.5">Target Segment</span>
                        <p className="text-slate-200 text-xs font-medium">{storage.target_segment}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'ip_ratings' && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-emerald-400 mb-6 border-b border-slate-700/50 pb-2">IP Ratings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ipRatings.map(ip => (
                <div key={ip.id} className="bento-box shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden relative border-l-4 border-slate-500 hover:border-emerald-500 transition-colors group overflow-visible flex flex-col bg-slate-900/40 p-6 rounded-2xl border border-slate-800">
                  <div className="mb-5 border-b border-slate-800 pb-4">
                    <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">{ip.rating}</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/80">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-2">Dust Resistance</span>
                      <p className="text-slate-200 text-sm font-medium">{ip.dust_resistance}</p>
                    </div>
                    <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/80">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-2">Water Resistance</span>
                      <p className="text-slate-200 text-sm font-medium">{ip.water_resistance}</p>
                    </div>
                  </div>
                  <div className="bg-emerald-950/20 border border-emerald-900/40 rounded-xl p-5 flex-grow">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-500 mb-2 block">Practical Meaning</span>
                    <p className="text-slate-200 text-sm leading-relaxed">{ip.practical_meaning}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* --- RENDER BATTERY TECH --- */}
        {activeTab === 'battery' && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-emerald-400 mb-6 border-b border-slate-700/50 pb-2">Battery Technologies</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {batteryTechnologies.map(tech => (
                <div key={tech.id} className="bento-box shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden relative border-l-4 border-slate-500 hover:border-emerald-500 transition-colors group overflow-visible flex flex-col bg-slate-900/40 p-6 rounded-2xl border border-slate-800">
                  <div className="mb-5 border-b border-slate-800 pb-4">
                    <h3 className="text-xl font-bold text-slate-100">{tech.name}</h3>
                  </div>
                  <div className="grid grid-cols-1 gap-3 mb-5">
                    <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-800/80">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">Energy Density</span>
                      <p className="text-emerald-400 text-sm font-bold">{tech.density}</p>
                    </div>
                    <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-800/80">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">Charging Limit</span>
                      <p className="text-slate-200 text-sm font-medium">{tech.charging_speed}</p>
                    </div>
                  </div>
                  <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 flex-grow">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-500 mb-1.5 block">Overview</span>
                    <p className="text-slate-300 text-xs leading-relaxed">{tech.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
