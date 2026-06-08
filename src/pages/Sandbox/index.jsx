import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { Wrench, Cpu, Battery, Camera, IndianRupee, Save, Smartphone, Shield, HardDrive, Eye } from 'lucide-react';
import { processors, mobileDisplays, cameraSensor, ramTechnologies, storageStandards, ipRatings, batteryTechnologies } from '../../data/hardware';

// ---------------------------------------------------------------------------
// THE SANDBOX COMPONENT (Build-a-Phone)
// Now upgraded with a gorgeous, interactive Exploded Blueprint Visualizer!
// ---------------------------------------------------------------------------
const Sandbox = () => {
  const navigate = useNavigate();
  const { addCustomPhone } = useUser();

  // --- STATE: Form Inputs ---
  const [phoneName, setPhoneName] = useState("My Custom Flagship");
  const [selectedCpuIdx, setSelectedCpuIdx] = useState(0);
  const [selectedDisplayIdx, setSelectedDisplayIdx] = useState(0);
  
  const [selectedRamIdx, setSelectedRamIdx] = useState(1); 
  const [ramSizeGB, setRamSizeGB] = useState(12);
  
  const [selectedStorageIdx, setSelectedStorageIdx] = useState(1);
  const [storageSizeMultiplier, setStorageSizeMultiplier] = useState(2); // 1=128GB, 2=256GB, 4=512GB, 8=1TB
  
  const [selectedCameraIdx, setSelectedCameraIdx] = useState(1);
  
  const [selectedBatteryTechIdx, setSelectedBatteryTechIdx] = useState(2);
  const [batteryMah, setBatteryMah] = useState(5000); 
  const [chargingW, setChargingW] = useState(80); 
  
  const [selectedIpRatingIdx, setSelectedIpRatingIdx] = useState(1);
  const [sellingPrice, setSellingPrice] = useState(60000);

  // --- STATE: Exploded View Toggle [NEW GAME CHANGER] ---
  const [isExploded, setIsExploded] = useState(true);

  // --- DERIVED STATE: Calculations ---
  const calculations = useMemo(() => {
    const cpu = processors[selectedCpuIdx];
    const display = mobileDisplays[selectedDisplayIdx];
    const ramTech = ramTechnologies[selectedRamIdx];
    const storageTech = storageStandards[selectedStorageIdx];
    const cam = cameraSensor[selectedCameraIdx];
    const batTech = batteryTechnologies[selectedBatteryTechIdx];
    const ip = ipRatings[selectedIpRatingIdx];
    
    const ramCost = ramTech.price_per_gb * ramSizeGB;
    const storageCost = storageTech.price_per_128gb * storageSizeMultiplier;
    const batteryCost = (batteryMah / 1000) * batTech.price_per_1000mah;
    const chargingCost = chargingW * 30; 
    const baseChassisPrice = 4000; 
    
    const totalCP = baseChassisPrice + cpu.price + display.price + ramCost + storageCost + cam.price + batteryCost + chargingCost + ip.price;
    const margin = sellingPrice - totalCP;
    
    const cpuAntutuBase = cpu.price * 150;
    const finalAntutu = cpuAntutuBase + (ramSizeGB * 25000) + (storageTech.max_read_speed_mbps * 50);
    const finalGeekbench = Math.floor(cpu.price * 0.4);
    
    let category = "Budget";
    if (sellingPrice > 70000) category = "Flagship";
    else if (sellingPrice > 45000) category = "Premium";
    else if (sellingPrice > 20000) category = "Mid";

    return { cpu, display, ramTech, ramCost, storageTech, storageCost, cam, batTech, batteryCost, chargingCost, ip, totalCP, margin, finalAntutu, finalGeekbench, category };
  }, [selectedCpuIdx, selectedDisplayIdx, selectedRamIdx, ramSizeGB, selectedStorageIdx, storageSizeMultiplier, selectedCameraIdx, selectedBatteryTechIdx, batteryMah, chargingW, selectedIpRatingIdx, sellingPrice]);

  // --- ACTION: Save Phone ---
  const handleBuildPhone = () => {
    const newPhone = {
      id: `custom-${Date.now()}`,
      name: phoneName,
      brand: "Custom Built",
      price: sellingPrice,
      category: calculations.category,
      launched_in_india: true,
      image: "", 
      specs: {
        display_type: calculations.display.panel_type,
        cpu_tier: calculations.cpu.name,
        npu_tops: calculations.cpu.npuTops,
        battery_mah: batteryMah,
        charging_w: chargingW,
        camera_mp: calculations.cam.megapixels,
        camera_setup: calculations.cam.sensor_name,
        ram_gb: ramSizeGB
      },
      scores: {
        antutu: calculations.finalAntutu,
        geekbench_multi: calculations.finalGeekbench,
        dxomark: 120 + (calculations.cam.price / 500)
      }
    };

    addCustomPhone(newPhone);
    alert(`🎉 Success! ${phoneName} was assembled.\nYou can now find it in Explore or add it to the Arena.`);
    navigate('/explore');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      
      {/* HEADER SECTION */}
      <div className="mb-8 border-b border-white/10 pb-6">
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <Wrench className="w-10 h-10 text-emerald-400" />
          Hardware Sandbox
        </h1>
        <p className="text-slate-400 text-lg">
          Select every minute detail to build your custom smartphone. Watch the exact Cost Price (CP) calculate in real-time based on Wiki data!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: The Builder Form */}
        <div className="lg:col-span-7 bg-slate-900/40 border border-white/10 p-6 rounded-3xl backdrop-blur-md">
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2 border-b border-white/5 pb-4">
            <Cpu className="w-5 h-5 text-emerald-400" /> Component Selection
          </h2>

          <div className="space-y-6">
            
            {/* Phone Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Device Name</label>
              <input 
                type="text" value={phoneName} onChange={(e) => setPhoneName(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              />
            </div>

            {/* Processor Selection */}
            <div className="bg-slate-800/50 p-4 rounded-xl border border-white/5 hover:border-emerald-500/20 transition-colors">
              <label className="block text-sm font-medium text-slate-400 mb-2 flex justify-between">
                <span>Processor (CPU & NPU)</span>
                <span className="text-emerald-400 font-bold">+₹{calculations.cpu.price.toLocaleString()}</span>
              </label>
              <select value={selectedCpuIdx} onChange={(e) => setSelectedCpuIdx(Number(e.target.value))} className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white outline-none">
                {processors.map((cpu, idx) => (
                  <option key={idx} value={idx}>{cpu.name} ({cpu.architecture})</option>
                ))}
              </select>
            </div>

            {/* Display Selection */}
            <div className="bg-slate-800/50 p-4 rounded-xl border border-white/5 hover:border-emerald-500/20 transition-colors">
              <label className="block text-sm font-medium text-slate-400 mb-2 flex justify-between">
                <span className="flex items-center gap-1"><Smartphone className="w-4 h-4"/> Display Panel</span>
                <span className="text-emerald-400 font-bold">+₹{calculations.display.price.toLocaleString()}</span>
              </label>
              <select value={selectedDisplayIdx} onChange={(e) => setSelectedDisplayIdx(Number(e.target.value))} className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white outline-none">
                {mobileDisplays.map((disp, idx) => (
                  <option key={idx} value={idx}>{disp.panel_type} ({disp.resolution_class}, {disp.refresh_rate_hz}Hz)</option>
                ))}
              </select>
            </div>

            {/* RAM & Storage (Grid) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-800/50 p-4 rounded-xl border border-white/5 hover:border-emerald-500/20 transition-colors">
                <label className="block text-sm font-medium text-slate-400 mb-2 flex justify-between">
                  <span>RAM</span>
                  <span className="text-emerald-400 font-bold">+₹{calculations.ramCost.toLocaleString()}</span>
                </label>
                <select value={selectedRamIdx} onChange={(e) => setSelectedRamIdx(Number(e.target.value))} className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2 text-white outline-none mb-2 text-sm">
                  {ramTechnologies.map((ram, idx) => (
                    <option key={idx} value={idx}>{ram.generation}</option>
                  ))}
                </select>
                <select value={ramSizeGB} onChange={(e) => setRamSizeGB(Number(e.target.value))} className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2 text-white outline-none text-sm">
                  {[6, 8, 12, 16, 24].map((size) => (
                    <option key={size} value={size}>{size} GB Capacity</option>
                  ))}
                </select>
              </div>

              <div className="bg-slate-800/50 p-4 rounded-xl border border-white/5 hover:border-emerald-500/20 transition-colors">
                <label className="block text-sm font-medium text-slate-400 mb-2 flex justify-between">
                  <span className="flex items-center gap-1"><HardDrive className="w-4 h-4"/> Storage</span>
                  <span className="text-emerald-400 font-bold">+₹{calculations.storageCost.toLocaleString()}</span>
                </label>
                <select value={selectedStorageIdx} onChange={(e) => setSelectedStorageIdx(Number(e.target.value))} className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2 text-white outline-none mb-2 text-sm">
                  {storageStandards.map((st, idx) => (
                    <option key={idx} value={idx}>{st.version}</option>
                  ))}
                </select>
                <select value={storageSizeMultiplier} onChange={(e) => setStorageSizeMultiplier(Number(e.target.value))} className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2 text-white outline-none text-sm">
                  <option value={1}>128 GB</option>
                  <option value={2}>256 GB</option>
                  <option value={4}>512 GB</option>
                  <option value={8}>1 TB</option>
                </select>
              </div>
            </div>

            {/* Battery & Charging */}
            <div className="bg-slate-800/50 p-4 rounded-xl border border-white/5 hover:border-emerald-500/20 transition-colors">
              <label className="block text-sm font-medium text-slate-400 mb-2 flex justify-between">
                <span className="flex items-center gap-1"><Battery className="w-4 h-4"/> Battery Tech & Size</span>
                <span className="text-emerald-400 font-bold">+₹{Math.floor(calculations.batteryCost + calculations.chargingCost).toLocaleString()}</span>
              </label>
              
              <select value={selectedBatteryTechIdx} onChange={(e) => setSelectedBatteryTechIdx(Number(e.target.value))} className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white outline-none mb-4">
                {batteryTechnologies.map((bat, idx) => (
                  <option key={idx} value={idx}>{bat.name} (Density: {bat.density})</option>
                ))}
              </select>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Capacity: {batteryMah} mAh</label>
                  <input type="range" min="4000" max="8000" step="100" value={batteryMah} onChange={(e) => setBatteryMah(Number(e.target.value))} className="w-full accent-emerald-500" />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Fast Charging: {chargingW}W</label>
                  <input type="range" min="20" max="240" step="10" value={chargingW} onChange={(e) => setChargingW(Number(e.target.value))} className="w-full accent-emerald-500" />
                </div>
              </div>
            </div>

            {/* Camera Selection */}
            <div className="bg-slate-800/50 p-4 rounded-xl border border-white/5 hover:border-emerald-500/20 transition-colors">
              <label className="block text-sm font-medium text-slate-400 mb-2 flex justify-between">
                <span className="flex items-center gap-1"><Camera className="w-4 h-4"/> Main Camera Sensor</span>
                <span className="text-emerald-400 font-bold">+₹{calculations.cam.price.toLocaleString()}</span>
              </label>
              <select value={selectedCameraIdx} onChange={(e) => setSelectedCameraIdx(Number(e.target.value))} className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white outline-none">
                {cameraSensor.map((cam, idx) => (
                  <option key={idx} value={idx}>{cam.sensor_name} ({cam.megapixels}MP, {cam.sensor_size})</option>
                ))}
              </select>
            </div>
            
            {/* IP Rating Selection */}
            <div className="bg-slate-800/50 p-4 rounded-xl border border-white/5 hover:border-emerald-500/20 transition-colors">
              <label className="block text-sm font-medium text-slate-400 mb-2 flex justify-between">
                <span className="flex items-center gap-1"><Shield className="w-4 h-4"/> Durability (IP Rating)</span>
                <span className="text-emerald-400 font-bold">+₹{calculations.ip.price.toLocaleString()}</span>
              </label>
              <select value={selectedIpRatingIdx} onChange={(e) => setSelectedIpRatingIdx(Number(e.target.value))} className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white outline-none">
                {ipRatings.map((ip, idx) => (
                  <option key={idx} value={idx}>{ip.rating} - {ip.water_resistance}</option>
                ))}
              </select>
            </div>

          </div>
        </div>
 
        {/* RIGHT COLUMN: The Exploded Blueprint & Financials */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* DYNAMIC EXPLODED BLUEPRINT WIDGET [NEW FEATURE] */}
          {/* TEXTBOOK TIP: This utilizes smooth CSS 3D perspectives to split and expand */}
          {/* stacked layered panels representing internal hardware component layers! */}
          <div className="bg-slate-900/40 border border-white/10 p-6 rounded-3xl backdrop-blur-md relative overflow-hidden flex flex-col items-center">
            
            <div className="w-full flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-emerald-400" /> Interactive Blueprint
              </h3>
              <button 
                onClick={() => setIsExploded(!isExploded)}
                className="px-3 py-1 bg-slate-950 border border-white/10 rounded-lg text-xs font-bold text-slate-300 hover:text-white hover:border-emerald-500 transition-all"
              >
                {isExploded ? 'Collapse Stack' : 'Explode 3D Stack'}
              </button>
            </div>

            {/* The Blueprint Display Box */}
            <div className="w-full h-80 relative flex items-center justify-center overflow-hidden border border-white/5 rounded-2xl bg-slate-950/80">
              
              {/* Stack Wrapper with CSS perspective */}
              <div 
                className="w-44 h-72 relative transition-all duration-700 ease-out" 
                style={{ 
                  transform: `perspective(800px) rotateX(60deg) rotateZ(-30deg) translateY(${isExploded ? '-20px' : '0px'})` 
                }}
              >
                
                {/* LAYER 5: BACK COVER (GLASS SHELL) */}
                <div 
                  className="absolute inset-0 bg-emerald-500/10 border-2 border-emerald-500/30 rounded-3xl flex items-center justify-center transition-all duration-700"
                  style={{ transform: `translateZ(${isExploded ? '120px' : '0px'})`, opacity: isExploded ? 0.4 : 0.8 }}
                >
                  <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider rotate-12 bg-slate-950/80 px-2 py-0.5 rounded border border-white/10">Back Cover ({calculations.ip.rating})</span>
                </div>

                {/* LAYER 4: CAMERA MODULE */}
                <div 
                  className="absolute inset-0 border-2 border-dashed border-sky-400/40 rounded-3xl flex flex-col items-center justify-start p-4 transition-all duration-700"
                  style={{ transform: `translateZ(${isExploded ? '90px' : '0px'})`, opacity: isExploded ? 0.7 : 0 }}
                >
                  <div className="w-8 h-8 rounded-full bg-sky-500/20 border-2 border-sky-500 animate-pulse flex items-center justify-center text-[10px] font-black text-sky-400">📸</div>
                  <span className="text-[8px] text-sky-400 font-bold mt-1 bg-slate-950/80 px-1 rounded">{calculations.cam.megapixels}MP</span>
                </div>

                {/* LAYER 3: MOTHERBOARD (CPU, RAM, STORAGE) */}
                <div 
                  className="absolute inset-0 bg-purple-500/10 border-2 border-purple-500/40 rounded-3xl p-4 flex flex-col items-center justify-center transition-all duration-700"
                  style={{ transform: `translateZ(${isExploded ? '60px' : '0px'})`, opacity: isExploded ? 0.9 : 0.4 }}
                >
                  <div className="w-10 h-10 bg-purple-500/20 border border-purple-500 rounded-lg flex items-center justify-center text-xs font-black text-purple-400 animate-ping absolute top-8">⚡</div>
                  <div className="w-10 h-10 bg-purple-950 border-2 border-purple-500 rounded-lg flex items-center justify-center text-[7px] text-purple-400 font-black z-10 absolute top-8 uppercase p-0.5 text-center leading-none">{calculations.cpu.name}</div>
                  
                  <span className="text-[8px] text-purple-300 font-semibold bg-slate-950/80 px-1.5 py-0.5 rounded border border-white/5 mt-16">{ramSizeGB}GB LPDDR</span>
                </div>

                {/* LAYER 2: BATTERY CELL */}
                <div 
                  className="absolute inset-x-3 bottom-4 h-24 bg-yellow-500/10 border-2 border-yellow-500/40 rounded-xl flex flex-col items-center justify-center transition-all duration-700"
                  style={{ transform: `translateZ(${isExploded ? '30px' : '0px'})`, opacity: isExploded ? 0.9 : 0.4 }}
                >
                  <div className="text-yellow-400 font-black text-xs animate-bounce">🔋</div>
                  <span className="text-[9px] text-yellow-400 font-bold">{batteryMah}mAh</span>
                  <span className="text-[7px] text-yellow-500 font-bold">{chargingW}W Turbo</span>
                </div>

                {/* LAYER 1: DISPLAY DISPLAY SCREEN */}
                <div 
                  className="absolute inset-0 bg-slate-900 border-2 border-white/20 rounded-3xl flex items-center justify-center transition-all duration-700"
                  style={{ transform: `translateZ(0px)`, opacity: 1 }}
                >
                  <div className="w-full h-full flex flex-col items-center justify-end pb-8">
                    <span className="text-[9px] text-slate-300 font-black uppercase tracking-wider">{calculations.display.panel_type}</span>
                    <span className="text-[7px] text-emerald-400 font-bold">{calculations.display.refresh_rate_hz}Hz Panel</span>
                  </div>
                </div>

              </div>

            </div>
          </div>
          
          {/* COST PRICE (CP) BREAKDOWN */}
          <div className="bg-slate-900/40 border border-white/10 p-6 rounded-3xl backdrop-blur-md">
            <h3 className="text-lg font-semibold text-white border-b border-white/5 pb-3 mb-4">Cost Breakdown (CP)</h3>
            <ul className="space-y-3 text-sm text-slate-300 font-medium mb-6">
              <li className="flex justify-between"><span>Base Chassis</span> <span>₹4,000</span></li>
              <li className="flex justify-between"><span>Processor</span> <span>₹{calculations.cpu.price.toLocaleString()}</span></li>
              <li className="flex justify-between"><span>Display</span> <span>₹{calculations.display.price.toLocaleString()}</span></li>
              <li className="flex justify-between"><span>RAM & Storage</span> <span>₹{(calculations.ramCost + calculations.storageCost).toLocaleString()}</span></li>
              <li className="flex justify-between"><span>Battery Setup</span> <span>₹{Math.floor(calculations.batteryCost + calculations.chargingCost).toLocaleString()}</span></li>
              <li className="flex justify-between"><span>Camera Module</span> <span>₹{calculations.cam.price.toLocaleString()}</span></li>
              <li className="flex justify-between"><span>Durability (IP)</span> <span>₹{calculations.ip.price.toLocaleString()}</span></li>
            </ul>
            <div className="border-t border-white/10 pt-4 flex justify-between items-center">
              <span className="text-slate-400 font-bold uppercase tracking-wider text-xs">Total Build Cost</span>
              <span className="text-2xl font-black text-white">₹{Math.floor(calculations.totalCP).toLocaleString()}</span>
            </div>
          </div>

          {/* SELLING PRICE (SP) & MARGIN */}
          <div className={`border p-6 rounded-3xl backdrop-blur-md transition-all ${calculations.margin >= 0 ? 'bg-emerald-900/10 border-emerald-500/30' : 'bg-red-900/10 border-red-500/30'}`}>
            <h3 className="text-lg font-semibold text-white border-b border-white/5 pb-3 mb-4 flex items-center gap-2">
              <IndianRupee className="w-5 h-5 text-emerald-400"/> Retail Strategy
            </h3>
            
            <label className="block text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Set Your Selling Price (SP)</label>
            <input 
              type="number" 
              value={sellingPrice}
              onChange={(e) => setSellingPrice(Number(e.target.value))}
              className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-xl font-bold text-white mb-6 outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
            />

            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-slate-400">Profit Margin / Unit</span>
              <span className={`text-xl font-black ${calculations.margin >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {calculations.margin > 0 ? '+' : ''}₹{calculations.margin.toLocaleString()}
              </span>
            </div>
            {calculations.margin < 0 && (
              <p className="text-xs text-red-400 mt-2 italic text-right">Warning: You are selling at a loss!</p>
            )}
          </div>

          {/* ASSEMBLE BUTTON */}
          <button 
            onClick={handleBuildPhone}
            className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]"
          >
            <Save className="w-5 h-5" /> Assemble Device
          </button>

        </div>
      </div>
    </div>
  );
};

export default Sandbox;
